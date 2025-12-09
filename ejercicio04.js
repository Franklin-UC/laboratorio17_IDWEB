document.getElementById('btnJson').addEventListener('click', () => {
    const output = document.getElementById('output');
    const jsonInvalido = "{nombre: 'Juan'"; 

    try {
        JSON.parse(jsonInvalido);
    } catch (e) {
        if (e instanceof SyntaxError) {
            output.innerHTML = `
                <p><strong>Tipo:</strong> ${e.name}</p>
                <p><strong>Mensaje:</strong> ${e.message}</p>
            `;
        }
    }
});