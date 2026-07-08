import { errorResponse } from "../utils/api-response.js";

export function notFoundHandler(req, res) {
  return errorResponse(res, {
    statusCode: 404,
    message: "Không tìm thấy API endpoint.",
    errors: [{ path: req.originalUrl, method: req.method }],
  });
}
