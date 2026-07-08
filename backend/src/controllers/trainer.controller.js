import {
  createTrainer,
  getTrainerById,
  listTrainers,
  updateTrainer,
  updateTrainerStatus,
} from "../services/trainer.service.js";
import { successResponse } from "../utils/api-response.js";
import { createHttpError } from "../utils/http-error.js";
import {
  validateTrainerCreate,
  validateTrainerQuery,
  validateTrainerStatus,
  validateTrainerUpdate,
} from "../validators/trainer.validator.js";

function validateIdParam(id) {
  const parsed = Number(id);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw createHttpError(400, "ID không hợp lệ.", [{ field: "id", message: "ID phải là số nguyên dương." }]);
  }
  return parsed;
}

export async function getTrainers(req, res) {
  const { data, errors } = validateTrainerQuery(req.query);
  if (errors.length) {
    throw createHttpError(400, "Dữ liệu lọc không hợp lệ.", errors);
  }

  const result = await listTrainers(data);
  return successResponse(res, {
    message: "Lấy danh sách PT thành công.",
    data: result,
  });
}

export async function getTrainer(req, res) {
  const id = validateIdParam(req.params.id);
  const trainer = await getTrainerById(id);

  return successResponse(res, {
    message: "Lấy chi tiết PT thành công.",
    data: trainer,
  });
}

export async function postTrainer(req, res) {
  const { data, errors } = validateTrainerCreate(req.body);
  if (errors.length) {
    throw createHttpError(400, "Dữ liệu PT không hợp lệ.", errors);
  }

  const trainer = await createTrainer(data);
  return successResponse(res, {
    statusCode: 201,
    message: "Tạo hồ sơ PT thành công.",
    data: trainer,
  });
}

export async function putTrainer(req, res) {
  const id = validateIdParam(req.params.id);
  const { data, errors } = validateTrainerUpdate(req.body);
  if (errors.length) {
    throw createHttpError(400, "Dữ liệu PT không hợp lệ.", errors);
  }

  const trainer = await updateTrainer(id, data);
  return successResponse(res, {
    message: "Cập nhật hồ sơ PT thành công.",
    data: trainer,
  });
}

export async function patchTrainerStatus(req, res) {
  const id = validateIdParam(req.params.id);
  const { data, errors } = validateTrainerStatus(req.body);
  if (errors.length) {
    throw createHttpError(400, "Trạng thái PT không hợp lệ.", errors);
  }

  const trainer = await updateTrainerStatus(id, data.status);
  return successResponse(res, {
    message: "Cập nhật trạng thái PT thành công.",
    data: trainer,
  });
}
