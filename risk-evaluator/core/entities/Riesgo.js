class Riesgo {
  constructor({ municipio, violencia, clima, infraestructuraVial }) {
    this.municipio = municipio;
    this.violencia = Boolean(violencia);
    this.clima = Boolean(clima);
    this.infraestructuraVial = Boolean(infraestructuraVial);
  }
}

module.exports = Riesgo;
