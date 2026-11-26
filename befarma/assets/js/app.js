
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const themeBtn = document.getElementById('themeToggleBtn');
  const body = document.body;

  const THEME_KEY = 'befarma_theme';
  const DEFAULT_THEME = 'theme-dark';

  const ALLOWED_THEMES = [
    'theme-dark',
    'theme-light'
  ];

  // دریافت تم ذخیره‌شده
  function getSavedTheme() {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);

      return ALLOWED_THEMES.includes(savedTheme)
        ? savedTheme
        : DEFAULT_THEME;

    } catch (error) {
      console.warn('امکان دسترسی به تنظیمات تم وجود ندارد.');
      return DEFAULT_THEME;
    }
  }

  // به‌روزرسانی آیکون تم
  function updateThemeIcon(theme) {
    if (!themeBtn) return;

    const isDark = theme === 'theme-dark';

    const sun = themeBtn.querySelector('.icon-sun');
    const moon = themeBtn.querySelector('.icon-moon');

    if (sun) {
      sun.style.display = isDark ? 'inline' : 'none';
    }

    if (moon) {
      moon.style.display = isDark ? 'none' : 'inline';
    }
  }

  // اعمال تم
  function applyTheme(theme, save = false) {
    if (!ALLOWED_THEMES.includes(theme)) return;

    body.classList.remove(...ALLOWED_THEMES);
    body.classList.add(theme);

    updateThemeIcon(theme);

    if (save) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (error) {
        console.warn('ذخیره تنظیمات تم امکان‌پذیر نیست.');
      }
    }
  }

  // راه‌اندازی اولیه
  function initTheme() {
    applyTheme(getSavedTheme());
  }

  // پیام اطلاع‌رسانی
  function showToast(message) {
    const toast = document.getElementById('toast');

    if (!toast) return;

    toast.textContent = String(message);
    toast.classList.add('show');

    window.setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // تغییر تم
  themeBtn?.addEventListener('click', () => {

    const currentTheme = body.classList.contains('theme-dark')
      ? 'theme-dark'
      : 'theme-light';

    const nextTheme = currentTheme === 'theme-dark'
      ? 'theme-light'
      : 'theme-dark';

    applyTheme(nextTheme, true);

    showToast(
      `حالت ${nextTheme === 'theme-dark' ? 'تاریک' : 'روشن'} فعال شد.`
    );

  });

  initTheme();

});
