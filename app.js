/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/
let currentNumber = '';
let previousNumber = '';
let operator = null;
let shouldResetDisplay = false;

/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.button');

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach(button => {
  button.addEventListener('click', handleButtonClick);
});

/*-------------------------------- Functions --------------------------------*/

function handleButtonClick(event) {
  const buttonElement = event.target;
  const buttonValue = buttonElement.textContent;

  if (buttonElement.classList.contains('number')) {
    handleNumber(buttonValue);
  } else if (buttonElement.classList.contains('operator') && buttonValue !== 'C') {
    handleOperator(buttonValue);
  } else if (buttonValue === 'C') {
    handleClear();
  } else if (buttonElement.classList.contains('equals')) {
    handleEquals();
  }
}

function handleNumber(num) {
  if (shouldResetDisplay) {
    currentNumber = num;
    shouldResetDisplay = false;
  } else {
    currentNumber += num;
  }
  updateDisplay();
}

function handleOperator(op) {
  if (currentNumber === '') return;
  
  if (previousNumber !== '') {
    handleEquals();
  }
  
  previousNumber = currentNumber;
  operator = op;
  shouldResetDisplay = true;
  updateDisplay();
}

function handleClear() {
  currentNumber = '';
  previousNumber = '';
  operator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function handleEquals() {
  if (operator === null || previousNumber === '' || currentNumber === '') {
    return;
  }

  let result;
  const prev = parseFloat(previousNumber);
  const current = parseFloat(currentNumber);

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      result = current !== 0 ? prev / current : 0;
      break;
    default:
      return;
  }

  currentNumber = result.toString();
  operator = null;
  previousNumber = '';
  shouldResetDisplay = true;
  updateDisplay();
}

function updateDisplay() {
  display.textContent = currentNumber || '0';
}
