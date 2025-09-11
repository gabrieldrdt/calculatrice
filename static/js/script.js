let expression = "";
let operationEnCours = false;
let dernierResultat = 0;

document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (/[0-9.]/.test(key)) {
        appendToDisplay(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendToDisplay(key);
    } else if (key === 'Enter') {
        calculate();
    } else if (key === 'Backspace') {
        clearDisplay();
    }
});

function appendToDisplay(value) {
    const display = document.getElementById('display');
    if (value === 'C') {
        clearDisplay();
        return;
    }
    if (value === '=') {
        calculate();
        return;
    }
    if (['+', '-', '*', '/'].includes(value)) {
        if (!operationEnCours) {
            expression = expression === "" ? dernierResultat.toString() : expression;
            expression += value;
            operationEnCours = true;
        }
    } else {
        if (operationEnCours && ['+', '-', '*', '/'].includes(display.value)) {
            expression = expression.slice(0, -1) + value;
        } else {
            expression += value;
        }
        operationEnCours = false;
    }
    display.value = expression || "0";
}

function clearDisplay() {
    expression = "";
    operationEnCours = false;
    document.getElementById('display').value = "0";
}

function calculate() {
    fetch('/calculate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ expression: expression })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        if (data.error) {
            alert('Erreur : ' + data.error);
            clearDisplay();
        } else {
            document.getElementById('display').value = data.result;
            expression = data.result;
            dernierResultat = parseFloat(data.result);
            operationEnCours = false;
        }
    })
    .catch(error => {
        console.error('Erreur :', error); // Log dans la console pour débogage
        alert('Erreur : Impossible de parser la réponse. Vérifiez la console.');
        clearDisplay();
    });
}