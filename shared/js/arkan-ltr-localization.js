(() => {
  "use strict";
  if (!document.documentElement || document.documentElement.dir !== "ltr") return;

  const pairs = [
    ["آرکـان (ARKAN)", "ARKAN"], ["لوگوی آرکان", "ARKAN logo"], ["کنسول مدیریت ادمین", "Admin Console"],
    ["نمایش/پنهان رمز", "Show or hide password"], ["فراموشی Password؟", "Forgot password?"],
    ["← بازگشت به ورود با Password", "Back to password sign-in"], ["← بازگشت به مرحله قبل", "Back to previous step"],
    ["کد تایید ۵ رقمی ورود امن برای Mobile phone number شما پیامک خواهد شد.", "A 5-digit sign-in code will be sent to your mobile phone."],
    ["ارسال شد به:", "Sent to:"], ["ویرایش شماره", "Change number"], ["کد تایید ۵ رقمی دریافتی را وارد نمایید", "Enter the 5-digit verification code"],
    ["زمان باقی‌مانده:", "Time remaining:"], ["ارسال مجدد کد", "Resend code"], ["تایید و ورود امن به سامانه", "Verify and sign in securely"],
    ["مثال: آرش علوی", "e.g. Alex Morgan"], ["Password امن", "Secure password"], ["حداقل ۸ نویسه ترکیبی", "At least 8 characters"],
    ["کد تایید جدید با موفقیت پیامک شد.", "A new demo code is ready. No SMS was sent."],
    ["لطفاً کد ۵ رقمی را کامل وارد نمایید.", "Please enter all 5 digits of the code."],
    ["کد یکبار مصرف تایید شد. خوش آمدید!", "The demo code was verified. Welcome!"],
    ["آدرس ایمیل", "Email address"], ["ادامه", "Continue"], ["رمز عبور جدید", "New password"],
    ["تکرار رمز عبور", "Confirm password"], ["ثبت رمز جدید", "Save new password"],
    ["این صفحه صرفاً پیش‌نمایش رابط است؛ اعتبارسنجی توکن و ذخیره رمز به بک‌اند نیاز دارد.", "This is a UI preview. Token validation and password updates require a backend."],
    ["کد آزمایشی پنج‌رقمی را برای", "Enter the 5-digit demo code for"], ["وارد کنید.", "to continue."],
    ["کد تأیید", "Verification code"], ["کد آزمایشی:", "Demo code:"], ["پیامک یا ایمیل واقعی ارسال نمی‌شود.", "No real SMS or email is sent."],
    ["تأیید کد", "Verify code"], ["بازگشت", "Back"], ["کد آزمایشی نادرست است؛ کد ۱۲۳۴۵ را وارد کنید.", "Invalid demo code. Enter 12345 to continue."],
    ["رمزهای عبور یکسان نیستند.", "Passwords do not match."], ["بازیابی آزمایشی تکمیل شد", "Demo recovery completed"],
    ["مراحل بازیابی در حالت پیش‌نمایش انجام شد؛ رمز حساب واقعی تغییر نکرده است.", "The recovery flow was completed in preview mode. No real account password was changed."],
    ["بازگشت به ورود", "Return to sign in"], ["اعتبارسنجی فرم ورود انجام شد؛ ورود واقعی به API احراز هویت نیاز دارد.", "The sign-in form was validated. Connect an authentication API for real sign-in."],
    ["رمز عبور باید حداقل ۸ نویسه داشته باشد.", "Password must contain at least 8 characters."],
    ["شماره همراه باید با ۰۹ شروع شود و ۱۱ رقم داشته باشد.", "Enter an 11-digit mobile number starting with 09."],
    ["پیش‌نمایش ثبت‌نام: کد آزمایشی ۱۲۳۴۵ است؛ پیامکی ارسال نمی‌شود.", "Registration preview: use demo code 12345. No SMS is sent."],
    ["شماره همراه معتبر وارد کنید.", "Enter a valid 11-digit mobile number."],
    ["کد آزمایشی ۱۲۳۴۵ است؛ پیامکی ارسال نمی‌شود.", "Demo code: 12345. No SMS is sent."],
    ["هر پنج رقم کد آزمایشی را وارد کنید.", "Enter all 5 digits of the demo code."],
    ["کد نادرست است؛ کد ۱۲۳۴۵ را وارد کنید.", "Incorrect code. Enter 12345."],
    ["ثبت‌نام آزمایشی تکمیل شد", "Demo registration completed"],
    ["کد تأیید پذیرفته شد. برای ایجاد حساب واقعی باید API ثبت‌نام و تأیید شماره متصل شود.", "The demo code was accepted. Connect registration and phone-verification APIs to create a real account."],
    ["بازگشت به صفحه ورود", "Return to sign in"], ["تأیید آزمایشی انجام شد؛ برای تأیید واقعی به بک‌اند نیاز است.", "Demo verification completed. A backend is required for real verification."],
    ["ورود با گوگل نمایشی است؛ برای فعال‌سازی به اطلاعات OAuth و مسیر بازگشت بک‌اند نیاز دارید.", "Google sign-in is a preview. Configure OAuth credentials and a backend callback to enable it."],
    ["کد آزمایشی برای پیش‌نمایش: ۱۲۳۴۵ — پیامک واقعی ارسال نمی‌شود.", "Demo code: 12345. No real SMS is sent."],

    ["۲۴ms", "24 ms"], ["۹۹.۹۸٪", "99.98%"], ["۱۲,۴۸۰", "12,480"], ["۳,۹۲۰", "3,920"], ["۸۴۵", "845"], ["۶۴", "64"],
    ["↑ ۱۴.۲٪ رشد ماه جاری: ۱,۲۲۰ کاربر", "↑ 14.2% this month: 1,220 users"],
    ["۹۹.۴٪ نرخ موفق • میانگین زمان توکن: ۰.۳ ثانیه", "99.4% success rate • Average token time: 0.3 sec"],
    ["● زنده • ترافیک وب‌سوکت: ۲.۱ MB/s", "● Live • WebSocket traffic: 2.1 MB/s"],
    ["🛡️ خودکار WAF • آخرین حمله: Brute-force ۴ دقیقه پیش", "🛡️ Automated WAF • Last brute-force attempt: 4 minutes ago"],
    ["رمز یکبار مصرف (SMS OTP)", "One-time password (SMS OTP)"], ["درگاه کاوه‌نگار / ملی‌پیامک", "Kavenegar / Melipayamak gateway"],
    ["گوگل (Google SSO)", "Google single sign-on (SSO)"], ["پروتکل امن OAuth 2.0 / OIDC", "Secure OAuth 2.0 / OIDC protocol"],
    ["بیومتریک WebAuthn / Passkey", "WebAuthn / Passkey biometrics"], ["احراز بدون گذرواژه سخت‌افزاری", "Passwordless hardware authentication"],
    ["الزام احراز دو مرحله‌ای (2FA):", "Require two-factor authentication (2FA):"],
    ["برای تمام حساب‌های دارای نقش ادمین و حساس‌تر الزامی است.", "Required for all administrator and other high-risk accounts."],
    ["توزیع ترافیک هفتگی احراز هویت", "Weekly authentication traffic"],
    ["هفتگی", "Weekly"], ["ماهانه", "Monthly"], ["سالیانه", "Yearly"],
    ["مقایسه درخواست‌های OTP، رمز عبور مستقیم و ورود اجتماعی", "Comparison of OTP, password, and social sign-in requests"],
    ["شنبه", "Sat"], ["یکشنبه", "Sun"], ["دوشنبه", "Mon"], ["سه‌شنبه", "Tue"], ["چهارشنبه", "Wed"], ["پنج‌شنبه", "Thu"], ["جمعه (امروز)", "Fri (Today)"],
    ["ورود با نام‌کاربری و رمز عبور (۵۸٪)", "Username and password (58%)"],
    ["کد یکبار مصرف پیامکی (۳۲٪) OTP", "SMS one-time code (32%)"], ["ورود سریع Google SSO (۱۰٪)", "Google SSO (10%)"],
    ["شخصی‌سازی ظاهر و افکت شیشه", "Appearance and glass-effect settings"],
    ["پیش‌View زنده موتور رندرینگ گلس پورتال احراز", "Live preview of the authentication portal renderer"],
    ["شدت تاری پس‌زمینه (Backdrop Blur)", "Background blur"],
    ["حداقل (4px)", "Low (4px)"], ["متوسط استاندارد (24px)", "Standard (24px)"], ["فوق شیشه‌ای (48px)", "Maximum (48px)"],
    ["شعاع گوشه‌ها (Border Radius)", "Corner radius"], ["تخت (0px)", "Square (0px)"], ["مدور مدرن (16px)", "Modern (16px)"], ["کپسولی (32px)", "Pill (32px)"],
    ["تم رنگی Active سامانه:", "Active system color theme:"], ["پیش‌View زنده المان‌ها", "Live component preview"],
    ["رندر بی‌درنگ استایل در کلاینت Users بفرما", "Styles are rendered instantly in the user interface."], ["اعمال استایل", "Apply styles"],
    ["پیکربندی فیلدهای فرم ثبت‌نام", "Registration form fields"], ["افزودن فیلد دلخواه", "Add custom field"],
    ["Active‌سازی، تعیین اجباری/اختیاری بودن و ترتیب ورودی‌ها در پورتال ورودی بفرما", "Enable fields, set required status, and arrange the registration form."],
    ["نام و نام‌خانوادگی", "Full name"], ["نوع: رشته متنی استاندارد", "Type: Standard text"], ["اجباری", "Required"], ["اختیاری", "Optional"],
    ["شماره تلفن همراه", "Mobile phone"], ["الگوی اعتبارسنجی ۰۹xxxxxxxxx", "Validation pattern: 09xxxxxxxxx"],
    ["آدرس پست الکترونیکی", "Email address"], ["اعتبارسنجی خودکار RFC 5322", "Automatic RFC 5322 validation"],
    ["کلمه عبور امن", "Secure password"], ["حداقل ۸ کاراکتر به همراه نماد", "At least 8 characters, including a symbol"],
    ["تاریخ تولد شمسی", "Date of birth"], ["استعلام از درگاه شاهکار", "Shahkar verification gateway"], ["غیرActive", "Disabled"],
    ["فیلدهای سفارشی فرم عمومی با اتصال به وب‌هوک پشتیبانی می‌شوند.", "Custom public-form fields can be connected through a webhook."],
    ["تنظیم اعتبارسنجی پیشرفته", "Advanced validation settings"],
    ["Users اخیر و نشست‌های ورودی", "Recent users and active sessions"],
    ["پایش Status احراز هویت، دستگاه‌ها و اقدامات سریع Manageی", "Monitor authentication status, devices, and quick management actions."],
    ["فیلتر", "Filter"], ["Sign outی اکسل", "Export CSV"], ["کاربر / هویت", "User / Identity"],
    ["شماره تماس / ایمیل", "Phone / Email"], ["روش ورود", "Sign-in method"], ["زمان آخرین Activeیت", "Last active"],
    ["آدرس IP و موقعیت", "IP address and location"], ["عملیات دسترسی", "Access actions"],
    ["سم", "SM"], ["سهراب مرادی", "Sohrab Moradi"], ["مدیر مالی", "Finance Manager"],
    ["OTP پیامکی", "SMS OTP"], ["هم‌اکنون (برخط)", "Just now (Online)"], ["(تهران، ایران)", "(Tehran, Iran)"],
    ["ن‌آ", "NA"], ["نگین آریافر", "Negin Aryafar"], ["کاربر عادی", "Standard User"],
    ["۱۲ دقیقه پیش", "12 minutes ago"], ["(اصفهان، ایران)", "(Isfahan, Iran)"],
    ["۱۰ تلاش ناموفق پیاپی", "10 consecutive failed attempts"], ["شماره ثبت‌نشده", "Unregistered number"],
    ["حمله Brute-Force", "Brute-force attempt"], ["۳۴ دقیقه پیش", "34 minutes ago"], ["(فرانکفورت Proxy)", "(Frankfurt proxy)"],
    ["● Blocked خودکار", "● Automatically blocked"], ["رفع Blockedیت دستی", "Unblock manually"],
    ["ک‌ح", "KH"], ["کامبیز حسینی", "Kambiz Hosseini"], ["توسعه‌دهنده ارشد", "Senior Developer"],
    ["۲ ساعت پیش", "2 hours ago"], ["(شیراز، ایران)", "(Shiraz, Iran)"],
    ["Blockedسازی", "Block user"], ["پایان نشست", "End session"], ["Edit دسترسی", "Edit access"],
    ["مثال: کد پستی، شناسه مالیاتی یا کدملی", "e.g. postal code, tax ID, or national ID"],
    ["رشته متنی استاندارد", "Standard text"], ["متنی (Text)", "Text"], ["عددی با اعتبارسنجی", "Validated number"],
    ["عددی (Number)", "Number"], ["تاریخ تقویمی شمسی", "Calendar date"], ["تاریخ تقویمی", "Calendar date"],
    ["منوی چندگزینه‌ای", "Multiple-choice menu"], ["منوی انتخابی (Dropdown)", "Dropdown menu"],
    ["کهکشانی بنفش", "Cosmic purple"], ["آبی نئون", "Neon blue"], ["رز سایبر", "Cyber rose"],
    ["Searchی کاربر، ایمیل، IP...", "Search users, email, IP..."],
    ["تم رنگی تغییر یافت", "Color theme updated"], [" به‌عنوان پوسته اصلی Active گردید.", " is now the active color theme."],
    ["پیکربندی با موفقیت Save شد", "Configuration saved"], ["تنظیمات Reset شد", "Settings reset"],
    ["پیکربندی پنل Manage آرکان به مقادیر پیش‌فرض پایدار بازگردانده شد.", "ARKAN demo settings have been restored to their defaults."],
    ["● Blocked دستی", "● Manually blocked"], ["نشست Blocked شد", "Session blocked"],
    ["دسترسی کاربر مورد نظر به پورتال سازمانی بلافاصله قطع گردید.", "The selected user's demo access has been blocked."],
    ["● Active شد", "● Active"], ["آزاد شد", "Unblocked"], ["رفع Blockedیت انجام شد", "User unblocked"],
    ["دسترسی مجدد به کاربر با موفقیت اعطا شد.", "Demo access has been restored for this user."],
    ["Sign outی اکسل صادر شد", "CSV export prepared"],
    ["فایل گزارش کامل نشست‌های امنیتی Users آرکان با موفقیت دانلود شد.", "The demo security-session CSV has been prepared for download."],
    ["فیلد جدید", "New field"], ["رشته متنی", "Text"], ["نوع:", "Type:"], ["فیلد اضافه شد", "Field added"],
    ["فیلد «", "Field “"], ["» با موفقیت در فرم ثبت‌نام پورتال ادغام گردید.", "” was added to the demo registration form."],
    ["تنظیمات پیش‌نمایش ذخیره شد", "Preview settings saved"],
    ["این تنظیمات فقط در همین مرورگر ذخیره شده‌اند و به سرور یا کاربران دیگر منتقل نمی‌شوند.", "These settings are saved only in this browser. They are not sent to a server or shared with other users."],
    ["ذخیره انجام نشد", "Could not save"], ["مرورگر اجازه ذخیره‌سازی محلی را نداد.", "The browser did not allow local storage."],
    ["گزارش در دسترس نیست", "Report unavailable"], ["جدول نشست‌ها در این صفحه پیدا نشد.", "The sessions table was not found on this page."],
    ["گزارش آزمایشی آماده شد", "Demo report prepared"], ["فایل CSV از داده‌های نمایشی همین جدول ساخته شد.", "A CSV file was created from the sample rows in this table."],
    ["فیلد نمایشی اضافه شد", "Demo field added"], ["فیلد فقط به پیش‌نمایش این صفحه اضافه شده است.", "The field was added to this page's preview only."],
    ["خروجی CSV", "CSV export"], ["جستجوی کاربران", "Search users"],
    ["برای فیلتر کردن ردیف‌های نمونه، نام، ایمیل یا IP را در کادر جستجو وارد کنید.", "Enter a name, email, or IP address to filter the sample rows."],
    ["بازه نمودار انتخاب شد", "Chart range selected"],
    ["نمودار و مقادیر آن داده‌های نمونه ثابت هستند؛ این انتخاب فقط حالت نمایشی کنترل را تغییر می‌دهد.", "The chart uses fixed sample data. This selection only changes the control's preview state."],
    ["صفحه‌بندی نمایشی", "Demo pagination"],
    ["این پنل فقط چهار ردیف نمونه دارد؛ شماره صفحه‌ها داده واقعی دیگری بارگذاری نمی‌کنند.", "This panel contains four sample rows. Page numbers do not load additional data."],
    ["پیش‌نمایش استایل", "Style preview"],
    ["تغییرات ظاهری فقط در همین صفحه پیش‌نمایش هستند؛ هیچ فایلی به CDN یا سرور ارسال نمی‌شود.", "Appearance changes apply only to this page preview. No files are sent to a CDN or server."],
    ["● مسدود آزمایشی", "● Blocked (Demo)"], ["وضعیت نمایشی تغییر کرد", "Demo status updated"],
    ["این عملیات فقط ظاهر جدول را در پیش‌نمایش تغییر می‌دهد و هیچ نشست واقعی را مسدود نمی‌کند.", "This operation changes only the preview table. It does not block a real session."],
    ["● فعال آزمایشی", "● Active (Demo)"], ["این تغییر فقط در جدول نمایشی اعمال شده و دسترسی واقعی کاربر را تغییر نمی‌دهد.", "This change affects only the demo table and does not change a real user's access."],
    ["● پایان نشست آزمایشی", "● Session ended (Demo)"], ["پایان نشست نمایشی", "Demo session ended"],
    ["فقط وضعیت این ردیف در پیش‌نمایش تغییر کرد؛ نشست واقعی وجود ندارد.", "Only this preview row was updated. No real session exists."],
    ["ویرایش دسترسی", "Edit access"],
    ["این دکمه نمایشی است. اعمال نقش و مجوز واقعی به API و کنترل دسترسی سمت سرور نیاز دارد.", "This is a preview control. Real roles and permissions require an API and server-side access control."]
  ];

  const dictionary = new Map(pairs);
  const replacements = pairs.slice().sort((a, b) => b[0].length - a[0].length);

  function latinDigits(value) {
    return String(value)
      .replace(/[۰-۹]/g, digit => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
      .replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  }

  function translate(value) {
    if (!value || !/[\u0600-\u06FF]/.test(value)) return latinDigits(value);
    const leading = (value.match(/^\s*/) || [""])[0];
    const trailing = (value.match(/\s*$/) || [""])[0];
    const core = value.trim();
    if (dictionary.has(core)) return leading + latinDigits(dictionary.get(core)) + trailing;
    let result = core;
    for (const [source, target] of replacements) {
      if (source && result.includes(source)) result = result.split(source).join(target);
    }
    return leading + latinDigits(result) + trailing;
  }

  function translateNode(node) {
    if (node.nodeType !== Node.TEXT_NODE || !node.nodeValue || !/[\u0600-\u06FF]/.test(node.nodeValue)) return;
    const value = translate(node.nodeValue);
    if (value !== node.nodeValue) node.nodeValue = value;
  }

  function translateElement(root) {
    if (!root || root.nodeType !== Node.ELEMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateNode(node);
    const elements = [root, ...root.querySelectorAll("*")];
    for (const icon of root.querySelectorAll(".btn-submit .material-symbols-outlined")) {
      if (icon.textContent.trim() === "arrow_back") icon.textContent = "arrow_forward";
    }
    for (const element of elements) {
      for (const attribute of ["placeholder", "title", "alt", "aria-label"]) {
        if (element.hasAttribute && element.hasAttribute(attribute)) {
          const oldValue = element.getAttribute(attribute);
          const nextValue = translate(oldValue);
          if (nextValue !== oldValue) element.setAttribute(attribute, nextValue);
        }
      }
    }
  }

  function installStyles() {
    if (document.getElementById("arkan-ltr-polish")) return;
    const font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap";
    document.head.appendChild(font);
    const style = document.createElement("style");
    style.id = "arkan-ltr-polish";
    style.textContent = [
      "html[dir='ltr'],html[dir='ltr'] body{direction:ltr!important;text-align:left!important}",
      "html[dir='ltr'] body,html[dir='ltr'] body button,html[dir='ltr'] body input,html[dir='ltr'] body select,html[dir='ltr'] body textarea,html[dir='ltr'] body label,html[dir='ltr'] body p,html[dir='ltr'] body h1,html[dir='ltr'] body h2,html[dir='ltr'] body h3,html[dir='ltr'] body h4,html[dir='ltr'] body span:not(.material-symbols-outlined),html[dir='ltr'] body a{font-family:Inter,Arial,sans-serif!important}",
      "html[dir='ltr'] .material-symbols-outlined{font-family:'Material Symbols Outlined'!important;direction:ltr!important}",
      "html[dir='ltr'] .top-header,html[dir='ltr'] .header-links,html[dir='ltr'] .form-options,html[dir='ltr'] .quick-auth-grid,html[dir='ltr'] .feature-pill,html[dir='ltr'] .brand-title{direction:ltr!important}",
      "html[dir='ltr'] .glass-card,html[dir='ltr'] .brand-hero-panel,html[dir='ltr'] .hero-copy,html[dir='ltr'] .form-group,html[dir='ltr'] .form-group label,html[dir='ltr'] .checkbox-label{text-align:left!important}",
      "html[dir='ltr'] .input-icon-right{left:14px!important;right:auto!important}",
      "html[dir='ltr'] .input-wrapper input{padding-left:46px!important;padding-right:48px!important;text-align:left!important;direction:ltr!important}",
      "html[dir='ltr'] .password-toggle-btn{right:10px!important;left:auto!important}",
      "html[dir='ltr'] .otp-digits-wrap,html[dir='ltr'] .otp-digit-box{direction:ltr!important}",
      "html[dir='ltr'] .feature-pill-text,html[dir='ltr'] .feature-pill-text h4,html[dir='ltr'] .feature-pill-text p{text-align:left!important}",
      "html[dir='ltr'] .admin-sidebar{left:0!important;right:auto!important;border-left:0!important;border-right:1px solid var(--card-border)!important}",
      "html[dir='ltr'] .admin-main{text-align:left!important;direction:ltr!important}",
      "html[dir='ltr'] .nav-item.active{border-right:0!important;border-left:3px solid var(--primary-neon)!important}",
      "html[dir='ltr'] table,html[dir='ltr'] th,html[dir='ltr'] td{text-align:left!important;direction:ltr!important}",
      "html[dir='ltr'] .search-icon{left:auto!important;right:12px!important}",
      "html[dir='ltr'] .search-input-box input{padding:10px 38px 10px 14px!important;text-align:left!important;direction:ltr!important}",
      "html[dir='ltr'] .toast-box{left:auto!important;right:24px!important}",
      "html[dir='ltr'] input[type='tel'],html[dir='ltr'] input[type='email'],html[dir='ltr'] input[type='password']{direction:ltr!important;text-align:left!important}",
      "@media(max-width:720px){html[dir='ltr'] .admin-main{max-width:100%!important;padding:20px 16px!important}html[dir='ltr'] .stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}html[dir='ltr'] .dashboard-two-cols{grid-template-columns:1fr!important}html[dir='ltr'] .table-container{overflow-x:auto!important}html[dir='ltr'] .admin-sidebar{width:240px!important}}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function installMessageAdapters() {
    const nativeAlert = window.alert;
    window.alert = function (message) { return nativeAlert.call(window, translate(String(message))); };
    const nativeSetCustomValidity = HTMLInputElement.prototype.setCustomValidity;
    HTMLInputElement.prototype.setCustomValidity = function (message) {
      return nativeSetCustomValidity.call(this, translate(String(message || "")));
    };
    const nativeTextAreaValidity = HTMLTextAreaElement.prototype.setCustomValidity;
    HTMLTextAreaElement.prototype.setCustomValidity = function (message) {
      return nativeTextAreaValidity.call(this, translate(String(message || "")));
    };
  }

  function start() {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    if (document.body) document.body.dir = "ltr";
    installStyles();
    translateElement(document.body || document.documentElement);
    installMessageAdapters();
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "characterData") translateNode(record.target);
        for (const node of record.addedNodes || []) {
          if (node.nodeType === Node.TEXT_NODE) translateNode(node);
          else if (node.nodeType === Node.ELEMENT_NODE) translateElement(node);
        }
        if (record.type === "attributes" && record.target.nodeType === Node.ELEMENT_NODE) {
          const attribute = record.attributeName;
          if (["placeholder", "title", "alt", "aria-label"].includes(attribute)) {
            const oldValue = record.target.getAttribute(attribute);
            const nextValue = translate(oldValue);
            if (nextValue !== oldValue) record.target.setAttribute(attribute, nextValue);
          }
        }
      }
    });
    observer.observe(document.documentElement, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ["placeholder", "title", "alt", "aria-label"]
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();