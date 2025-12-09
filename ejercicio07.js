document.getElementById('btnType').addEventListener('click', () => {
    const res = document.getElementById('resType');
    try {
        let x = null;
        console.log(x.nombre);
    } catch (e) {
        if (e instanceof TypeError) {
            res.textContent = "Se capturó un TypeError: " + e.message;
        } else {
            res.textContent = "Otro tipo de error: " + e.message;
        }
    }
});