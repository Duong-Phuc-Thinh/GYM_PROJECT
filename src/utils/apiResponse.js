export function isSuccessResponse(response) {
  return Boolean(response?.success);
}

export function getErrorMessage(error, fallback = "Có lỗi xảy ra.") {
  return error?.message || fallback;
}
