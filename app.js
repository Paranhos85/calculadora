// Main calculator logic, UI bindings, keyboard shortcuts, and PWA registration
(() => {
  const ArtEngine = window.CalcArt;
  const SoundEngine = window.CalcSound;

  const state = {
    current: "0",
    previous: null,
    operator: null,
    waitingForOperand: false,
    lastOperator: null,
    lastOperand: null,
    error: null,
    history: []
  };

  const OP_SYMBOL = { "+": "+", "-": "−", "*": "×", "/": "÷" };
  const OP_KEY_ID = { "+": "add", "-": "sub", "*": "mul", "/": "div" };

  // DOM References
  const expressionEl = document.getElementById("expression");
  const soundBadgeEl = document.getElementById("soundBadge");
  const resultEl = document.getElementById("result");
  const keypadEl = document.getElementById("keypad");
  const allKeys = Array.from(keypadEl.querySelectorAll("button.key"));
  const muteBtn = document.getElementById("muteBtn");
  const shuffleBtn = document.getElementById("shuffleBtn");
  const soundOnIcon = document.getElementById("soundOnIcon");
  const soundOffIcon = document.getElementById("soundOffIcon");
  const statusLed = document.getElementById("statusLed");
  const soundProfileEl = document.getElementById("soundProfile");
  const historyBtn = document.getElementById("historyBtn");
  const historyPanel = document.getElementById("historyPanel");
  const historyList = document.getElementById("historyList");
  const historyEmpty = document.getElementById("historyEmpty");
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");

  function setSoundBadge(text) {
    if (!soundBadgeEl) return;
    if (SoundEngine.isMuted()) {
      soundBadgeEl.textContent = "Som silenciado";
      return;
    }
    if (text) {
      soundBadgeEl.textContent = `♪ ${text}`;
    } else {
      const map = {
        unique: "Som único por tecla",
        mechanical: "Modo: Mecânico",
        retro: "Modo: Bipe Retrô",
        marimba: "Modo: Marimba"
      };
      soundBadgeEl.textContent = map[SoundEngine.getProfile()] || "Som ativo";
    }
  }

  function formatDisplay(raw) {
    if (raw === null || raw === undefined) return "0";
    const str = String(raw);
    if (str.includes("e") || str.includes("E")) {
      return str.replace(".", ",");
    }
    const isNeg = str.startsWith("-");
    const unsigned = isNeg ? str.slice(1) : str;
    const [intPart, decPart] = unsigned.split(".");
    const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    const prefix = isNeg ? "−" : "";
    return decPart !== undefined ? `${prefix}${formattedInt},${decPart}` : `${prefix}${formattedInt}`;
  }

  function compute(a, b, op) {
    let res;
    if (op === "+") res = a + b;
    else if (op === "-") res = a - b;
    else if (op === "*") res = a * b;
    else if (op === "/") {
      if (b === 0) return { error: "Divisão por 0" };
      res = a / b;
    } else {
      return { value: b };
    }
    if (!Number.isFinite(res)) return { error: "Resultado inválido" };
    const clean = Number(res.toPrecision(12));
    return { value: String(clean) };
  }

  function updateUI() {
    keypadEl.querySelectorAll(".key-op").forEach((btn) => {
      const isSelected = state.operator && btn.dataset.value === state.operator && state.waitingForOperand;
      btn.classList.toggle("selected", Boolean(isSelected));
    });

    if (state.error) {
      expressionEl.textContent = "";
      resultEl.textContent = state.error;
      resultEl.className = "result error";
      return;
    }

    if (state.previous !== null && state.operator) {
      expressionEl.textContent = `${formatDisplay(state.previous)} ${OP_SYMBOL[state.operator]}`;
    } else {
      expressionEl.textContent = "";
    }

    const displayText = formatDisplay(state.current);
    resultEl.textContent = displayText;
    resultEl.className = "result";
    if (displayText.length > 13) {
      resultEl.classList.add("tiny");
    } else if (displayText.length > 9) {
      resultEl.classList.add("compact");
    }
  }

  function renderHistory() {
    historyList.innerHTML = "";
    historyEmpty.style.display = state.history.length ? "none" : "block";
    state.history.forEach((entry, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "history-item";
      btn.dataset.index = String(idx);
      btn.innerHTML = `<span class="history-exp">${entry.exp}</span><span class="history-res">= ${formatDisplay(entry.res)}</span>`;
      li.appendChild(btn);
      historyList.appendChild(li);
    });
  }

  function clearAll() {
    state.current = "0";
    state.previous = null;
    state.operator = null;
    state.waitingForOperand = false;
    state.lastOperator = null;
    state.lastOperand = null;
    state.error = null;
  }

  function inputDigit(digit) {
    if (state.error) clearAll();
    if (state.waitingForOperand) {
      state.current = digit;
      state.waitingForOperand = false;
    } else {
      const digitsOnly = state.current.replace(/[^0-9]/g, "");
      if (digitsOnly.length >= 14) return;
      state.current = state.current === "0" ? digit : state.current + digit;
    }
  }

  function inputDecimal() {
    if (state.error) clearAll();
    if (state.waitingForOperand) {
      state.current = "0.";
      state.waitingForOperand = false;
      return;
    }
    if (!state.current.includes(".")) {
      state.current += ".";
    }
  }

  function handleBackspace() {
    if (state.error) {
      clearAll();
      return;
    }
    if (state.waitingForOperand) return;
    if (state.current.length <= 1 || (state.current.length === 2 && state.current.startsWith("-"))) {
      state.current = "0";
    } else {
      state.current = state.current.slice(0, -1);
    }
  }

  function handlePercent() {
    if (state.error) return;
    const val = parseFloat(state.current);
    if (Number.isNaN(val)) return;
    const pct = Number((val / 100).toPrecision(12));
    state.current = String(pct);
  }

  function handleOperator(nextOp) {
    if (state.error) clearAll();
    const inputVal = parseFloat(state.current);

    if (state.operator && state.waitingForOperand) {
      state.operator = nextOp;
      return;
    }

    if (state.previous === null) {
      state.previous = state.current;
    } else if (state.operator) {
      const calc = compute(parseFloat(state.previous), inputVal, state.operator);
      if (calc.error) {
        state.error = calc.error;
        setSoundBadge(SoundEngine.play("error", "", "error"));
        return;
      }
      state.current = calc.value;
      state.previous = calc.value;
    }

    state.operator = nextOp;
    state.waitingForOperand = true;
  }

  function handleEquals() {
    if (state.error) {
      clearAll();
      return;
    }

    let a, b, op;
    if (state.operator && state.previous !== null) {
      a = parseFloat(state.previous);
      b = parseFloat(state.current);
      op = state.operator;
      state.lastOperator = op;
      state.lastOperand = state.current;
    } else if (state.lastOperator && state.lastOperand !== null) {
      a = parseFloat(state.current);
      b = parseFloat(state.lastOperand);
      op = state.lastOperator;
    } else {
      return;
    }

    const calc = compute(a, b, op);
    if (calc.error) {
      state.error = calc.error;
      setSoundBadge(SoundEngine.play("error", "", "error"));
      return;
    }

    const expText = `${formatDisplay(a)} ${OP_SYMBOL[op]} ${formatDisplay(b)}`;
    state.history.unshift({ exp: expText, res: calc.value });
    if (state.history.length > 6) state.history.pop();
    renderHistory();

    state.current = calc.value;
    state.previous = null;
    state.operator = null;
    state.waitingForOperand = true;
  }

  function triggerAction(action, value, keyId) {
    let playedLabel = null;
    if (action === "digit") {
      playedLabel = SoundEngine.play("digit", value, keyId || value);
      inputDigit(value);
    } else if (action === "decimal") {
      playedLabel = SoundEngine.play("decimal", ".", "decimal");
      inputDecimal();
    } else if (action === "operator") {
      playedLabel = SoundEngine.play("operator", value, keyId || OP_KEY_ID[value]);
      handleOperator(value);
    } else if (action === "clear") {
      playedLabel = SoundEngine.play("fn", "", "clear");
      clearAll();
    } else if (action === "backspace") {
      playedLabel = SoundEngine.play("fn", "", "backspace");
      handleBackspace();
    } else if (action === "percent") {
      playedLabel = SoundEngine.play("fn", "", "percent");
      handlePercent();
    } else if (action === "equals") {
      handleEquals();
      if (!state.error) {
        playedLabel = SoundEngine.play("equals", "=", "equals");
      }
    }
    if (!state.error) setSoundBadge(playedLabel);
    updateUI();
  }

  keypadEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    triggerAction(btn.dataset.action, btn.dataset.value || "", btn.dataset.keyId || "");
  });

  historyList.addEventListener("click", (e) => {
    const btn = e.target.closest(".history-item");
    if (!btn) return;
    const idx = Number(btn.dataset.index);
    const item = state.history[idx];
    if (!item) return;
    setSoundBadge(SoundEngine.play("digit", "5", "5"));
    state.error = null;
    state.current = item.res;
    state.waitingForOperand = false;
    updateUI();
  });

  clearHistoryBtn.addEventListener("click", () => {
    setSoundBadge(SoundEngine.play("fn", "", "clear"));
    state.history = [];
    renderHistory();
  });

  historyBtn.addEventListener("click", () => {
    const isOpen = historyPanel.classList.toggle("open");
    historyBtn.classList.toggle("active", isOpen);
    historyBtn.setAttribute("aria-expanded", String(isOpen));
    SoundEngine.play("fn", "", "div");
  });

  shuffleBtn.addEventListener("click", () => {
    ArtEngine.applyRandomImages(allKeys, true);
    setSoundBadge(SoundEngine.play("fn", "", "percent") || "Fundos embaralhados!");
  });

  function toggleMute() {
    const nextMuted = !SoundEngine.isMuted();
    SoundEngine.setMuted(nextMuted);
    muteBtn.classList.toggle("muted", nextMuted);
    muteBtn.setAttribute("aria-pressed", String(nextMuted));
    muteBtn.setAttribute("aria-label", nextMuted ? "Ativar som" : "Silenciar som");
    soundOnIcon.style.display = nextMuted ? "none" : "block";
    soundOffIcon.style.display = nextMuted ? "block" : "none";
    statusLed.classList.toggle("muted", nextMuted);
    if (!nextMuted) {
      setSoundBadge(SoundEngine.play("digit", "7", "7"));
    } else {
      setSoundBadge();
    }
  }

  muteBtn.addEventListener("click", toggleMute);

  soundProfileEl.addEventListener("change", () => {
    SoundEngine.setProfile(soundProfileEl.value);
    setSoundBadge(SoundEngine.play("equals", "=", "equals"));
  });

  function flashButton(selector) {
    const btn = keypadEl.querySelector(selector);
    if (!btn) return;
    btn.classList.add("pressed");
    setTimeout(() => btn.classList.remove("pressed"), 110);
  }

  window.addEventListener("keydown", (e) => {
    if (e.target === soundProfileEl) return;
    const key = e.key;

    if (key >= "0" && key <= "9") {
      e.preventDefault();
      flashButton(`button[data-action="digit"][data-value="${key}"]`);
      triggerAction("digit", key, key);
    } else if (key === "," || key === ".") {
      e.preventDefault();
      flashButton('button[data-action="decimal"]');
      triggerAction("decimal", ".", "decimal");
    } else if (key === "+" || key === "-" || key === "*" || key === "/") {
      e.preventDefault();
      flashButton(`button[data-action="operator"][data-value="${key}"]`);
      triggerAction("operator", key, OP_KEY_ID[key]);
    } else if (key === "Enter" || key === "=") {
      e.preventDefault();
      flashButton('button[data-action="equals"]');
      triggerAction("equals", "=", "equals");
    } else if (key === "Backspace") {
      e.preventDefault();
      flashButton('button[data-action="backspace"]');
      triggerAction("backspace", "", "backspace");
    } else if (key === "Escape" || key === "Delete") {
      e.preventDefault();
      flashButton('button[data-action="clear"]');
      triggerAction("clear", "", "clear");
    } else if (key === "%") {
      e.preventDefault();
      flashButton('button[data-action="percent"]');
      triggerAction("percent", "", "percent");
    } else if (key.toLowerCase() === "m") {
      e.preventDefault();
      toggleMute();
    }
  });

  // Persist sound preference safely
  try {
    const savedProfile = localStorage.getItem("calc_sound_profile_v2");
    if (savedProfile && ["unique", "mechanical", "retro", "marimba"].includes(savedProfile)) {
      soundProfileEl.value = savedProfile;
      SoundEngine.setProfile(savedProfile);
    }
    soundProfileEl.addEventListener("change", () => {
      try { localStorage.setItem("calc_sound_profile_v2", soundProfileEl.value); } catch (_) {}
    });
  } catch (_) {}

  ArtEngine.applyRandomImages(allKeys, false);
  setSoundBadge();
  updateUI();
  renderHistory();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
