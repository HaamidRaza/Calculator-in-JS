let display = '0';
let runningTotal = 0;
let previousOperator;
const screen = document.querySelector('.screen');
function buttonClick(value){
    if(isNaN(parseInt(value))){
        handleSymbol(value);
    } else {
        handleNumber(value);
    }
    rerender();
}

function handleNumber(value){
    if (display === '0'){
        display = value;
    } else {
        display += value;
    }
};

function handleMath(value){
    if(display === "0"){
        return;
    }

    const intDisplay = parseInt(display);
    if(runningTotal === 0){
        runningTotal = intDisplay;
    } else {
        flushOperation(intDisplay);
    }

    previousOperator = value;
    display = "0";
}

function flushOperation(intDisplay){
    if (previousOperator === "+") {
        runningTotal += intDisplay;
    } else if (previousOperator === "-") {
        runningTotal -= intDisplay;
    } else if (previousOperator === "×") {
        runningTotal *= intDisplay;
    } else {
        runningTotal /= intDisplay;
    }
}

function handleSymbol(value){
    switch (value) {
        case "C":
        display = "0";
        runningTotal = 0;
        break;
        case "=":
            if (previousOperator === null){
                return;
            }

            flushOperation(parseInt(display));
            previousOperator = null;
            display = +runningTotal;
            runningTotal = 0;
        break;
        case  "←":
            if (display.length === 1){
                display = "0";
            } else {
                display = display.substring(0,display.length - 1);
            }
            break;
        case "+":
        case "-":
        case "×":
        case "÷":
        handleMath(value);
        break;
    }
};

function rerender() {
    screen.innerText = display;   
}

function click(){
    document.querySelector(".clacBtn")
    .addEventListener("click",function(event){
        buttonClick(event.target.innerText);
    });
}

click();