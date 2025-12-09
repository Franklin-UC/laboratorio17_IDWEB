function validarEdad(edad) {
    const numeroEdad = Number(edad);
    if (isNaN(numeroEdad) || numeroEdad < 0 || edad === "") {
        throw new Error("Edad inválida");
    }
    return "Edad válida: " + numeroEdad;
}

document.getElementById('btnValidar').addEventListener('click', () => {
    const input = document.getElementById('inputEdad').value;
    const mensaje = document.getElementById('mensaje');
    
    try {
        mensaje.textContent = validarEdad(input);
        mensaje.style.color = "green";
    } catch (e) {
        mensaje.textContent = e.message;
        mensaje.style.color = "red";
    }
});