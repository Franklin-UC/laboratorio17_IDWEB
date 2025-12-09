function cargarUsuario(callback) {
    const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
    setTimeout(() => {
        const usuario = { id: 1, nombre: "Juancito" };
        callback(usuario);
    }, tiempo);
}

document.getElementById('btnUser').addEventListener('click', () => {
    const output = document.getElementById('userOutput');
    output.textContent = "Esperando base de datos...";
    
    cargarUsuario((user) => {
        output.textContent = `Usuario cargado: ${user.nombre} (ID: ${user.id})`;
    });
});