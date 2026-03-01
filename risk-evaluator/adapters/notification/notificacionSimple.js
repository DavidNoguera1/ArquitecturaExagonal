const NotificacionPort = require("../../core/ports/NotificacionPort");

class NotificacionSimple extends NotificacionPort {
  enviar(resultadoRiesgo) {
    if (!resultadoRiesgo || !resultadoRiesgo.nivel) {
      return;
    }
    console.log(
      `[Notificacion] ${resultadoRiesgo.municipio}: ${resultadoRiesgo.nivel}`
    );
  }
}

module.exports = NotificacionSimple;
