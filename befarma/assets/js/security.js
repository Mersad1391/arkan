
'use strict';

(function (window) {

  const ArkanSecurity = Object.freeze({

    // تبدیل مقدار به متن امن
    safeText(value) {
      return String(value ?? '').trim();
    },

    // بررسی رشته خالی
    isEmpty(value) {
      return !String(value ?? '').trim();
    },

    // بررسی قدرت اولیه رمز عبور
    checkPasswordStrength(password) {
      const value = String(password ?? '');

      let score = 0;

      if (value.length >= 8) score += 30;
      if (value.length >= 12) score += 10;
      if (/[a-z]/.test(value)) score += 15;
      if (/[A-Z]/.test(value)) score += 15;
      if (/[0-9]/.test(value)) score += 15;
      if (/[^A-Za-z0-9]/.test(value)) score += 15;

      return {
        score: Math.min(score, 100),
        valid: value.length >= 8
      };
    },

    // اعتبارسنجی ایمیل
    isValidEmail(email) {
      const value = String(email ?? '').trim();

      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    },

    // اعتبارسنجی شماره موبایل ایران
    isValidPhone(phone) {
      const value = String(phone ?? '').replace(/[\s-]/g, '');

      return /^(?:(?:\+98|0098|98)9|09)\d{9}$/.test(value);
    },

    // اعتبارسنجی کد تأیید
    isValidOtp(code) {
      const value = String(code ?? '');

      return /^\d{5}$/.test(value);
    },

    // تبدیل ارقام فارسی و عربی به انگلیسی
    normalizeDigits(value) {
      return String(value ?? '')
        .replace(/[۰-۹]/g, digit =>
          String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))
        )
        .replace(/[٠-٩]/g, digit =>
          String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit))
        );
    },

    // مقایسه دو رمز
    passwordsMatch(password, confirmPassword) {
      return String(password) === String(confirmPassword);
    }

  });

  Object.defineProperty(window, 'ArkanSecurity', {
    value: ArkanSecurity,
    writable: false,
    configurable: false
  });

})(window);
