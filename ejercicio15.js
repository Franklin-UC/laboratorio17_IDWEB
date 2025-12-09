function dividirAsync(a, b) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (b === 0) {
                reject(new Error("No se puede dividir entre cero"));
            } else {
                resolve(a / b);
            }
        }, 1500);
    });
}

function runDiv(a, b) {
    const out = document.getElementById('outDivP');
    out.textContent = "Calculando...";
    out.style.color = "black";
    
    dividirAsync(a, b)
        .then(res => {
            out.textContent = "Resultado: " + res;
            out.style.color = "green";
        })
        .catch(err => {
            out.textContent = "Error: " + err.message;
            out.style.color = "red";
        });
}