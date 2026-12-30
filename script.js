const screen = document.querySelector(".screen");
const digitButtons = document.querySelectorAll("[data-digit]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const actionButtons = document.querySelectorAll("[data-action]");

const add = function (a, b) {
    return a + b;
};

const subtract = function (a, b) {
    return a - b;
};

const multiply = function (a, b) {
    return a * b;
};

const divide = function (a, b) {
    if (b === 0) {
        return "MATH ERROR";
    }
    return a / b;
};

const operate = function (operation, a, b) {
    switch (operation) {
        case "+":
            return add(a, b);
        case "-":
            return subtract(a, b);
        case "*":
        case "×":
            return multiply(a, b);
        case "/":
        case "÷":
            return divide(a, b);
        default:
            return null;
    }
};

let mode = "typing";
let firstNumber = null;
let operator = null;

function clearCalculator() {
    screen.value = "";
    firstNumber = null;
    operator = null;
    mode = "typing";
}

function handleBackspace() {
    screen.value = screen.value.slice(0, -1);
}

function handleDigit(digit) {
    if (mode === "operator" || mode === "result") {
        screen.value = digit;
        mode = "typing";
    } else if (screen.value === "0") {
        screen.value = digit;
    } else {
        screen.value += digit;
    }
}

function handleDecimal() {
    if (mode === "operator" || mode === "result") {
        screen.value = "0.";
        mode = "typing";
        return;
    }

    if (screen.value === "") {
        screen.value = "0.";
    } else if (!screen.value.includes(".")) {
        screen.value += ".";
    }
}

function handleOperator(nextOperator) {
    const currentValue = Number(screen.value);

    if (firstNumber !== null && operator !== null && mode === "typing") {
        const result = operate(operator, firstNumber, currentValue);
        screen.value = String(result);
        firstNumber = typeof result === "number" ? result : null;
    } else if (screen.value !== "") {
        firstNumber = currentValue;
    }

    operator = nextOperator;
    mode = "operator";
}

function handleEquals() {
    if (firstNumber === null || operator === null || screen.value === "") {
        return;
    }

    const secondNumber = Number(screen.value);
    const result = operate(operator, firstNumber, secondNumber);

    screen.value = String(result);
    firstNumber = null;
    operator = null;
    mode = "result";
}

digitButtons.forEach((button) => {
    button.addEventListener("click", () => {
        handleDigit(button.dataset.digit);
    });
});

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        handleOperator(button.dataset.operator);
    });
});

actionButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;

        if (action === "clear") {
            clearCalculator();
        } else if (action === "backspace") {
            handleBackspace();
        } else if (action === "decimal") {
            handleDecimal();
        } else if (action === "equals") {
            handleEquals();
        }
    });
});

window.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const { key } = event;

    if (/^[0-9]$/.test(key)) {
        handleDigit(key);
    } else if (key === ".") {
        handleDecimal();
    } else if (["+", "-", "*", "/"].includes(key)) {
        event.preventDefault();
        handleOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleEquals();
    } else if (key === "Backspace") {
        handleBackspace();
    } else if (key === "Escape") {
        clearCalculator();
    }
});