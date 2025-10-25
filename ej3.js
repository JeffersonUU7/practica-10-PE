const ordenarPorLongitud = (palabras) => {
  return palabras.sort((a, b) => a.length - b.length)
}

console.log(ordenarPorLongitud(["sol", "computadora", "día", "luz"]))
