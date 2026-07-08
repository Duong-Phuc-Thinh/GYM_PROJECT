import { getHealthStatus } from "../services/health.service.js";
import { successResponse } from "../utils/api-response.js";

export function getHealth(req, res) {
  return successResponse(res, {
    message: "API đang hoạt động",
    data: getHealthStatus(),
  });
}
