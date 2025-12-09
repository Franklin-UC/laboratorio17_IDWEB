function procesoIndividual(num) {
    return new Promise(resolve => {
        const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
        setTimeout(() => {
            const li = document.createElement('li');
            li.textContent = `Procesando ${num}...`;
            document.getElementById('ulAsync').appendChild(li);
            resolve();
        }, tiempo);
    });
}

document.getElementById('btnListAsync').addEventListener('click', async () => {
    document.getElementById('ulAsync').innerHTML = "";
    const status = document.getElementById('finAsync');
    status.textContent = "Ejecutando...";

    const numeros = [1, 2, 3, 4, 5];

    const promesas = numeros.map(num => procesoIndividual(num));
    await Promise.all(promesas);

    status.textContent = "Proceso completado";
});