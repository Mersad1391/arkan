'use strict';

/**
 * VOROODKADEH Demo Authentication Flow
 * Front-end demonstration only. No credentials, OTPs or accounts are sent to a server.
 */
(() => {
  const DEMO_OTP = '12345';
  const OTP_LENGTH = 5;
  const isValidMobileNumber = value => /^(?:09\d{9}|[1-9]\d{7,14})$/.test(value);
  document.addEventListener('DOMContentLoaded', () => {
    ['regPhone', 'otpPhoneInput'].forEach(id => {
      const input = document.getElementById(id);
      if (!input) return;
      input.removeAttribute('pattern');
      input.maxLength = 16;
      input.placeholder = input.dataset.placeholder || (document.documentElement.lang === 'fa'
        ? '09123456789'
        : '+1 555 123 4567');
    });
  });
  let recoveryStep = 1;
  let recoveryEmail = '';
  let authPurpose = 'login';

  const normalizeDigits = value => String(value || '')
    .replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));

  function toast(message) {
    let node = document.getElementById('befarmaDemoToast') || document.getElementById('toast');
    if (!node) {
      node = document.createElement('div');
      node.id = 'befarmaDemoToast';
      node.setAttribute('role', 'status');
      node.setAttribute('aria-live', 'polite');
      Object.assign(node.style, {
        position: 'fixed', zIndex: '99999', bottom: '22px', left: '50%',
        transform: 'translateX(-50%)', maxWidth: 'min(92vw,520px)',
        padding: '13px 18px', borderRadius: '12px', background: '#172033',
        color: '#fff', boxShadow: '0 12px 35px #0004', font: '13px/1.8 inherit',
        textAlign: 'center'
      });
      document.body.appendChild(node);
    }
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => node.classList.remove('show'), 4200);
  }

  function digitsFromForm() {
    return [...document.querySelectorAll('.otp-digit-box')].map(input =>
      normalizeDigits(input.value).replace(/\D/g, '').slice(0, 1)
    ).join('');
  }

  function showRecoveryStepOne(form) {
    recoveryStep = 1;
    const isFa = document.documentElement.lang === 'fa';
    form.innerHTML = isFa
      ? '<div class="field"><label for="email">آدرس ایمیل</label><input id="email" name="email" type="email" autocomplete="email" required placeholder="name@example.com"></div><button type="submit">ادامه</button>'
      : '<div class="field"><label for="email">Email address</label><input id="email" name="email" type="email" autocomplete="email" required placeholder="name@example.com"></div><button type="submit">Continue</button>';
    form.querySelector('input')?.focus();
  }

  function showRecoveryPasswordStep(form) {
    recoveryStep = 3;
    const isFa = document.documentElement.lang === 'fa';
    form.innerHTML = isFa
      ? '<div class="field"><label for="newPassword">رمز عبور جدید</label><input id="newPassword" type="password" minlength="8" autocomplete="new-password" required></div><div class="field"><label for="confirmPassword">تکرار رمز عبور</label><input id="confirmPassword" type="password" minlength="8" autocomplete="new-password" required></div><button type="submit">ثبت رمز جدید</button><p class="note">این صفحه صرفاً پیش‌نمایش رابط است؛ اعتبارسنجی توکن و ذخیره رمز به بک‌اند نیاز دارد.</p>'
      : '<div class="field"><label for="newPassword">New password</label><input id="newPassword" type="password" minlength="8" autocomplete="new-password" required></div><div class="field"><label for="confirmPassword">Confirm password</label><input id="confirmPassword" type="password" minlength="8" autocomplete="new-password" required></div><button type="submit">Save new password</button><p class="note">This is a UI preview. Token validation and password updates require a backend.</p>';
    form.querySelector('#newPassword')?.focus();
  }

  function handleRecoverySubmit(event) {
    const form = event.target;
    if (form.id !== 'recover') return;
    event.preventDefault();
    event.stopImmediatePropagation();

    if (recoveryStep === 1) {
      const email = form.querySelector('input[type="email"]');
      if (!email || !email.reportValidity()) return;
      recoveryEmail = email.value.trim();
      recoveryStep = 2;
      const isFa = document.documentElement.lang === 'fa';
      form.innerHTML = isFa
        ? '<p class="desc">کد آزمایشی پنج‌رقمی را برای <strong></strong> وارد کنید.</p><div class="field"><label for="recoveryOtp">کد تأیید</label><input id="recoveryOtp" inputmode="numeric" autocomplete="one-time-code" maxlength="5" pattern="[0-9۰-۹٠-٩]{5}" required></div><p class="note">کد آزمایشی: <strong>۱۲۳۴۵</strong>. پیامک یا ایمیل واقعی ارسال نمی‌شود.</p><button type="submit">تأیید کد</button><button type="button" data-recovery-back>بازگشت</button>'
        : '<p class="desc">Enter the 5-digit demo code for <strong></strong>.</p><div class="field"><label for="recoveryOtp">Verification code</label><input id="recoveryOtp" inputmode="numeric" autocomplete="one-time-code" maxlength="5" pattern="[0-9۰-۹٠-٩]{5}" required></div><p class="note">Demo code: <strong>12345</strong>. No SMS or email is sent.</p><button type="submit">Verify code</button><button type="button" data-recovery-back>Back</button>';
      form.querySelector('strong').textContent = recoveryEmail;
      form.querySelector('#recoveryOtp')?.focus();
      return;
    }

    if (recoveryStep === 2) {
      const otp = form.querySelector('#recoveryOtp');
      const value = normalizeDigits(otp?.value).replace(/\D/g, '');
      if (value !== DEMO_OTP) {
        toast(document.documentElement.lang === 'fa' ? 'کد آزمایشی نادرست است؛ کد ۱۲۳۴۵ را وارد کنید.' : 'Invalid demo code. Use 12345 to continue.');
        return;
      }
      showRecoveryPasswordStep(form);
      return;
    }

    const password = form.querySelector('#newPassword');
    const confirmation = form.querySelector('#confirmPassword');
    if (!password?.reportValidity() || !confirmation?.reportValidity()) return;
    if (password.value !== confirmation.value) {
      confirmation.setCustomValidity(document.documentElement.lang === 'fa' ? 'رمزهای عبور یکسان نیستند.' : 'Passwords do not match.');
      confirmation.reportValidity();
      confirmation.setCustomValidity('');
      return;
    }
    const isFa = document.documentElement.lang === 'fa';
    form.innerHTML = isFa
      ? '<h2>بازیابی آزمایشی تکمیل شد</h2><p class="desc">مراحل بازیابی در حالت پیش‌نمایش انجام شد؛ رمز حساب واقعی تغییر نکرده است.</p><a class="back" href="index.html">بازگشت به ورود</a>'
      : '<h2>Demo flow completed</h2><p class="desc">The recovery screens were completed in preview mode. No real account password was changed.</p><a class="back" href="index.html">Return to login</a>';
  }

  document.addEventListener('submit', event => {
    const form = event.target;
    if (form.id === 'recover') {
      handleRecoverySubmit(event);
      return;
    }

    if (form.id === 'formLogin') {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!form.reportValidity()) return;
      toast(document.documentElement.lang === 'fa' ? 'اعتبارسنجی فرم ورود انجام شد؛ ورود واقعی به API احراز هویت نیاز دارد.' : 'Login UI validated. Connect an authentication API for real sign-in.');
      return;
    }

    if (form.id === 'formRegister') {
      event.preventDefault();
      event.stopImmediatePropagation();
      const regPhone = document.getElementById('regPhone');
      const regPassword = document.getElementById('regPassword');
      if (regPhone) regPhone.value = normalizeDigits(regPhone.value).replace(/\D/g, '');
      if (regPassword && regPassword.value.length < 8) {
        regPassword.setCustomValidity(document.documentElement.lang === 'fa'
          ? 'رمز عبور باید حداقل ۸ نویسه داشته باشد.'
          : 'Password must contain at least 8 characters.');
      } else if (regPassword) {
        regPassword.setCustomValidity('');
      }
      if (regPhone) {
        const validPhone = isValidMobileNumber(regPhone.value);
        regPhone.setCustomValidity(validPhone ? '' : (document.documentElement.lang === 'fa'
          ? 'شماره همراه باید با ۰۹ شروع شود و ۱۱ رقم داشته باشد.'
          : 'Enter a valid mobile number (8–15 digits, including country code).'));
      }
      if (!form.reportValidity()) return;
      authPurpose = 'register';
      const phone = regPhone?.value.trim() || '';
      const otpPhone = document.getElementById('otpPhoneInput');
      if (otpPhone && phone) otpPhone.value = phone;
      if (typeof window.switchAuthMode === 'function') window.switchAuthMode('otp');
      toast(document.documentElement.lang === 'fa' ? 'پیش‌نمایش ثبت‌نام: کد آزمایشی ۱۲۳۴۵ است؛ پیامکی ارسال نمی‌شود.' : 'Registration preview: use demo code 12345. No SMS is sent.');
      return;
    }

    if (form.id === 'otpStepPhone') {
      event.preventDefault();
      event.stopImmediatePropagation();
      const phoneInput = document.getElementById('otpPhoneInput');
      if (phoneInput) phoneInput.value = normalizeDigits(phoneInput.value).replace(/\D/g, '');
      if (phoneInput) phoneInput.setCustomValidity(isValidMobileNumber(phoneInput.value) ? '' : (document.documentElement.lang === 'fa'
        ? 'شماره همراه معتبر وارد کنید.'
        : 'Enter a valid mobile number (8–15 digits, including country code).'));
      if (!form.reportValidity()) return;
      const phone = phoneInput?.value.trim() || '';
      const shownPhone = document.getElementById('displayOtpPhone');
      if (shownPhone) shownPhone.textContent = phone;
      const first = document.getElementById('otpStepPhone');
      const second = document.getElementById('otpStepVerify');
      if (first) first.style.display = 'none';
      if (second) second.style.display = 'block';
      if (typeof window.startOtpTimer === 'function') window.startOtpTimer();
      toast(document.documentElement.lang === 'fa' ? 'کد آزمایشی ۱۲۳۴۵ است؛ پیامکی ارسال نمی‌شود.' : 'Demo code: 12345. No text message is sent.');
      document.querySelector('.otp-digit-box')?.focus();
      return;
    }

    if (form.id === 'otpStepVerify') {
      event.preventDefault();
      event.stopImmediatePropagation();
      const code = digitsFromForm();
      if (code.length !== OTP_LENGTH) {
        toast(document.documentElement.lang === 'fa' ? 'هر پنج رقم کد آزمایشی را وارد کنید.' : 'Enter all 5 digits of the demo code.');
        return;
      }
      if (code !== DEMO_OTP) {
        toast(document.documentElement.lang === 'fa' ? 'کد نادرست است؛ کد ۱۲۳۴۵ را وارد کنید.' : 'Incorrect demo code. Use 12345.');
        return;
      }
      if (authPurpose === 'register') {
        const isFa = document.documentElement.lang === 'fa';
        const card = document.querySelector('.glass-card');
        if (card) card.innerHTML = isFa
          ? '<div class="auth-result" role="status" style="text-align:center;padding:34px 16px"><h2>ثبت‌نام آزمایشی تکمیل شد</h2><p>کد تأیید پذیرفته شد. برای ایجاد حساب واقعی باید API ثبت‌نام و تأیید شماره متصل شود.</p><a class="back" href="index.html">بازگشت به صفحه ورود</a></div>'
          : '<div class="auth-result" role="status" style="text-align:center;padding:34px 16px"><h2>Demo registration completed</h2><p>The demo code was accepted. Connect registration and phone-verification APIs to create a real account.</p><a class="back" href="index.html">Return to login</a></div>';
        return;
      }
      toast(document.documentElement.lang === 'fa'
        ? 'تأیید آزمایشی انجام شد؛ برای تأیید واقعی به بک‌اند نیاز است.'
        : 'Demo verification completed. Real verification requires a backend.');
      if (typeof window.switchAuthMode === 'function') window.switchAuthMode('login');
    }
  }, true);

  document.addEventListener('click', event => {
    const target = event.target.closest('button, a');
    if (!target) return;

    if (target.closest('[data-recovery-back]')) {
      const form = document.getElementById('recover');
      if (form) showRecoveryStepOne(form);
      return;
    }

    if (target.id === 'tabLogin' || target.id === 'tabOtp') authPurpose = 'login';

    if (target.id === 'btnResendOtp') {
      event.preventDefault();
      event.stopImmediatePropagation();
      document.querySelectorAll('.otp-digit-box').forEach(input => { input.value = ''; });
      if (typeof window.startOtpTimer === 'function') window.startOtpTimer();
      toast(document.documentElement.lang === 'fa'
        ? 'کد آزمایشی ۱۲۳۴۵ است؛ در این پیش‌نمایش پیامکی ارسال نمی‌شود.'
        : 'Demo code: 12345. No SMS is sent in this preview.');
      return;
    }

    const label = (target.textContent || '').trim().toLowerCase();
    const inlineAction = target.getAttribute('onclick') || '';
    if (/google|sso/i.test(label + ' ' + inlineAction)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      toast(document.documentElement.lang === 'fa' ? 'ورود با گوگل نمایشی است؛ برای فعال‌سازی به اطلاعات OAuth و مسیر بازگشت بک‌اند نیاز دارید.' : 'Google sign-in is a visual preview. Configure OAuth credentials and a backend callback to enable it.');
    }
  }, true);

  document.addEventListener('input', event => {
    if (event.target.matches('.otp-digit-box, #recoveryOtp')) {
      event.target.value = normalizeDigits(event.target.value).replace(/\D/g, '').slice(0, event.target.id === 'recoveryOtp' ? OTP_LENGTH : 1);
      return;
    }
    if (event.target.matches('#regPhone, #otpPhoneInput, #regPassword')) {
      event.target.setCustomValidity('');
    }
  });

  document.addEventListener('paste', event => {
    if (!event.target.matches('.otp-digit-box')) return;
    const boxes = [...document.querySelectorAll('.otp-digit-box')];
    if (!boxes.length) return;
    event.preventDefault();
    const pasted = normalizeDigits(event.clipboardData.getData('text')).replace(/\D/g, '').slice(0, OTP_LENGTH);
    boxes.forEach((box, index) => { box.value = pasted[index] || ''; });
    (boxes.find(box => !box.value) || boxes[boxes.length - 1]).focus();
  });

  window.resendOtpCode = function () {
    document.querySelectorAll('.otp-digit-box').forEach(input => { input.value = ''; });
    if (typeof window.startOtpTimer === 'function') window.startOtpTimer();
    toast('New demo code: 12345. No SMS is sent.');
    document.querySelector('.otp-digit-box')?.focus();
  };

  const otpPanel = document.getElementById('otpStepVerify');
  if (otpPanel && !otpPanel.querySelector('[data-befarma-demo-code]')) {
    const hint = document.createElement('p');
    hint.setAttribute('data-befarma-demo-code', '');
    hint.textContent = document.documentElement.lang === 'fa'
      ? 'کد آزمایشی برای پیش‌نمایش: ۱۲۳۴۵ — پیامک واقعی ارسال نمی‌شود.'
      : 'Preview code: 12345 — no real SMS is sent.';
    Object.assign(hint.style, {
      margin: '12px 0', padding: '10px 12px', borderRadius: '10px',
      background: 'rgba(139, 92, 246, .09)', border: '1px solid rgba(139, 92, 246, .24)',
      color: 'var(--text-muted, #64748b)', fontSize: '12px', lineHeight: '1.8',
      textAlign: 'center'
    });
    const timer = otpPanel.querySelector('.otp-timer-bar');
    if (timer) timer.insertAdjacentElement('beforebegin', hint);
    else otpPanel.appendChild(hint);
  }

  function applyDemoRoute() {
    const route = window.location.hash.toLowerCase();
    if (route === '#register' && typeof window.switchAuthMode === 'function') {
      window.switchAuthMode('register');
    } else if (route === '#otp' && typeof window.switchAuthMode === 'function') {
      window.switchAuthMode('otp');
    } else if (route === '#reset') {
      const form = document.getElementById('recover');
      if (form) showRecoveryPasswordStep(form);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyDemoRoute, { once: true });
  } else {
    applyDemoRoute();
  }
  window.addEventListener('hashchange', applyDemoRoute);

  window.BefarmaDemoAuth = Object.freeze({
    isDemo: true,
    demoOtp: DEMO_OTP,
    resetRecovery: () => {
      const form = document.getElementById('recover');
      if (form) showRecoveryStepOne(form);
    }
  });
})();


/* Load the English-only presentation layer on LTR demo pages. */
(() => {
  if (!document.documentElement || document.documentElement.dir !== "ltr") return;
  const activeScript = document.currentScript;
  const source = activeScript && activeScript.src
    ? new URL("befarma-ltr-localization.js", activeScript.src).href
    : "../../shared/js/befarma-ltr-localization.js";
  const localizationScript = document.createElement("script");
  localizationScript.src = source;
  document.head.appendChild(localizationScript);
})();
