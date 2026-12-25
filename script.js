const screen = document.querySelector(".screen");
const digitButtons = document.querySelectorAll("[data-digit]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const actionButtons = document.querySelectorAll("[data-action]");





const add = function (a, b) {
    let sum = a + b;
    return sum;
};

const subtract = function (a, b) {
    let sub = a - b;
    return sub;
};

const multiply = function (a, b) {
    let multiplied = a * b;
    return multiplied;
};

const divide = function (a, b) {
    if (b === 0) {
        return "MATH ERROR"
    }
    let divided = a / b;
    return divided;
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
let secondNumber = null;



digitButtons.forEach((button) => {
    button.addEventListener("click", () => {
        handleDigit(button.dataset.digit);
    })
})

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const op = button.dataset.operator;
        // Save first number & operator, then reset/prepare for second number
    }
    )
})

actionButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;

        if (action === "clear") {
            screen.value = "";
            firstNumber = null;
            operator = null;
            mode = "typing";
        } else if (action === "backspace") {
            screen.value = screen.value.slice(0, -1);
        } else if (action === "decimal") {
            if (!screen.value.includes(".")) {
                screen.value += ".";
            }
        } else if (action === "equals") {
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
    });
});

function handleDigit(digit) {
    if (mode === "operator" || mode === "result") {
        screen.value = digit;
        mode = "typing";
    } else {
        if (screen.value === "0") {
            screen.value = digit;
        } else {
            screen.value += digit;
        }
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


operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const nextOperator = button.dataset.operator;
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
    });
});