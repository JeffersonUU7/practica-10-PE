const factorial = ((num) => {
  let resultado = 1
  for (let i = 1; i <= num; i++) {
    resultado *= i
  }
  return resultado
})(5)

console.log("El factorial es:", factorial)
