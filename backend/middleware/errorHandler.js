// Global error-handling middleware (Task 3).
// Must be registered LAST, after all routes. Returns a structured
// JSON response instead of leaking the raw error stack to the client.
function errorHandler(err, req, res, next) {
  console.error('[error]', err.message);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    error: {
      message: statusCode === 500 ? 'Something went wrong on the server.' : err.message,
      status: statusCode,
    },
  });
}

module.exports = errorHandler;
