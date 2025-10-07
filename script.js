const display = document.querySelector(".result");
const buttons = document.querySelectorAll(".key");

let expression = "";

function updateDisplay(){
    display.textContent = expression || "0";
}

function clearAll(){
    expression = "";
    updateDisplay(); 
}

function backspace(){
    expression = expression.slice(0,-1);
    updateDisplay();
}

function calculate(){
    try{
        const safeExpr = expression.replace(/×/g, "*").replace(/÷/g, "/");
        const result = Function(` 'use strict'; return (${safeExpr})`)();
        expression = result.toString();
        updateDisplay();

    } catch (err) {
        display.textContent = "Error"
        expression = "";
    }
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear"){
            clearAll();
            return;
        }
        if (action === "back"){
            backspace();
            return;
        }
        if (action === "equals"){
            calculate();
            return;
        }

        if(value){
            expression += value;
            updateDisplay();
        }
    });
});

window.addEventListener("keydown", (e) => {
  const key = e.key;

  if ((key >= "0" && key <= "9") || ["+", "-", "*", "/", ".", "(", ")"].includes(key)) {
    expression += key;
    updateDisplay();
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearAll();
  }
});

updateDisplay();