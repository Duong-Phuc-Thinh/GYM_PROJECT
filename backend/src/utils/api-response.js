export function successResponse(res, { message = "Thành công", data = {}, statusCode = 200 } = {}) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

export function errorResponse(res, { message = "Có lỗi xảy ra", errors = [], statusCode = 500 } = {}) {
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
}
