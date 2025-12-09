const logArea = document.getElementById('logArea');

function log(msg) {
    const p = document.createElement('p');
    p.textContent = msg;
    logArea.appendChild(p);
}

function funcionNivel2() {
    try {
        console.log(x); 
    } catch (e) {
        log(`Nivel 2 atrapó el error: ${e.message}`);
        throw e; 
    }
}

function funcionNivel1() {
    try {
        funcionNivel2();
    } catch (e) {
        log(`Nivel 1 recibió el error: ${e.message}`);
        throw e; 
    }
}

document.getElementById('btnPropagar').addEventListener('click', () => {
    logArea.innerHTML = "";
    try {
        funcionNivel1();
    } catch (e) {
        log(`ERROR FINAL capturado en el nivel superior: ${e.message}`);
    }
});