function obtenerUsuarioPromesa() {
    return new Promise(resolve => {
        const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
        setTimeout(() => resolve({ id: 1, nombre: "Juancito" }), tiempo);
    });
}

document.getElementById('btnAsyncUser').addEventListener('click', async () => {
    const out = document.getElementById('resAsyncUser');
    out.textContent = "Cargando...";
    
    const user = await obtenerUsuarioPromesa();
    out.textContent = `Usuario cargado: ${user.nombre} (ID: ${user.id})`;
});