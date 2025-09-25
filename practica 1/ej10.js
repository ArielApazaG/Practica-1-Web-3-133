function tareaAsincrona() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("¡Tarea completada!");
        }, 2000);
    });
}
tareaAsincrona()
    .then(resultado => console.log(resultado))
    .catch(error => console.log(error));
