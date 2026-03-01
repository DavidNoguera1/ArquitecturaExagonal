const express = require("express");
const crearRiskController = require("./adapters/http/riskController");
const FuenteDatosLocal = require("./adapters/data/fuenteDatosLocal");
const ConsolaAdapter = require("./adapters/console/consolaAdapter");
const NotificacionSimple = require("./adapters/notification/notificacionSimple");
const EvaluadorRiesgo = require("./core/services/EvaluadorRiesgo");

function crearDependencias() {
  const fuenteDatos = new FuenteDatosLocal();
  const notificador = new NotificacionSimple();
  const evaluador = new EvaluadorRiesgo({ fuenteDatos, notificador });
  return { evaluador };
}

function iniciarConsola(municipio) {
  const { evaluador } = crearDependencias();
  const consola = new ConsolaAdapter();
  const resultado = evaluador.evaluarMunicipio(municipio);
  consola.mostrarResultado(resultado);
}

function iniciarServidor() {
  const app = express();
  const { evaluador } = crearDependencias();
  app.use("/riesgo", crearRiskController(evaluador));

  const puerto = 3000;
  app.listen(puerto, () => {
    console.log(`Servidor iniciado en http://localhost:${puerto}`);
  });
}

const modo = process.argv[2];
const municipio = process.argv[3];

if (modo === "consola") {
  iniciarConsola(municipio);
} else {
  iniciarServidor();
}
