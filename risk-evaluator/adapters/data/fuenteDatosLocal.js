const fs = require("fs");
const path = require("path");
const FuenteDatosPort = require("../../core/ports/FuenteDatosPort");

class FuenteDatosLocal extends FuenteDatosPort {
  constructor() {
    super();
    const ruta = path.join(__dirname, "../../data/riesgos.json");
    const contenido = fs.readFileSync(ruta, "utf8");
    this.registros = JSON.parse(contenido);
  }

  obtenerPorMunicipio(municipio) {
    const objetivo = municipio.toLowerCase();
    return this.registros.find((item) => item.municipio.toLowerCase() === objetivo) || null;
  }
}

module.exports = FuenteDatosLocal;
