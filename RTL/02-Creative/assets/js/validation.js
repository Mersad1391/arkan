
'use strict';

(function (window) {

  const ArkanValidation = Object.freeze({

    // اعتبارسنجی یک فیلد
    validateField(input) {
      if (!(input instanceof HTMLInputElement ||
            input instanceof HTMLTextAreaElement ||
            input instanceof HTMLSelectElement)) {
        return false;
      }

      const value = input.value.trim();

      if (input.required && !value) {
        input.setCustomValidity('تکمیل این فیلد الزامی است.');
        return false;
      }

      if (input.type === 'email' && value) {
        if (!window.ArkanSecurity?.isValidEmail(value)) {
          input.setCustomValidity('آدرس ایمیل معتبر نیست.');
          return false;
        }
      }

      if (input.type === 'tel' && value) {
        if (!window.ArkanSecurity?.isValidPhone(value)) {
          input.setCustomValidity('شماره موبایل معتبر نیست.');
          return false;
        }
      }

      if (input.type === 'password' && value && value.length < 8) {
        input.setCustomValidity(
          'رمز عبور باید حداقل ۸ کاراکتر داشته باشد.'
        );
        return false;
      }

      input.setCustomValidity('');
      return true;
    },

    // اعتبارسنجی تمام فیلدهای فرم
    validateForm(form) {
      if (!(form instanceof HTMLFormElement)) {
        return false;
      }

      const fields = form.querySelectorAll(
        'input, textarea, select'
      );

      let valid = true;
      let firstInvalid = null;

      fields.forEach(field => {
        if (!this.validateField(field)) {
          valid = false;

          if (!firstInvalid) {
            firstInvalid = field;
          }
        }
      });

      if (firstInvalid) {
        firstInvalid.reportValidity();
      }

      return valid;
    },

    // بررسی برابر بودن رمزها
    validatePasswordConfirmation(password, confirmation) {
      if (String(password) !== String(confirmation)) {
        return false;
      }

      return true;
    },

    // پاک‌کردن خطای فیلد هنگام تایپ
    attachLiveValidation(form) {
      if (!(form instanceof HTMLFormElement)) return;

      form.addEventListener('input', event => {
        const field = event.target;

        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement ||
          field instanceof HTMLSelectElement
        ) {
          field.setCustomValidity('');
        }
      });
    }

  });

  Object.defineProperty(window, 'ArkanValidation', {
    value: ArkanValidation,
    writable: false,
    configurable: false
  });

})(window);
