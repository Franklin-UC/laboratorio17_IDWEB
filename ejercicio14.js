function cargarUsuario() {
    return new Promise((resolve) => {
        const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
        setTimeout(() => {
            resolve({ id: 1, nombre: "Juancito" });
        }, tiempo);
    });
}

document.getElementById('btnUserP').addEventListener('click', () => {
    const out = document.getElementById('outUserP');
    out.textContent = "Buscando...";
    
    cargarUsuario().then(user => {
        out.textContent = `Usuario cargado: ${user.nombre} (ID: ${user.id})`;
    });
});