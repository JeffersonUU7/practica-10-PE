function crearGestorTareas() {
  let tareas = []

  function agregarTarea(nombre) {
    tareas.push({ nombre, completada: false })
  }

  function completarTarea(nombre) {
    for (let t of tareas) {
      if (t.nombre === nombre) t.completada = true
    }
  }

  function listarPendientes() {
    return tareas.filter(t => !t.completada)
  }

  function contarTareas() {
    return tareas.length
  }

  return { agregarTarea, completarTarea, listarPendientes, contarTareas }
}

const gestor = crearGestorTareas()
gestor.agregarTarea("Estudiar")
gestor.agregarTarea("Ir al gym")
gestor.completarTarea("Estudiar")
console.log("Pendientes:", gestor.listarPendientes())
console.log("Total:", gestor.contarTareas())
