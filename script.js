const expression = document.querySelector("#expression");
const result = document.querySelector("#result");
let current = "0";
let stored = null;
let operator = null;
let waitingForNumber = false;
let justCalculated = false;

function update() {
  result.textContent = current;
  expression.textContent = operator && stored !== null
    ? `${stored} ${symbol(operator)} ${waitingForNumber ? "" : current}`
    : "\u00a0";
}
function symbol(op) { return ({ "+": "+", "-": "−", "*": "×", "/": "÷" })[op]; }
function clearAll() { current = "0"; stored = null; operator = null; waitingForNumber = false; justCalculated = false; update(); }
function inputDigit(digit) {
  if (current === "Error" || waitingForNumber || justCalculated) {
    current = digit; waitingForNumber = false; justCalculated = false;
  } else if (current.length < 14) current = current === "0" ? digit : current + digit;
  update();
}
function inputDecimal() {
  if (current === "Error" || waitingForNumber || justCalculated) {
    current = "0."; waitingForNumber = false; justCalculated = false;
  } else if (!current.includes(".")) current += ".";
  update();
}
function calculate(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") return b === 0 ? null : a / b;
  return b;
}
function format(value) {
  if (!Number.isFinite(value)) return "Error";
  const rounded = Number(value.toPrecision(12));
  return String(Object.is(rounded, -0) ? 0 : rounded);
}
function chooseOperator(nextOperator) {
  if (current === "Error") return clearAll();
  const input = Number(current);
  if (operator && !waitingForNumber) {
    const answer = calculate(stored, input, operator);
    if (answer === null) { current = "Error"; stored = null; operator = null; update(); return; }
    current = format(answer); stored = Number(current);
  } else stored = input;
  operator = nextOperator; waitingForNumber = true; justCalculated = false; update();
}
function equals() {
  if (!operator || stored === null || waitingForNumber || current === "Error") return;
  const answer = calculate(stored, Number(current), operator);
  expression.textContent = `${stored} ${symbol(operator)} ${current} =`;
  current = answer === null ? "Error" : format(answer);
  stored = null; operator = null; waitingForNumber = false; justCalculated = true; update();
}
function deleteDigit() {
  if (current === "Error" || justCalculated) return clearAll();
  if (waitingForNumber) return;
  current = current.length <= 1 || (current.length === 2 && current.startsWith("-")) ? "0" : current.slice(0, -1);
  update();
}
document.querySelector(".keys").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.digit !== undefined) inputDigit(button.dataset.digit);
  else if (button.dataset.operator) chooseOperator(button.dataset.operator);
  else if (button.dataset.action === "decimal") inputDecimal();
  else if (button.dataset.action === "clear") clearAll();
  else if (button.dataset.action === "delete") deleteDigit();
  else if (button.dataset.action === "equals") equals();
});
document.addEventListener("keydown", event => {
  if (/^[0-9]$/.test(event.key)) inputDigit(event.key);
  else if (event.key === ".") inputDecimal();
  else if (["+", "-", "*", "/"].includes(event.key)) chooseOperator(event.key);
  else if (event.key === "Enter" || event.key === "=") { event.preventDefault(); equals(); }
  else if (event.key === "Backspace") deleteDigit();
  else if (event.key === "Escape" || event.key.toLowerCase() === "c") clearAll();
});
update();
