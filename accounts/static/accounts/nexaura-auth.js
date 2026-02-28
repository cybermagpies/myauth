const tabLogin = document.getElementById("tab-login");
const tabRegister = document.getElementById("tab-register");
const panelLogin = document.getElementById("panel-login");
const panelRegister = document.getElementById("panel-register");

function show(which) {
  const isLogin = which === "login";

  tabLogin.classList.toggle("is-active", isLogin);
  tabRegister.classList.toggle("is-active", !isLogin);

  tabLogin.setAttribute("aria-selected", String(isLogin));
  tabRegister.setAttribute("aria-selected", String(!isLogin));

  panelLogin.classList.toggle("is-active", isLogin);
  panelRegister.classList.toggle("is-active", !isLogin);

  panelLogin.hidden = !isLogin;
  panelRegister.hidden = isLogin;

  // Focus first field
  const first = (isLogin ? panelLogin : panelRegister).querySelector("input");
  if (first) first.focus();
}

tabLogin?.addEventListener("click", () => show("login"));
tabRegister?.addEventListener("click", () => show("register"));

document.querySelectorAll("[data-switch]").forEach(btn => {
  btn.addEventListener("click", () => show(btn.dataset.switch));
});

// Password show/hide
document.querySelectorAll("[data-peek]").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = document.querySelector(btn.dataset.peek);
    if (!input) return;
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    btn.textContent = isPassword ? "Hide" : "Show";
  });
});

// Strength meter (register)
const p1 = document.getElementById("reg-password1");
const meterBar = document.querySelector(".meter .bar");
const strengthText = document.getElementById("strengthText");

function scorePassword(pw) {
  let score = 0;
  if (!pw) return 0;
  if (pw.length >= 8) score += 25;
  if (pw.length >= 12) score += 20;
  if (/[A-Z]/.test(pw)) score += 15;
  if (/[0-9]/.test(pw)) score += 15;
  if (/[^A-Za-z0-9]/.test(pw)) score += 25;
  return Math.min(score, 100);
}

p1?.addEventListener("input", () => {
  const v = p1.value;
  const s = scorePassword(v);
  if (meterBar) meterBar.style.width = `${s}%`;
  if (strengthText) {
    if (s < 35) strengthText.textContent = "Weak — add length, numbers, and symbols.";
    else if (s < 70) strengthText.textContent = "Good — make it longer for extra safety.";
    else strengthText.textContent = "Strong — nice! Keep it unique.";
  }
});

// Default view (login)
show("login");
