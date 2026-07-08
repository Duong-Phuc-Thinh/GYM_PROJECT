const VALID_STATUSES = ["ACTIVE", "INACTIVE", "ON_LEAVE"];

function isPositiveInteger(value) {
  return Number.isInteger(Number(value)) && Number(value) > 0;
}

function isNonNegativeInteger(value) {
  return Number.isInteger(Number(value)) && Number(value) >= 0;
}

function isValidDateString(value) {
  if (!value) return true;
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
}

function normalizeCertifications(value) {
  if (value === undefined || value === null || value === "") return [];
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }
  return value;
}

function normalizeTrainerPayload(payload, { partial = false } = {}) {
  const normalized = {
    user_id: payload.user_id === undefined ? undefined : Number(payload.user_id),
    trainer_code: payload.trainer_code?.trim()?.toUpperCase(),
    specialization: payload.specialization?.trim(),
    experience_years: payload.experience_years === undefined || payload.experience_years === "" ? undefined : Number(payload.experience_years),
    biography: payload.biography?.trim() || null,
    certifications: normalizeCertifications(payload.certifications),
    hire_date: payload.hire_date || null,
    status: payload.status?.trim()?.toUpperCase() || undefined,
  };

  if (!partial) {
    normalized.status = normalized.status || "ACTIVE";
    normalized.experience_years = normalized.experience_years ?? 0;
  }

  return normalized;
}

export function validateTrainerCreate(payload) {
  const data = normalizeTrainerPayload(payload);
  const errors = [];

  if (!isPositiveInteger(data.user_id)) {
    errors.push({ field: "user_id", message: "user_id phải là số nguyên dương." });
  }

  if (!data.trainer_code) {
    errors.push({ field: "trainer_code", message: "Mã PT là bắt buộc." });
  } else if (!/^[A-Z0-9_-]{3,50}$/.test(data.trainer_code)) {
    errors.push({ field: "trainer_code", message: "Mã PT chỉ gồm chữ hoa, số, gạch ngang hoặc gạch dưới, từ 3-50 ký tự." });
  }

  if (!data.specialization) {
    errors.push({ field: "specialization", message: "Chuyên môn là bắt buộc." });
  }

  if (!isNonNegativeInteger(data.experience_years)) {
    errors.push({ field: "experience_years", message: "Số năm kinh nghiệm phải là số nguyên không âm." });
  }

  if (!Array.isArray(data.certifications)) {
    errors.push({ field: "certifications", message: "Chứng chỉ phải là mảng hoặc chuỗi phân tách bằng dấu phẩy." });
  }

  if (!isValidDateString(data.hire_date)) {
    errors.push({ field: "hire_date", message: "Ngày tuyển dụng phải có định dạng YYYY-MM-DD." });
  }

  if (!VALID_STATUSES.includes(data.status)) {
    errors.push({ field: "status", message: "Trạng thái không hợp lệ." });
  }

  return { data, errors };
}

export function validateTrainerUpdate(payload) {
  return validateTrainerCreate(payload);
}

export function validateTrainerStatus(payload) {
  const status = payload.status?.trim()?.toUpperCase();
  const errors = [];

  if (!VALID_STATUSES.includes(status)) {
    errors.push({ field: "status", message: "Trạng thái phải là ACTIVE, INACTIVE hoặc ON_LEAVE." });
  }

  return { data: { status }, errors };
}

export function validateTrainerQuery(query) {
  const page = Math.max(Number(query.page) || 1, 1);
  const rawLimit = Number(query.limit) || 10;
  const limit = Math.min(Math.max(rawLimit, 1), 100);
  const status = query.status?.trim()?.toUpperCase() || "";
  const errors = [];

  if (status && !VALID_STATUSES.includes(status)) {
    errors.push({ field: "status", message: "Trạng thái lọc không hợp lệ." });
  }

  return {
    data: {
      page,
      limit,
      search: query.search?.trim() || "",
      specialization: query.specialization?.trim() || "",
      status,
    },
    errors,
  };
}
