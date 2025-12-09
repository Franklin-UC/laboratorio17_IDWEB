function cargarMensaje() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Mensaje cargado");
        }, 1000);
    });
}

document.getElementById('btnProm1').addEventListener('click', () => {
    const out = document.getElementById('outProm1');
    out.textContent = "Esperando...";
    
    cargarMensaje().then(mensaje => {
        out.textContent = mensaje;
    });
});