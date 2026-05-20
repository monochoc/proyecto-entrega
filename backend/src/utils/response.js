const ok = (res, message = 'OK', data = null) => {
  return res.status(200).json({ success: true, message, ...(data && { data }) });
};

const created = (res, message = 'Creado', data = null) => {
  return res.status(201).json({ success: true, message, ...(data && { data }) });
};

const error = (res, message = 'Error', status = 500, errors = null) => {
  return res.status(status).json({
    success: false,
    message,
    ...(errors && { errors }),
  });
};

module.exports = { ok, created, error };
