
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // نمایش پیام
  function showAuthMessage(message) {
    if (typeof window.showToast === 'function') {
      window.showToast(message);
      return;
    }

    const toast = document.getElementById('toast');

    if (!toast) {
      console.warn(message);
      return;
    }

    toast.textContent = String(message);
    toast.classList.add('show');

    window.setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // مدیریت تب‌های ورود و ثبت‌نام
  const tabButtons = document.querySelectorAll('.tab-btn');
  const authForms = document.querySelectorAll('.auth-form');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tab = button.dataset.tab;

      if (!['login', 'register'].includes(tab)) return;

      tabButtons.forEach(item => {
        item.classList.toggle('active', item === button);
      });

      authForms.forEach(form => {
        form.classList.toggle(
          'active',
          form.id === (tab === 'login' ? 'loginForm' : 'registerForm')
        );
      });
    });
  });

  // نمایش و مخفی کردن رمز عبور
  function setupPasswordToggle(toggleId, inputId) {
    const toggle = document.getElementById(toggleId);
    const input = document.getElementById(inputId);

    if (!toggle || !input) return;

    toggle.addEventListener('click', () => {
      const isPassword = input.type === 'password';

      input.type = isPassword ? 'text' : 'password';
      toggle.textContent = isPassword ? '🙈' : '👁️';
    });
  }

  setupPasswordToggle('toggleLoginPwd', 'loginPassword');
  setupPasswordToggle('toggleRegPwd', 'regPassword');

  // بررسی قدرت رمز عبور
  const regPwd = document.getElementById('regPassword');
  const strengthBar = document.getElementById('pwdStrength');

  if (regPwd && strengthBar) {
    regPwd.addEventListener('input', () => {
      const password = regPwd.value;

      let strength = 0;

      if (password.length >= 8) strength += 40;
      if (/[A-Z]/.test(password)) strength += 20;
      if (/[a-z]/.test(password)) strength += 20;
      if (/[0-9]/.test(password)) strength += 10;
      if (/[^A-Za-z0-9]/.test(password)) strength += 10;

      strengthBar.style.width = `${strength}%`;

      strengthBar.style.background =
        strength < 40 ? '#ef4444' :
        strength < 70 ? '#f59e0b' :
        '#10b981';
    });
  }

  // جلوگیری از ارسال چندباره فرم
  function setFormLoading(form, loading) {
    const submitButton = form.querySelector(
      'button[type="submit"], input[type="submit"]'
    );

    if (!submitButton) return;

    if (loading) {
      submitButton.dataset.originalText =
        submitButton.textContent || '';

      submitButton.disabled = true;
    } else {
      submitButton.disabled = false;
    }
  }

  // اعتبارسنجی اولیه ورود
  const loginForm = document.getElementById('loginForm');

  loginForm?.addEventListener('submit', event => {
    event.preventDefault();

    const password = document.getElementById('loginPassword');

    const loginInputs = loginForm.querySelectorAll(
      'input:not([type="submit"]):not([type="button"]):not([type="checkbox"])'
    );

    let isValid = true;

    loginInputs.forEach(input => {
      if (!input.value.trim()) {
        input.setCustomValidity('این فیلد الزامی است.');
        isValid = false;
      } else {
        input.setCustomValidity('');
      }
    });

    if (password && password.value.length < 8) {
      password.setCustomValidity('رمز عبور باید حداقل ۸ کاراکتر باشد.');
      isValid = false;
    } else if (password) {
      password.setCustomValidity('');
    }

    if (!isValid || !loginForm.reportValidity()) return;

    showAuthMessage(
      'اعتبارسنجی اولیه انجام شد. برای ورود واقعی باید API احراز هویت متصل شود.'
    );
  });

  // اعتبارسنجی اولیه ثبت‌نام
  const registerForm = document.getElementById('registerForm');

  registerForm?.addEventListener('submit', event => {
    event.preventDefault();

    const password = document.getElementById('regPassword');

    const inputs = registerForm.querySelectorAll(
      'input:not([type="submit"]):not([type="button"]):not([type="checkbox"])'
    );

    let isValid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.setCustomValidity('این فیلد الزامی است.');
        isValid = false;
      } else {
        input.setCustomValidity('');
      }
    });

    if (password && password.value.length < 8) {
      password.setCustomValidity(
        'رمز عبور باید حداقل ۸ کاراکتر باشد.'
      );
      isValid = false;
    } else if (password) {
      password.setCustomValidity('');
    }

    if (!isValid || !registerForm.reportValidity()) return;

    showAuthMessage(
      'اعتبارسنجی اولیه انجام شد. برای ثبت‌نام واقعی باید API متصل شود.'
    );
  });

});
