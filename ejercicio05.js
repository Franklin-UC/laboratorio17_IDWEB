document.getElementById('btnFinally').addEventListener('click', () => {
    const lista = document.getElementById('listaLog');
    lista.innerHTML = ""; 

    const log = (msg) => {
        const li = document.createElement('li');
        li.textContent = msg;
        lista.appendChild(li);
    };
    try {
        console.loog("Error tipográfico"); 
    } catch (e) {
        log("Catch: falló");
    } finally {
        log("Finally: siempre se ejecuta");
    }
});