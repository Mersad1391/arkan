
(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const notice = $("#notice");
  const showNotice = (message) => { if (notice) notice.textContent = message; };

  document.querySelectorAll(".eye-button").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.target);
      if (!input) return;
      const visible = input.type === "password";
      input.type = visible ? "text" : "password";
      button.setAttribute("aria-pressed", String(visible));
      button.setAttribute("aria-label", visible ? button.dataset.hideLabel : button.dataset.showLabel);
    });
  });

  document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const password = form.querySelector("#password");
      const confirmPassword = form.querySelector("#confirm-password");
      if (password && confirmPassword) {
        confirmPassword.setCustomValidity(password.value === confirmPassword.value ? "" :
          (document.documentElement.lang === "fa" ? "رمزهای عبور یکسان نیستند." : "Passwords do not match."));
      }
      if (!form.reportValidity()) return;
      const message = form.dataset.success;
      if (message) showNotice(message);
    });
  });

  document.querySelectorAll("#confirm-password").forEach((input) => {
    input.addEventListener("input", () => input.setCustomValidity(""));
  });

  document.querySelectorAll("[data-provider]").forEach((button) => {
    button.addEventListener("click", () => {
      showNotice(button.dataset.message || "");
    });
  });

  const sendCode = $("#send-code");
  const phoneForm = $("#phone-form");
  const otpStep = $("#otp-step");
  const phoneDisplay = $("#phone-display");
  const changePhone = $("#change-phone");
  const otpForm = $("#otp-form");

  if (sendCode && phoneForm && otpStep) {
    sendCode.addEventListener("click", () => {
      const phone = $("#phone");
      if (!phone || !phone.reportValidity()) return;
      if (phoneDisplay) phoneDisplay.textContent = phone.value;
      otpStep.hidden = false;
      phoneForm.hidden = true;
      showNotice(sendCode.dataset.success || "");
      const firstCode = $(".otp-fields input");
      if (firstCode) firstCode.focus();
    });
  }
  if (changePhone && phoneForm && otpStep) {
    changePhone.addEventListener("click", () => {
      otpStep.hidden = true;
      phoneForm.hidden = false;
      showNotice("");
      const phone = $("#phone");
      if (phone) phone.focus();
    });
  }
  if (otpForm) {
    const cells = [...otpForm.querySelectorAll(".otp-fields input")];
    cells.forEach((cell, index) => {
      cell.addEventListener("input", () => {
        cell.value = cell.value.replace(/\D/g, "").slice(0, 1);
        if (cell.value && cells[index + 1]) cells[index + 1].focus();
      });
      cell.addEventListener("keydown", (event) => {
        if (event.key === "Backspace" && !cell.value && cells[index - 1]) cells[index - 1].focus();
        if (event.key === "ArrowLeft" && cells[index - 1]) cells[index - 1].focus();
        if (event.key === "ArrowRight" && cells[index + 1]) cells[index + 1].focus();
      });
      cell.addEventListener("paste", (event) => {
        const pasted = (event.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").slice(0, 6);
        if (!pasted) return;
        event.preventDefault();
        pasted.split("").forEach((digit, i) => { if (cells[i]) cells[i].value = digit; });
        cells[Math.min(pasted.length, cells.length) - 1]?.focus();
      });
    });
    otpForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const code = cells.map((cell) => cell.value).join("");
      if (code.length !== 6) { showNotice(otpForm.dataset.invalid || ""); return; }
      showNotice(otpForm.dataset.success || "");
    });
  }
})();
