function obtenerDatos() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Datos recibidos");
        }, 1000);
    });
}
function obtenerDatosConCallback(callback) {
    obtenerDatos()
        .then((resultado) => callback(null, resultado)) 
        .catch((error) => callback(error));
}
obtenerDatosConCallback((error, resultado) => {
    if (error) {
        console.log("Ocurrió un error", error);
    } else {
        console.log("Resultado usando callback:", resultado); 
    }
});
