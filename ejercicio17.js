function esperarMensaje() {
    return new Promise(resolve => setTimeout(() => resolve("Mensaje cargado"), 1000));
}

document.getElementById('btnAsync1').addEventListener('click', async () => {
    const out = document.getElementById('resAsync1');
    out.textContent = "Esperando...";
    
    const mensaje = await esperarMensaje();
    out.textContent = mensaje;
});