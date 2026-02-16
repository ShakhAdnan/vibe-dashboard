export const sendResponse = (
  res,
  statusCode,
  data,
  message = "Success",
  pagination = null,
) => {
  const response = {
    success: true,
    message,
    data,
  };

  if (pagination) {
    response.pagination = pagination;
  }

  return res.status(statusCode).json(response);
};
