function dividirPromesa(a, b) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (b === 0) reject(new Error("No se puede dividir entre cero"));
            else resolve(a / b);
        }, 1500);
    });
}

async function calcAsync(a, b) {
    const out = document.getElementById('resAsyncDiv');
    out.textContent = "Calculando...";
    out.style.color = "black";

    try {
        const resultado = await dividirPromesa(a, b);
        out.textContent = "Resultado: " + resultado;
        out.style.color = "green";
    } catch (error) {
        out.textContent = "Error: " + error.message;
        out.style.color = "red";
    }
}