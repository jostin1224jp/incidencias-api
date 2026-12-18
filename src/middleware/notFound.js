module.exports = function notFound(req, res) {
  res.status(404).json({
    error: "Ruta no encontrada",
    detalle: `No existe ${req.method} ${req.originalUrl}`
  });
};
