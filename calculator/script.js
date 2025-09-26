const exprEl = document.getElementById("expression");
const resEl = document.getElementById("result");
const historyPanel = document.getElementById("history-panel");
const historyEl = document.getElementById("history");

let expression = "";
let history = JSON.parse(localStorage.getItem("calc_history") || "[]");

function render() {
  exprEl.textContent = expression || "0";
}

function setResult(val) {
  resEl.textContent = val;
}

function compute() {
  try {
    const result = eval(expression);
    setResult(result);
    saveHistory(expression, result);
  } catch {
    setResult("Error");
  }
}

function saveHistory(expr, result) {
  history.unshift({ expr, result });
  if (history.length > 20) history.pop();
  localStorage.setItem("calc_history", JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  historyEl.innerHTML = "";
  if (history.length === 0) {
    historyEl.innerHTML = "<div>No history</div>";
    return;
  }
  history.forEach((item) => {
    const div = document.createElement("div");
    div.textContent = `${item.expr} = ${item.result}`;
    div.addEventListener("click", () => {
      expression = item.expr;
      render();
      setResult(item.result);
    });
    historyEl.appendChild(div);
  });
}

// Keypad
document.getElementById("pad").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const v = btn.dataset.value;
  if (btn.id === "clear") {
    expression = "";
    setResult(0);
    render();
  } else if (btn.id === "del") {
    expression = expression.slice(0, -1);
    render();
  } else if (btn.id === "equals") {
    compute();
  } else {
    expression += v;
    render();
  }
});

// History popup
document.getElementById("history-btn").onclick = () => {
  historyPanel.style.display = "flex";
};
document.getElementById("close-history").onclick = () => {
  historyPanel.style.display = "none";
};
document.getElementById("clear-history").onclick = () => {
  if (confirm("Clear all history?")) {
    history = [];
    localStorage.removeItem("calc_history");
    renderHistory();
  }
};

// Keyboard input
window.addEventListener("keydown", (e) => {
  if (/[0-9]/.test(e.key) || ["+", "-", "*", "/", "%", "."].includes(e.key)) {
    expression += e.key;
    render();
  } else if (e.key === "Enter") {
    compute();
  } else if (e.key === "Backspace") {
    expression = expression.slice(0, -1);
    render();
  }
});

render();
renderHistory();
