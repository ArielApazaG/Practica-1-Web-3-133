function obtenerUsuario(callback) {
    setTimeout(() => {
        const usuario = {
            id: 1,
            nombre: "Juan"
        };
        console.log("Usuario obtenido");
        callback(usuario);
    }, 1000);
}
function obtenerPedidos(usuarioId, callback) {
    setTimeout(() => {
        const pedidos = ["Pedido 1", "Pedido 2"];
        console.log("Pedidos obtenidos para el usuario:", usuarioId);
        callback(pedidos);
    }, 1000);
}
obtenerUsuario((usuario) => {
    obtenerPedidos(usuario.id, (pedidos) => {
        console.log("Pedidos:", pedidos);
    });
});
