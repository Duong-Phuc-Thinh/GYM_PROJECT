import { env } from "../config/env.js";
import { errorResponse } from "../utils/api-response.js";

export function globalErrorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || err.status || 500;
  const isProduction = env.nodeEnv === "production";

  return errorResponse(res, {
    statusCode,
    message: err.message || "Lỗi hệ thống.",
    errors: err.errors || (isProduction ? [] : [{ name: err.name, stack: err.stack }]),
  });
}
