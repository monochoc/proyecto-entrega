const Exposicion = require('../models/exposicion.model');

const exposicionesIniciales = [
  { codigo: 1, fecha: '01-09-2026', hora: '10:00', tema: 'Introduccion a la Inteligencia Artificial', expositor: 'Rodrigo Caballero', plataforma: 'Zoom' },
  { codigo: 2, fecha: '08-09-2026', hora: '15:00', tema: 'Introduccion a la Ciencia de Datos', expositor: 'Mario Rojas', plataforma: 'Microsoft Teams' },
  { codigo: 3, fecha: '15-09-2026', hora: '18:00', tema: 'Google Colab con Python', expositor: 'Gerardo Alvarez', plataforma: 'Google Meet' },
  { codigo: 4, fecha: '22-09-2026', hora: '09:00', tema: 'Posit Cloud con R', expositor: 'Josefa Miranda', plataforma: 'Zoom' },
];

const cargarExposicionesIniciales = async () => {
  for (const expo of exposicionesIniciales) {
    await Exposicion.updateOne(
      { codigo: expo.codigo },
      { $setOnInsert: { ...expo, activa: true } },
      { upsert: true }
    );
  }
};

module.exports = { cargarExposicionesIniciales };
