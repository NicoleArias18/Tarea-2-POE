// 📋 Crear enum para estados de usuario
// Enunciado: Define un enum llamado EstadoUsuario con los valores: ACTIVO, INACTIVO, SUSPENDIDO. Luego crea una variable que use este enum.

// // TODO: Definir enum EstadoUsuario
// // TODO: Crear variable con estado ACTIVO

// 🎯 Objetivo: Practicar la creación y uso de enumeraciones.

enum EstadoUsuario {
    ACTIVO = "ACTIVO",
    INACTIVO = "INACTIVO",
    SUSPENDIDO = "SUSPENDIDO"
}

const miEstado: EstadoUsuario = EstadoUsuario.ACTIVO;
console.log(miEstado)
