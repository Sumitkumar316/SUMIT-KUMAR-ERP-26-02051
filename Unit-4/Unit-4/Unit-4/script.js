const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultSpan = document.getElementById("result");

function getNumbers() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (isNaN(a) || isNaN(b)) {
        resultSpan.textContent = "Please enter valid numbers!";
        return null;
    }
    return { a, b };
}

function add() {
    const vals = getNumbers();
    if (vals) {
        resultSpan.textContent = vals.a + vals.b;
    }
}

function subtract() {
    const vals = getNumbers();
    if (vals) {
        resultSpan.textContent = vals.a - vals.b;
    }
}

function multiply() {
    const vals = getNumbers();
    if (vals) {
        resultSpan.textContent = vals.a * vals.b;
    }
}

function divide() {
    const vals = getNumbers();
    if (vals) {
        if (vals.b === 0) {
            resultSpan.textContent = "Error: Cannot divide by zero!";
        } else {
            resultSpan.textContent = (vals.a / vals.b).toFixed(2);
        }
    }
}

document.getElementById("addBtn").addEventListener("click", add);
document.getElementById("subBtn").addEventListener("click", subtract);
document.getElementById("mulBtn").addEventListener("click", multiply);
document.getElementById("divBtn").addEventListener("click", divide);
