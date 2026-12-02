'use strict';

/**
 * ARKAN admin preview controls.
 * Settings are stored only in this browser; no server changes are made.
 */
(() => {
  const storageKey = 'arkan-admin-preview:' + location.pathname;

  function notify(title, description, isError = false) {
    const box = document.getElementById('adminToast');
    if (box) {
      const titleNode = document.getElementById('toastTitle');
      const descNode = document.getElementById('toastDesc');
      const iconNode = document.getElementById('toastIcon');
      if (titleNode) titleNode.textContent = title;
      if (descNode) descNode.textContent = description;
      if (iconNode) {
        iconNode.textContent = isError ? 'error' : 'check_circle';
        iconNode.style.color = isError ? '#ef4444' : '#10b981';
      }
      box.classList.add('show');
      clearTimeout(notify.timer);
      notify.timer = setTimeout(() => box.classList.remove('show'), 3500);
      return;
    }
    let node = document.getElementById('arkanAdminPreviewToast');
    if (!node) {
      node = document.createElement('div');
      node.id = 'arkanAdminPreviewToast';
      Object.assign(node.style, {
        position: 'fixed', zIndex: '99999', bottom: '20px', left: '50%',
        transform: 'translateX(-50%)', maxWidth: '92vw', padding: '12px 16px',
        borderRadius: '12px', background: '#172033', color: '#fff',
        font: '13px/1.8 sans-serif', boxShadow: '0 10px 30px #0004'
      });
      document.body.appendChild(node);
    }
    node.textContent = title + ' — ' + description;
  }

  function applyRange(id, variable, textId, suffix) {
    const input = document.getElementById(id);
    if (!input) return;
    const value = input.value;
    document.documentElement.style.setProperty(variable, value + suffix);
    const output = document.getElementById(textId);
    if (output) output.textContent = value + suffix;
  }

  function restore() {
    let state;
    try { state = JSON.parse(localStorage.getItem(storageKey) || 'null'); }
    catch (_) { state = null; }
    if (!state) return;
    if (state.blur != null) {
      const input = document.getElementById('blurRange');
      if (input) input.value = state.blur;
    }
    if (state.radius != null) {
      const input = document.getElementById('radiusRange');
      if (input) input.value = state.radius;
    }
    applyRange('blurRange', '--blur-val', 'blurValText', 'px');
    applyRange('radiusRange', '--radius', 'radiusValText', 'px');
    if (Array.isArray(state.protocols)) {
      document.querySelectorAll('.protocol-toggle').forEach((input, index) => {
        if (typeof state.protocols[index] === 'boolean') input.checked = state.protocols[index];
      });
    }
    if (state.color) {
      document.documentElement.style.setProperty('--primary-neon', state.color);
      document.querySelectorAll('.palette-circle').forEach(circle => {
        circle.classList.toggle('active', circle.dataset.color === state.color);
      });
    }
  }

  function save() {
    const state = {
      blur: document.getElementById('blurRange')?.value ?? '24',
      radius: document.getElementById('radiusRange')?.value ?? '16',
      protocols: [...document.querySelectorAll('.protocol-toggle')].map(input => input.checked),
      color: document.querySelector('.palette-circle.active')?.dataset.color || ''
    };
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      notify('تنظیمات پیش‌نمایش ذخیره شد', 'این تنظیمات فقط در همین مرورگر ذخیره شده‌اند و به سرور یا کاربران دیگر منتقل نمی‌شوند.');
    } catch (_) {
      notify('ذخیره انجام نشد', 'مرورگر اجازه ذخیره‌سازی محلی را نداد.', true);
    }
  }

  function exportCsv() {
    const table = document.querySelector('#sessions table, #sessions .table-container table, #sessions table');
    if (!table) {
      notify('گزارش در دسترس نیست', 'جدول نشست‌ها در این صفحه پیدا نشد.', true);
      return;
    }
    const rows = [...table.querySelectorAll('tr')].map(row =>
      [...row.querySelectorAll('th,td')].map(cell => '"' + cell.innerText.replace(/"/g, '""').trim() + '"').join(',')
    );
    const blob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'arkan-session-preview.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    notify('گزارش آزمایشی آماده شد', 'فایل CSV از داده‌های نمایشی همین جدول ساخته شد.');
  }

  function addFieldSafely() {
    const nameInput = document.getElementById('modalFieldName');
    const typeInput = document.getElementById('modalFieldType');
    const requiredInput = document.getElementById('modalFieldRequired');
    const container = document.getElementById('fieldsContainer');
    if (!nameInput || !container) return;
    const name = nameInput.value.trim() || 'فیلد جدید';
    const type = typeInput?.value || 'رشته متنی';
    const required = !!requiredInput?.checked;

    const row = document.createElement('div');
    row.className = 'method-row';
    row.style.background = 'rgba(255,255,255,0.015)';
    const left = document.createElement('div');
    Object.assign(left.style, { display: 'flex', alignItems: 'center', gap: '10px' });
    const title = document.createElement('div');
    const nameNode = document.createElement('div');
    nameNode.style.cssText = 'font-size:.84rem;font-weight:700';
    nameNode.textContent = name;
    const typeNode = document.createElement('div');
    typeNode.style.cssText = 'font-size:.72rem;color:var(--text-muted)';
    typeNode.textContent = 'نوع: ' + type;
    title.append(nameNode, typeNode);
    const icon = document.createElement('span');
    icon.className = 'material-symbols-outlined';
    icon.textContent = 'extension';
    icon.style.color = '#06b6d4';
    left.append(icon, title);

    const right = document.createElement('div');
    Object.assign(right.style, { display: 'flex', alignItems: 'center', gap: '14px' });
    const requiredLabel = document.createElement('label');
    requiredLabel.style.cssText = 'display:flex;align-items:center;gap:4px;font-size:.75rem';
    const requiredBox = document.createElement('input');
    requiredBox.type = 'checkbox';
    requiredBox.checked = required;
    requiredLabel.append(requiredBox, document.createTextNode(required ? 'اجباری' : 'اختیاری'));
    const toggleLabel = document.createElement('label');
    toggleLabel.className = 'toggle-switch';
    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.checked = true;
    toggle.className = 'field-toggle';
    const slider = document.createElement('span');
    slider.className = 'slider';
    toggleLabel.append(toggle, slider);
    right.append(requiredLabel, toggleLabel);
    row.append(left, right);
    container.appendChild(row);

    nameInput.value = '';
    document.getElementById('fieldModal')?.classList.remove('open');
    notify('فیلد نمایشی اضافه شد', 'فیلد فقط به پیش‌نمایش این صفحه اضافه شده است.');
  }

  document.addEventListener('DOMContentLoaded', () => {
    restore();
    const exportLabel = document.querySelector('#btnExportExcel span:last-child');
    if (exportLabel) {
      exportLabel.textContent = document.documentElement.lang === 'fa' ? 'خروجی CSV' : 'Export CSV';
    }
    document.getElementById('blurRange')?.addEventListener('input', () =>
      applyRange('blurRange', '--blur-val', 'blurValText', 'px'));
    document.getElementById('radiusRange')?.addEventListener('input', () =>
      applyRange('radiusRange', '--radius', 'radiusValText', 'px'));
  });

  document.addEventListener('input', event => {
    if (event.target.id !== 'userSearchInput') return;
    const query = event.target.value.trim().toLocaleLowerCase();
    document.querySelectorAll('#userTableBody tr').forEach(row => {
      row.hidden = !row.textContent.toLocaleLowerCase().includes(query);
    });
  });

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const buttonLabel = (button.textContent || '').trim().toLowerCase();

    if (button.id === 'btnOpenFieldModal') {
      event.preventDefault(); event.stopImmediatePropagation();
      const modal = document.getElementById('fieldModal');
      if (modal) {
        modal.classList.add('open');
        document.getElementById('modalFieldName')?.focus();
      }
      return;
    }
    if (button.id === 'btnCloseModal' || button.id === 'btnCancelModal') {
      event.preventDefault(); event.stopImmediatePropagation();
      document.getElementById('fieldModal')?.classList.remove('open');
      return;
    }
    if (/فیلتر|filter/.test(buttonLabel)) {
      event.preventDefault(); event.stopImmediatePropagation();
      document.getElementById('userSearchInput')?.focus();
      notify('جستجوی کاربران', 'برای فیلتر کردن ردیف‌های نمونه، نام، ایمیل یا IP را در کادر جستجو وارد کنید.');
      return;
    }
    if (/^(هفتگی|ماهانه|سالیانه|weekly|monthly|yearly)$/.test(buttonLabel)) {
      event.preventDefault(); event.stopImmediatePropagation();
      const controls = button.parentElement;
      controls?.querySelectorAll('button').forEach(item => {
        const active = item === button;
        item.setAttribute('aria-pressed', String(active));
        item.style.background = active ? 'rgba(139,92,246,0.2)' : '';
        item.style.borderColor = active ? '#159b83' : '';
      });
      notify('بازه نمودار انتخاب شد', 'نمودار و مقادیر آن داده‌های نمونه ثابت هستند؛ این انتخاب فقط حالت نمایشی کنترل را تغییر می‌دهد.');
      return;
    }
    if (button.parentElement?.textContent.includes('...') && /^(‹|›|<|>|[۰-۹0-9]+)$/.test(buttonLabel)) {
      event.preventDefault(); event.stopImmediatePropagation();
      notify('صفحه‌بندی نمایشی', 'این پنل فقط چهار ردیف نمونه دارد؛ شماره صفحه‌ها داده واقعی دیگری بارگذاری نمی‌کنند.');
      return;
    }
    if (/اعمال استایل|apply style/.test(buttonLabel)) {
      event.preventDefault(); event.stopImmediatePropagation();
      notify(
        document.documentElement.lang === 'fa' ? 'پیش‌نمایش استایل' : 'Style preview',
        document.documentElement.lang === 'fa'
          ? 'تغییرات ظاهری فقط در همین صفحه پیش‌نمایش هستند؛ هیچ فایلی به CDN یا سرور ارسال نمی‌شود.'
          : 'Style changes are preview-only on this page. Nothing is uploaded to a CDN or server.'
      );
      return;
    }
    if (button.id === 'btnSaveConfig') {
      event.preventDefault(); event.stopImmediatePropagation(); save();
    } else if (button.id === 'btnDiscard') {
      event.preventDefault(); event.stopImmediatePropagation();
      try { localStorage.removeItem(storageKey); } catch (_) {}
      location.reload();
    } else if (button.id === 'btnExportExcel') {
      event.preventDefault(); event.stopImmediatePropagation(); exportCsv();
    } else if (button.id === 'btnSubmitField') {
      event.preventDefault(); event.stopImmediatePropagation(); addFieldSafely();
    } else if (button.classList.contains('btn-block-user')) {
      event.preventDefault(); event.stopImmediatePropagation();
      const status = button.closest('tr')?.querySelector('.badge-status');
      if (status) {
        status.className = 'badge-status badge-blocked';
        status.textContent = document.documentElement.lang === 'fa' ? '● مسدود آزمایشی' : '● Demo blocked';
      }
      notify('وضعیت نمایشی تغییر کرد', 'این عملیات فقط ظاهر جدول را در پیش‌نمایش تغییر می‌دهد و هیچ نشست واقعی را مسدود نمی‌کند.');
    } else if (button.classList.contains('btn-unblock-user')) {
      event.preventDefault(); event.stopImmediatePropagation();
      const status = button.closest('tr')?.querySelector('.badge-status');
      if (status) {
        status.className = 'badge-status badge-active';
        status.textContent = document.documentElement.lang === 'fa' ? '● فعال آزمایشی' : '● Demo active';
      }
      button.textContent = document.documentElement.lang === 'fa' ? 'آزاد شد' : 'Unblocked';
      button.disabled = true;
      notify('وضعیت نمایشی تغییر کرد', 'این تغییر فقط در جدول نمایشی اعمال شده و دسترسی واقعی کاربر را تغییر نمی‌دهد.');
    } else if (button.classList.contains('action-icon-btn')) {
      const title = button.getAttribute('title') || '';
      if (/پایان نشست|end session/i.test(title)) {
        event.preventDefault(); event.stopImmediatePropagation();
        const status = button.closest('tr')?.querySelector('.badge-status');
        if (status) {
          status.className = 'badge-status badge-blocked';
          status.textContent = document.documentElement.lang === 'fa' ? '● پایان نشست آزمایشی' : '● Demo session ended';
        }
        notify('پایان نشست نمایشی', 'فقط وضعیت این ردیف در پیش‌نمایش تغییر کرد؛ نشست واقعی وجود ندارد.');
      } else if (/ویرایش دسترسی|edit access/i.test(title)) {
        event.preventDefault(); event.stopImmediatePropagation();
        notify('ویرایش دسترسی', 'این دکمه نمایشی است. اعمال نقش و مجوز واقعی به API و کنترل دسترسی سمت سرور نیاز دارد.');
      }
    }
  }, true);
})();


/* Load the English-only presentation layer on LTR demo pages. */
(() => {
  if (!document.documentElement || document.documentElement.dir !== "ltr") return;
  const activeScript = document.currentScript;
  const source = activeScript && activeScript.src
    ? new URL("arkan-ltr-localization.js", activeScript.src).href
    : "../../shared/js/arkan-ltr-localization.js";
  const localizationScript = document.createElement("script");
  localizationScript.src = source;
  document.head.appendChild(localizationScript);
})();
