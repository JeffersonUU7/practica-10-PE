const configuracion = (() => {
  let guardada = false
  let config = null

  if (!guardada) {
    config = {
      tema: "oscuro",
      idioma: "es",
      notificaciones: true
    }
    guardada = true
  }
  return config
})()

console.log("Configuración actual:", configuracion)
