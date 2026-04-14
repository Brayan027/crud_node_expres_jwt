function createHttpError(statusCode, message, code = 'ERROR') {
  const err = new Error(message);
  err.statusCode = statusCode;
  err.code = code;
  return err;
}

module.exports = {
  createHttpError,
};
