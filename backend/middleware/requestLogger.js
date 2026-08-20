// Custom request logger middleware (Task 3).
// Logs every incoming request in the format: [METHOD] [PATH] [TIMESTAMP]
// e.g. [GET] /api/v1/appointments [2026-08-20T10:15:20.000Z]
function requestLogger(req, res, next) {
  const timestamp = new Date().toISOString();
  console.log(`[${req.method}] ${req.originalUrl} [${timestamp}]`);
  next();
}

module.exports = requestLogger;
