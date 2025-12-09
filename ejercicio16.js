function procesarNumero(num) {
    return new Promise((resolve) => {
        const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
        setTimeout(() => {
            const li = document.createElement('li');
            li.textContent = `Procesando ${num}...`;
            document.getElementById('listP').appendChild(li);
            resolve();
        }, tiempo);
    });
}

function procesarLista(numeros) {
    const promesas = numeros.map(num => procesarNumero(num));
    return Promise.all(promesas);
}

document.getElementById('btnListP').addEventListener('click', () => {
    document.getElementById('listP').innerHTML = "";
    document.getElementById('statusP').textContent = "Iniciando...";
    
    procesarLista([1, 2, 3, 4, 5]).then(() => {
        document.getElementById('statusP').textContent = "Proceso completado";
    });
});