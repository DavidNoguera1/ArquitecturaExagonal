const express = require("express");

function crearRiskController(evaluadorRiesgo) {
  const router = express.Router();

  router.get("/:municipio", (req, res) => {
    try {
      const resultado = evaluadorRiesgo.evaluarMunicipio(req.params.municipio);
      res.json(resultado);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  });

  return router;
}

module.exports = crearRiskController;
