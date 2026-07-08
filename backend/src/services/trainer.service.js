import { pool } from "../config/db.js";
import { createHttpError } from "../utils/http-error.js";

function parseCertifications(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;

  try {
    return JSON.parse(value);
  } catch {
    return [];
  }
}

function mapTrainerRow(row) {
  if (!row) return null;

  return {
    id: row.id,
    user_id: row.user_id,
    trainer_code: row.trainer_code,
    specialization: row.specialization,
    experience_years: row.experience_years,
    biography: row.biography,
    certifications: parseCertifications(row.certifications),
    hire_date: row.hire_date,
    status: row.status,
    created_at: row.created_at,
    updated_at: row.updated_at,
    user: {
      full_name: row.full_name,
      email: row.email,
      phone: row.phone,
      avatar_url: row.avatar_url,
    },
  };
}

function buildTrainerWhere(filters) {
  const clauses = [];
  const params = {};

  if (filters.search) {
    clauses.push(`(
      tp.trainer_code LIKE :search
      OR tp.specialization LIKE :search
      OR u.full_name LIKE :search
      OR u.email LIKE :search
      OR u.phone LIKE :search
    )`);
    params.search = `%${filters.search}%`;
  }

  if (filters.specialization) {
    clauses.push("tp.specialization = :specialization");
    params.specialization = filters.specialization;
  }

  if (filters.status) {
    clauses.push("tp.status = :status");
    params.status = filters.status;
  }

  return {
    whereSql: clauses.length ? `WHERE ${clauses.join(" AND ")}` : "",
    params,
  };
}

async function ensureUserExists(connection, userId) {
  const [rows] = await connection.execute("SELECT id FROM users WHERE id = :user_id LIMIT 1", { user_id: userId });

  if (!rows.length) {
    throw createHttpError(400, "User không tồn tại.", [{ field: "user_id", message: "Không tìm thấy user_id." }]);
  }
}

async function ensureUniqueTrainerCode(connection, trainerCode, excludeId = null) {
  const params = { trainer_code: trainerCode, exclude_id: excludeId || 0 };
  const [rows] = await connection.execute(
    "SELECT id FROM trainer_profiles WHERE trainer_code = :trainer_code AND id <> :exclude_id LIMIT 1",
    params,
  );

  if (rows.length) {
    throw createHttpError(409, "Mã PT đã tồn tại.", [{ field: "trainer_code", message: "trainer_code phải là duy nhất." }]);
  }
}

async function ensureUserHasNoTrainerProfile(connection, userId, excludeId = null) {
  const params = { user_id: userId, exclude_id: excludeId || 0 };
  const [rows] = await connection.execute(
    "SELECT id FROM trainer_profiles WHERE user_id = :user_id AND id <> :exclude_id LIMIT 1",
    params,
  );

  if (rows.length) {
    throw createHttpError(409, "User này đã có hồ sơ PT.", [{ field: "user_id", message: "Mỗi user chỉ có một trainer_profile." }]);
  }
}

export async function listTrainers(filters) {
  const { whereSql, params } = buildTrainerWhere(filters);
  const offset = (filters.page - 1) * filters.limit;
  const queryParams = { ...params, limit: filters.limit, offset };

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total
     FROM trainer_profiles tp
     INNER JOIN users u ON u.id = tp.user_id
     ${whereSql}`,
    params,
  );

  const [rows] = await pool.execute(
    `SELECT
        tp.id,
        tp.user_id,
        tp.trainer_code,
        tp.specialization,
        tp.experience_years,
        tp.biography,
        tp.certifications,
        tp.hire_date,
        tp.status,
        tp.created_at,
        tp.updated_at,
        u.full_name,
        u.email,
        u.phone,
        u.avatar_url
      FROM trainer_profiles tp
      INNER JOIN users u ON u.id = tp.user_id
      ${whereSql}
      ORDER BY tp.created_at DESC
      LIMIT :limit OFFSET :offset`,
    queryParams,
  );

  const total = Number(countRows[0]?.total || 0);

  return {
    items: rows.map(mapTrainerRow),
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total,
      total_pages: Math.ceil(total / filters.limit),
    },
  };
}

export async function getTrainerById(id) {
  const [rows] = await pool.execute(
    `SELECT
        tp.id,
        tp.user_id,
        tp.trainer_code,
        tp.specialization,
        tp.experience_years,
        tp.biography,
        tp.certifications,
        tp.hire_date,
        tp.status,
        tp.created_at,
        tp.updated_at,
        u.full_name,
        u.email,
        u.phone,
        u.avatar_url
      FROM trainer_profiles tp
      INNER JOIN users u ON u.id = tp.user_id
      WHERE tp.id = :id
      LIMIT 1`,
    { id },
  );

  const trainer = mapTrainerRow(rows[0]);
  if (!trainer) {
    throw createHttpError(404, "Không tìm thấy PT.", [{ field: "id", message: "Trainer không tồn tại." }]);
  }

  return trainer;
}

export async function createTrainer(data) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();
    await ensureUserExists(connection, data.user_id);
    await ensureUniqueTrainerCode(connection, data.trainer_code);
    await ensureUserHasNoTrainerProfile(connection, data.user_id);

    const [result] = await connection.execute(
      `INSERT INTO trainer_profiles (
        user_id,
        trainer_code,
        specialization,
        experience_years,
        biography,
        certifications,
        hire_date,
        status
      ) VALUES (
        :user_id,
        :trainer_code,
        :specialization,
        :experience_years,
        :biography,
        :certifications,
        :hire_date,
        :status
      )`,
      {
        ...data,
        certifications: JSON.stringify(data.certifications || []),
      },
    );

    await connection.commit();
    return getTrainerById(result.insertId);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function updateTrainer(id, data) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();
    await getTrainerById(id);
    await ensureUserExists(connection, data.user_id);
    await ensureUniqueTrainerCode(connection, data.trainer_code, id);
    await ensureUserHasNoTrainerProfile(connection, data.user_id, id);

    await connection.execute(
      `UPDATE trainer_profiles
       SET
        user_id = :user_id,
        trainer_code = :trainer_code,
        specialization = :specialization,
        experience_years = :experience_years,
        biography = :biography,
        certifications = :certifications,
        hire_date = :hire_date,
        status = :status
       WHERE id = :id`,
      {
        ...data,
        id,
        certifications: JSON.stringify(data.certifications || []),
      },
    );

    await connection.commit();
    return getTrainerById(id);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function updateTrainerStatus(id, status) {
  const [result] = await pool.execute(
    "UPDATE trainer_profiles SET status = :status WHERE id = :id",
    { id, status },
  );

  if (!result.affectedRows) {
    throw createHttpError(404, "Không tìm thấy PT.", [{ field: "id", message: "Trainer không tồn tại." }]);
  }

  return getTrainerById(id);
}
