class ConsolaAdapter {
  mostrarResultado(resultado) {
    console.log("=================================");
    console.log(`Municipio: ${resultado.municipio}`);
    console.log(`Nivel: ${resultado.nivel}`);
    console.log(`Mensaje: ${resultado.mensaje}`);
    console.log("=================================");
  }
}

module.exports = ConsolaAdapter;
