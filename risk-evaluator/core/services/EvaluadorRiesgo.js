const Riesgo = require("../entities/Riesgo");

class EvaluadorRiesgo {
  constructor({ fuenteDatos, notificador }) {
    this.fuenteDatos = fuenteDatos;
    this.notificador = notificador;
  }

  evaluarMunicipio(municipio) {
    if (!municipio || !municipio.trim()) {
      throw new Error("Debe indicar un municipio");
    }

    const datosCrudos = this.fuenteDatos.obtenerPorMunicipio(municipio.trim());
    if (!datosCrudos) {
      throw new Error(`No hay datos de riesgo para ${municipio}`);
    }

    const riesgo = new Riesgo(datosCrudos);
    const resultado = this.calcularNivel(riesgo);
    this.notificador.enviar(resultado);
    return resultado;
  }

  calcularNivel(riesgo) {
    const hayViolencia = riesgo.violencia;
    const hayClima = riesgo.clima;

    let nivel = "RIESGO BAJO";
    let mensaje = "No hay alertas activas. Mantenga vigilancia preventiva durante el trayecto.";

    if (hayViolencia && hayClima) {
      nivel = "RIESGO ALTO";
      mensaje =
        "Usted se aproxima a una zona con alertas de seguridad y clima. Se recomienda cambiar ruta y posponer el viaje.";
    } else if (hayViolencia || hayClima) {
      nivel = "RIESGO MEDIO";
      if (hayClima) {
        mensaje =
          "Usted se aproxima a una zona con alerta activa por deslizamiento. Se recomienda cambiar ruta.";
      } else {
        mensaje =
          "Se reportan incidentes de seguridad en el municipio. Evite desplazamientos nocturnos y use rutas principales.";
      }
    }

    return {
      municipio: riesgo.municipio,
      nivel,
      mensaje,
    };
  }
}

module.exports = EvaluadorRiesgo;
