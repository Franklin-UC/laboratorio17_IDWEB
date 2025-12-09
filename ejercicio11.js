function dividirAsync(a, b, callback) {
    setTimeout(() => {
        if (b === 0) {
            callback(new Error("No se puede dividir entre cero"), null);
        } else {
            callback(null, a / b);
        }
    }, 1500);
}

function probarDivision(a, b) {
    const output = document.getElementById('divOutput');
    output.textContent = `Calculando ${a} / ${b}...`;
    
    dividirAsync(a, b, (error, resultado) => {
        if (error) {
            output.textContent = "Error: " + error.message;
            output.style.color = "red";
        } else {
            output.textContent = "Resultado: " + resultado;
            output.style.color = "green";
        }
    });
}