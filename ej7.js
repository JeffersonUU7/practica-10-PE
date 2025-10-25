function crearCalculadoraAvanzada(operacion) {
  function primerNumero(a) {
    function segundoNumero(b) {
      if (operacion === "suma") return a + b
      else if (operacion === "resta") return a - b
      else if (operacion === "multi") return a * b
      else if (operacion === "div") return a / b
      else return "Operación no válida"
    }
    return segundoNumero
  }
  return primerNumero
}

const calc = crearCalculadoraAvanzada("suma")
console.log("Resultado:", calc(8)(4))
