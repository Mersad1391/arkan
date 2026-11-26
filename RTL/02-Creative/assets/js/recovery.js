
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const recoveryState = {
    currentStep: 1,
    selectedChannel: 'sms',
    timer: null,
    remainingTime: 119
  };

  const OTP_LENGTH = 5;

  function showRecoveryToast(message) {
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

  // مدیریت کانال بازیابی
  window.setRecoveryChannel = function (channel) {

    if (!['sms', 'email'].includes(channel)) return;

    recoveryState.selectedChannel = channel;

  };

  // تغییر مرحله
  window.goToStep = function (step) {

    if (![1, 2, 3].includes(Number(step))) return;

    recoveryState.currentStep = Number(step);

    document.querySelectorAll('.recovery-step').forEach(element => {
      element.classList.toggle(
        'active',
        Number(element.dataset.step) === recoveryState.currentStep
      );
    });

  };

  // شروع تایمر
  window.startTimer = function () {

    clearInterval(recoveryState.timer);

    recoveryState.remainingTime = 119;

    updateTimer();

    recoveryState.timer = window.setInterval(() => {

      recoveryState.remainingTime--;

      updateTimer();

      if (recoveryState.remainingTime <= 0) {
        clearInterval(recoveryState.timer);
        recoveryState.timer = null;

        showRecoveryToast(
          'زمان این مرحله به پایان رسید. درخواست کد جدید لازم است.'
        );
      }

    }, 1000);

  };

  // نمایش تایمر
  function updateTimer() {

    const timerElement = document.getElementById('timer');

    if (!timerElement) return;

    const minutes = Math.floor(
      recoveryState.remainingTime / 60
    );

    const seconds = recoveryState.remainingTime % 60;

    timerElement.textContent =
      `${minutes}:${String(seconds).padStart(2, '0')}`;

  }

  // مدیریت ورودی OTP
  function getOtpInputs() {
    return Array.from(
      document.querySelectorAll('.otp-input')
    );
  }

  function normalizeOtpInput(input) {

    input.value = window.ArkanSecurity
      ? window.ArkanSecurity.normalizeDigits(input.value)
      : input.value;

    input.value = input.value.replace(/\D/g, '').slice(0, 1);

  }

  getOtpInputs().forEach((input, index, inputs) => {

    input.addEventListener('input', () => {

      normalizeOtpInput(input);

      if (input.value && inputs[index + 1]) {
        inputs[index + 1].focus();
      }

    });

    input.addEventListener('keydown', event => {

      if (
        event.key === 'Backspace' &&
        !input.value &&
        inputs[index - 1]
      ) {
        inputs[index - 1].focus();
      }

    });

    input.addEventListener('paste', event => {

      event.preventDefault();

      const pastedText = event.clipboardData
        .getData('text');

      const digits = window.ArkanSecurity
        ? window.ArkanSecurity.normalizeDigits(pastedText)
        : pastedText;

      const values = digits.replace(/\D/g, '').slice(0, OTP_LENGTH);

      inputs.forEach((field, fieldIndex) => {
        field.value = values[fieldIndex] || '';
      });

      const nextEmpty = inputs.find(field => !field.value);

      (nextEmpty || inputs[inputs.length - 1]).focus();

    });

  });

  // دریافت مقدار OTP
  function getOtpValue() {

    return getOtpInputs()
      .map(input => input.value)
      .join('');

  }

  // مرحله اول
  window.handleStep1Submit = function (event) {

    event?.preventDefault();

    const form = document.getElementById('step1Form');

    if (form && !form.reportValidity()) return;

    showRecoveryToast(
      'برای ارسال کد بازیابی واقعی باید سرویس احراز هویت متصل شود.'
    );

  };

  // مرحله دوم
  window.handleStep2Submit = function (event) {

    event?.preventDefault();

    if (recoveryState.remainingTime <= 0) {
      showRecoveryToast('زمان کد به پایان رسیده است.');
      return;
    }

    const otp = getOtpValue();

    if (!window.ArkanSecurity?.isValidOtp(otp)) {
      showRecoveryToast('کد تأیید باید شامل ۵ رقم باشد.');
      return;
    }

    showRecoveryToast(
      'کد از نظر قالب بررسی شد؛ تأیید واقعی نیازمند سرور است.'
    );

  };

  // مرحله سوم
  window.handleStep3Submit = function (event) {

    event?.preventDefault();

    const password = document.getElementById('newPassword');
    const confirmation = document.getElementById('confirmPassword');

    if (!password || !confirmation) return;

    if (password.value.length < 8) {
      showRecoveryToast('رمز عبور باید حداقل ۸ کاراکتر باشد.');
      return;
    }

    if (password.value !== confirmation.value) {
      showRecoveryToast('رمز عبور و تکرار آن یکسان نیستند.');
      return;
    }

    showRecoveryToast(
      'رمز از نظر قالب معتبر است؛ تغییر واقعی رمز نیازمند API است.'
    );

  };

  // ارسال مجدد کد
  window.resendRecoveryCode = function () {

    if (recoveryState.remainingTime > 0) {
      showRecoveryToast('هنوز زمان ارسال مجدد فرا نرسیده است.');
      return;
    }

    showRecoveryToast(
      'ارسال کد واقعی نیازمند اتصال به سرویس پیامک یا ایمیل است.'
    );

  };

  // نمایش و مخفی‌کردن رمز
  window.togglePassVisibility = function (inputId) {

    const input = document.getElementById(inputId);

    if (!input) return;

    input.type = input.type === 'password'
      ? 'text'
      : 'password';

  };

  // سنجش قدرت رمز
  window.checkStrength = function (password) {

    const strengthBar = document.getElementById('strengthBar');

    if (!strengthBar) return;

    const result = window.ArkanSecurity
      ? window.ArkanSecurity.checkPasswordStrength(password)
      : { score: 0 };

    strengthBar.style.width = `${result.score}%`;

    strengthBar.style.background =
      result.score < 40 ? '#ef4444' :
      result.score < 70 ? '#f59e0b' :
      '#10b981';

  };

  // پاک‌سازی تایمر هنگام خروج از صفحه
  window.addEventListener('pagehide', () => {
    clearInterval(recoveryState.timer);
  });

});
