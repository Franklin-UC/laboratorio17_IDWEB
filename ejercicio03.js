document.getElementById('btnError').addEventListener('click', () => {
    const salida = document.getElementById('resultado');
    try {
        throw new Error("¡Esto es un error provocado intencionalmente!");
    } catch (error) {
        salida.textContent = "Mensaje del error: " + error.message;
    }
});