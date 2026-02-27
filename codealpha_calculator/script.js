let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = Function("return " + display.value)();
    } catch {
        display.value = "Error";
    }
}

/* ✅ Highlight Animation */
function highlightButton(value) {
    buttons.forEach(button => {
        if (button.innerText === value) {
            button.classList.add("active");
            setTimeout(() => button.classList.remove("active"), 150);
        }
    });
}

/* ✅ PROFESSIONAL Keyboard Handler (No Double Input) */
document.addEventListener("keydown", function (event) {

    const key = event.key;
    const code = event.code;

    /* ✅ NUMBERS */
    if (!isNaN(key)) {
        appendValue(key);
        highlightButton(key);
        return;
    }

    /* ✅ DECIMAL */
    if (key === "." || code === "NumpadDecimal") {
        appendValue(".");
        highlightButton(".");
        return;
    }

    /* ✅ OPERATORS (Single Handling) */
    switch (key) {
        case "+":
            appendValue("+");
            highlightButton("+");
            return;

        case "-":
            appendValue("-");
            highlightButton("−");
            return;

        case "*":
            appendValue("*");
            highlightButton("×");
            return;

        case "/":
            appendValue("/");
            highlightButton("÷");
            return;

        case "%":
            appendValue("%");
            highlightButton("%");
            return;
    }

    /* ✅ NUMPAD OPERATORS (Handled Separately) */
    switch (code) {
        case "NumpadAdd":
            appendValue("+");
            highlightButton("+");
            return;

        case "NumpadSubtract":
            appendValue("-");
            highlightButton("−");
            return;

        case "NumpadMultiply":
            appendValue("*");
            highlightButton("×");
            return;

        case "NumpadDivide":
            appendValue("/");
            highlightButton("÷");
            return;

        case "NumpadEnter":
            calculate();
            highlightButton("=");
            return;
    }

    /* ✅ ENTER */
    if (key === "Enter") {
        calculate();
        highlightButton("=");
        return;
    }

    /* ✅ BACKSPACE */
    if (key === "Backspace") {
        deleteLast();
        return;
    }

    /* ✅ ESCAPE */
    if (key === "Escape") {
        clearDisplay();
        highlightButton("C");
        return;
    }
});
