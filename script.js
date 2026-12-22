
// Function to get input values
function getNumbers() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    return [a, b];
}

// Function to display result
function showResult(value) {
    document.getElementById("result").innerText =
        "Result: " + value;
}

// Addition function
function addition() {
    let [a, b] = getNumbers();
    showResult(a + b);
}

// Subtraction function
function subtraction() {
    let [a, b] = getNumbers();
    showResult(a - b);
}

// Multiplication function
function multiplication() {
    let [a, b] = getNumbers();
    showResult(a * b);
}

// Division function
function division() {
    let [a, b] = getNumbers();

    if (b === 0) {
        showResult("Cannot divide by zero!");
    } else {
        showResult(a / b);
    }
}

// Adding event listeners
document.getElementById("add")
    .addEventListener("click", addition);

document.getElementById("subtract")
    .addEventListener("click", subtraction);

document.getElementById("multiply")
    .addEventListener("click", multiplication);

document.getElementById("divide")
    .addEventListener("click", division);
