
'use strict';

/**
 * ARKAN Admin Panel
 * Front-end interaction layer
 */

document.addEventListener('DOMContentLoaded', () => {

  // نمایش پیام
  function showAdminToast(message) {
    const toast = document.getElementById('toast');

    if (!toast) return;

    toast.textContent = String(message);
    toast.classList.add('show');

    window.setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // ذخیره تنظیمات
  const saveChangesBtn = document.getElementById('saveChangesBtn');

  saveChangesBtn?.addEventListener('click', () => {
    showAdminToast(
      'این نسخه نمایشی است؛ برای ذخیره واقعی تنظیمات باید API متصل شود.'
    );
  });

  // مدیریت وضعیت کاربران
  const dataTable = document.querySelector('.data-table');

  dataTable?.addEventListener('click', (event) => {
    const button = event.target.closest('.btn-sm');

    if (!button || !dataTable.contains(button)) return;

    const row = button.closest('tr');

    if (!row) return;

    const userNameElement = row.querySelector('strong');

    if (!userNameElement) return;

    const userName = userNameElement.textContent.trim();

    if (!userName) return;

    if (button.disabled) return;

    const confirmed = window.confirm(
      `آیا از مسدودسازی دسترسی ${userName} اطمینان دارید؟`
    );

    if (!confirmed) return;

    // تغییر وضعیت صرفاً نمایشی
    row.style.opacity = '0.4';

    button.textContent = 'مسدود شد';
    button.disabled = true;

    showAdminToast(
      `وضعیت نمایشی کاربر ${userName} تغییر کرد.`
    );
  });

});
