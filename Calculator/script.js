
const screen = document.querySelector(".display");
const allButtons = document.querySelectorAll(".btn");

let inputValue = "";
let storedValue = "";
let currentOperator = "";
let isResultShown = false;

allButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const buttonValue = btn.textContent;

    if (buttonValue === "C") {
      clearAll();
    } 
    else if (buttonValue === "←") {
      removeLastDigit();
    } 
    else if (isOperator(buttonValue)) {
      chooseOperator(buttonValue);
    } 
    else if (buttonValue === "=") {
      showResult();
    } 
    else {
      appendNumber(buttonValue);
    }
  });
});


function clearAll() {
  inputValue = "";
  storedValue = "";
  currentOperator = "";
  screen.value = "0";
}

function removeLastDigit() {
  inputValue = inputValue.slice(0, -1);
  screen.value = inputValue || "0";
}

function appendNumber(value) {
  if (isResultShown) {
    inputValue = "";
    isResultShown = false;
  }


  if (value === "." && inputValue.includes(".")) return;

  inputValue += value;
  screen.value = inputValue;
}

function chooseOperator(operator) {
  if (inputValue === "") return;

  if (storedValue !== "") {
    showResult();
  }

  currentOperator = operator;
  storedValue = inputValue;
  inputValue = "";
}

function showResult() {
  if (!storedValue || !inputValue || !currentOperator) return;

  const num1 = parseFloat(storedValue);
  const num2 = parseFloat(inputValue);
  let finalResult;

  switch (currentOperator) {
    case "+":
      finalResult = num1 + num2;
      break;
    case "-":
      finalResult = num1 - num2;
      break;
    case "*":
      finalResult = num1 * num2;
      break;
    case "/":
      finalResult = num2 === 0 ? "Error" : num1 / num2;
      break;
    default:
      return;
  }

  screen.value = finalResult;
  inputValue = finalResult.toString();
  storedValue = "";
  currentOperator = "";
  isResultShown = true;
}


function isOperator(value) {
  return ["+", "-", "*", "/"].includes(value);
}
