const exposicionService = require('../services/exposicion.service');
const { ok, error } = require('../utils/response');

const listar = async (req, res) => {
  try {
    const exposiciones = await exposicionService.listarActivas();
    return ok(res, 'Exposiciones obtenidas', { exposiciones });
  } catch (err) {
    return error(res, err.message, err.status || 500);
  }
};

module.exports = { listar };
