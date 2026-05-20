const app = require('./app');
const { PORT } = require('./src/config/env');
const { conectarDB } = require('./src/config/db');
const { cargarExposicionesIniciales } = require('./src/seed/exposiciones.seed');

conectarDB().then(async () => {
  await cargarExposicionesIniciales();

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
});
