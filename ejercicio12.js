function procesarLista(numeros, callbackFinal) {
    const listaDom = document.getElementById('listaProceso');
    listaDom.innerHTML = "";
    let procesados = 0;

    numeros.forEach(num => {
        const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
        
        setTimeout(() => {
            const item = document.createElement('li');
            item.textContent = `Procesando ${num}... (Tiempo: ${tiempo}ms)`;
            listaDom.appendChild(item);
            
            procesados++;
            if (procesados === numeros.length) {
                callbackFinal("Proceso completado");
            }
        }, tiempo);
    });
}

document.getElementById('btnLista').addEventListener('click', () => {
    const numeros = [1, 2, 3, 4, 5];
    document.getElementById('finalMsg').textContent = "Iniciando...";
    
    procesarLista(numeros, (mensaje) => {
        document.getElementById('finalMsg').textContent = mensaje;
        document.getElementById('finalMsg').style.fontWeight = "bold";
    });
});