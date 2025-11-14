let calc = document.createElement("div");
calc.id = "calculator";
document.body.appendChild(calc);


let display = document.createElement("input");
display.type = "text";
display.id = "theDisplay";
display.readOnly = true;
calc.appendChild(display);


let preValue = document.createElement("input");
preValue.type = "text";
preValue.id = "preValue";
preValue.value = "0";
preValue.style.display = "none";

let preOp = document.createElement("input");
preOp.type = "text";
preOp.id = "preOp";
preOp.value = "+";
preOp.style.display = "none";

calc.appendChild(preValue);
calc.appendChild(preOp);


function createButton(text, onClickFunction) {
    let btn = document.createElement("button");
    btn.textContent = text;
    btn.className = "calc-btn";
    btn.onclick = onClickFunction;
    calc.appendChild(btn);
    return btn;
}

function updateDisplay(num) {
    let d = document.getElementById("theDisplay");
    d.value = d.value + num;
}

// doCalc operator
function doCalc(op) {
    let pv = Number(document.getElementById("preValue").value);
    let current = Number(document.getElementById("theDisplay").value);
    let lastOp = document.getElementById("preOp").value;

    let result = pv;

    if (lastOp === "+") result = pv + current;
    if (lastOp === "-") result = pv - current;
    if (lastOp === "*") result = pv * current;
    if (lastOp === "/") result = pv / current;

    // Store new result
    document.getElementById("preValue").value = result;

    // Update operator
    document.getElementById("preOp").value = op;

    if (op === "=") {
        document.getElementById("theDisplay").value = result;
    } else {
        document.getElementById("theDisplay").value = "";
    }
}

//digits and decimal
for (let i = 1; i <= 9; i++) {
    createButton(i, () => updateDisplay(i));
}
createButton(0, () => updateDisplay(0));
createButton(".", () => updateDisplay("."));


//Operators
createButton("=", () => doCalc("="));
createButton("+", () => doCalc("+"));
createButton("-", () => doCalc("-"));
createButton("x", () => doCalc("*"));
createButton("/", () => doCalc("/"));


//square root
createButton("ROOT", () => {
    let d = document.getElementById("theDisplay");
    let value = Number(d.value);

    if (value >= 0) {
        d.value = Math.sqrt(value);
    } else {
        d.value = "ERR";
    }
});

//percentage
createButton("%", () => {
    let d = document.getElementById("theDisplay");
    let current = Number(d.value);
    let pv = Number(document.getElementById("preValue").value);

    let percentageValue = (pv * current) / 100;
    d.value = percentageValue;
});

//Clear calc
createButton("C", () => {
    document.getElementById("theDisplay").value = "";
    document.getElementById("preValue").value = "0";
    document.getElementById("preOp").value = "+";
});
