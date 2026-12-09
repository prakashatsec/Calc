# Ex.06 Design of a Standard Calculator
## Date:

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :

~~~

index.html

<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#10131f">
  <title>Calc — Simple Calculator</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="calculator" aria-label="Calculator">
    <header class="topbar"><div class="brand"><span class="brand-icon">✳</span><span>calc<span class="brand-dot">.</span></span></div><span class="mode">STANDARD</span></header>
    <section class="display" aria-live="polite" aria-atomic="true">
      <div class="expression" id="expression">&nbsp;</div>
      <output class="result" id="result">0</output>
    </section>
    <section class="keys" aria-label="Calculator keys">
      <button class="key utility" data-action="clear">C</button>
      <button class="key utility" data-action="delete" aria-label="Delete last digit">DEL</button>
      <button class="key operator" data-operator="/" aria-label="Divide">÷</button>
      <button class="key operator" data-operator="*" aria-label="Multiply">×</button>
      <button class="key" data-digit="7">7</button><button class="key" data-digit="8">8</button><button class="key" data-digit="9">9</button><button class="key operator" data-operator="-" aria-label="Subtract">−</button>
      <button class="key" data-digit="4">4</button><button class="key" data-digit="5">5</button><button class="key" data-digit="6">6</button><button class="key operator" data-operator="+" aria-label="Add">+</button>
      <button class="key" data-digit="1">1</button><button class="key" data-digit="2">2</button><button class="key" data-digit="3">3</button><button class="key equals" data-action="equals" aria-label="Equals">=</button>
      <button class="key zero" data-digit="0">0</button><button class="key" data-action="decimal">.</button>
    </section>
    <footer><span>Simple things, done well.</span><span>⌨ Keyboard ready</span></footer>
  </main>
</body>
</html>


style.css

:root {
  color-scheme: dark;
  --bg: #10131f;
  --panel: #1b2030;
  --key: #272d40;
  --text: #f5f6fb;
  --muted: #8e96ad;
  --mint: #a8f0d1;
  --violet: #b7a5ff;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  background: radial-gradient(ellipse at 50% 8%, #28314b 0, transparent 48%), var(--bg);
  font-family: Inter, "Segoe UI", Arial, sans-serif;
  color: var(--text);
}

.calculator {
  width: min(390px, 100%);
  padding: 22px;
  border: 1px solid #ffffff12;
  border-radius: 26px;
  background: linear-gradient(160deg, #202638, #171b29 65%);
  box-shadow: 0 28px 80px #050711a6, 0 1px 0 #ffffff0c inset;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 3px 18px;
}

.brand {
  display: flex;
  gap: 9px;
  align-items: center;
  font-weight: 750;
  font-size: 20px;
  letter-spacing: -.06em;
}

.brand-icon {
  color: var(--mint);
  font-size: 17px;
}

.brand-dot {
  color: var(--mint);
}

.mode {
  font-size: 9px;
  letter-spacing: .16em;
  color: var(--muted);
  border: 1px solid #ffffff15;
  border-radius: 20px;
  padding: 7px 10px;
}

.display {
  height: 142px;
  padding: 18px 16px 15px;
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  text-align: right;
  background: #0f1320;
  border: 1px solid #ffffff0c;
  border-radius: 16px;
  overflow: hidden;
}

.expression {
  min-height: 24px;
  color: var(--muted);
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.result {
  font-variant-numeric: tabular-nums;
  font-size: clamp(40px, 12vw, 56px);
  font-weight: 350;
  letter-spacing: -.055em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.key {
  height: 61px;
  border: 0;
  border-radius: 14px;
  background: var(--key);
  color: var(--text);
  font-size: 20px;
  font-weight: 550;
  cursor: pointer;
  box-shadow: 0 2px 0 #ffffff0a inset;
  transition: transform .1s, filter .12s, background .12s;
}

.key:hover {
  filter: brightness(1.18);
}

.key:active {
  transform: scale(.96);
}

.key:focus-visible {
  outline: 2px solid var(--mint);
  outline-offset: 2px;
}

.utility {
  color: var(--mint);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: .04em;
  background: #23383a;
}

.operator {
  color: var(--violet);
  font-size: 23px;
  background: #302b45;
}

.equals {
  grid-row: span 2;
  background: var(--mint);
  color: #12231e;
  font-size: 27px;
}

.zero {
  grid-column: span 2;
}

footer {
  display: flex;
  justify-content: space-between;
  margin: 17px 3px 0;
  color: #777f95;
  font-size: 10px;
}

footer span:last-child {
  color: #a6afc2;
}

@media (max-width: 400px) {
  .calculator {
    padding: 17px;
    border-radius: 22px;
  }

  .key {
    height: 57px;
    gap: 8px;
  }

  .keys {
    gap: 8px;
  }

  .display {
    height: 130px;
  }
}


script.js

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

~~~

## OUTPUT:
![alt text](<Screenshot 2026-12-09 205630.png>)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
