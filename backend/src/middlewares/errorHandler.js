const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const mensaje = err.message || 'Error interno del servidor';

  console.error(`[ERROR] ${req.method} ${req.path} — ${status}: ${mensaje}`);

  res.status(status).json({
    success: false,
    message: mensaje,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
