import readline from 'readline';

// Si no usas la interfaz de readline en este ejercicio, puedes eliminarla.
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// saludo como arrow function (única definición)
const saludo = (nombre) => "Hola " + nombre;

console.log(saludo("Jeffer"));

// Cerrar la interfaz si no la usas más (evita que el proceso quede esperando entrada)
rl.close();
