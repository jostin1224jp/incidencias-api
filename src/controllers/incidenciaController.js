const store = require("../models/incidenciaStore");
const { validarCreacion, validarActualizacion } = require("../validation/incidenciaValidation");
const { categorias, estados } = require("../validation/incidenciaValidation");

function badRequest(res, errores) {
  return res.status(400).json({
    error: "Datos invalidos",
    detalle: errores
  });
}

const controller = {
  health(req, res) {
    res.status(200).json({
      servicio: "incidencias-api",
      estado: "OK",
      timestamp: new Date().toISOString()
    });
  },

  listar(req, res) {
    if (req.query.estado && !estados.includes(req.query.estado)) {
      return badRequest(res, ["estado debe ser abierta o resuelta"]);
    }
    if (req.query.categoria && !categorias.includes(req.query.categoria)) {
      return badRequest(res, [`categoria debe ser uno de: ${categorias.join(", ")}`]);
    }
    res.status(200).json(store.listar(req.query));
  },

  obtenerPorId(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(404).json({ error: "Incidencia no encontrada", detalle: "El ID debe ser numerico" });
    }
    const incidencia = store.buscarPorId(id);
    if (!incidencia) {
      return res.status(404).json({ error: "Incidencia no encontrada", detalle: `No existe el ID ${id}` });
    }
    res.status(200).json(incidencia);
  },

  crear(req, res) {
    const errores = validarCreacion(req.body || {});
    if (errores.length) return badRequest(res, errores);
    const incidencia = store.crear(req.body);
    res.status(201).json(incidencia);
  },

  actualizar(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(404).json({ error: "Incidencia no encontrada", detalle: "El ID debe ser numerico" });
    }
    const incidencia = store.buscarPorId(id);
    if (!incidencia) {
      return res.status(404).json({ error: "Incidencia no encontrada", detalle: `No existe el ID ${id}` });
    }
    const errores = validarActualizacion(req.body || {});
    if (errores.length) return badRequest(res, errores);
    res.status(200).json(store.actualizar(incidencia, req.body));
  }
};

module.exports = controller;
