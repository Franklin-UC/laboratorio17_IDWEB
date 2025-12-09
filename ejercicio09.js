function cargarMensaje(callback) {
    setTimeout(() => {
        callback("Mensaje cargado");
    }, 1000);
}

document.getElementById('btnCb').addEventListener('click', () => {
    const p = document.getElementById('msgCb');
    p.textContent = "Cargando...";
    
    cargarMensaje((mensaje) => {
        p.textContent = mensaje;
    });
});