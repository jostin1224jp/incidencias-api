const express = require("express");
const controller = require("../controllers/incidenciaController");

const router = express.Router();

router.get("/health", controller.health);
router.get("/incidencias", controller.listar);
router.get("/incidencias/:id", controller.obtenerPorId);
router.post("/incidencias", controller.crear);
router.put("/incidencias/:id", controller.actualizar);

module.exports = router;
