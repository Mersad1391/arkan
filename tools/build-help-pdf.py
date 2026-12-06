#!/usr/bin/env python3
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_RIGHT, TA_CENTER
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
from xml.sax.saxutils import escape
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "Documentation", "Help.pdf")
FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/dejavu/DejaVuSans.ttf",
]
FONT = next((p for p in FONT_CANDIDATES if os.path.exists(p)), None)
if not FONT:
    raise FileNotFoundError("DejaVuSans.ttf was not found on the build runner.")
pdfmetrics.registerFont(TTFont("DejaVu", FONT))

SHAPES = {
"آ":(0xFE81,0xFE82,None,None),"ا":(0xFE8D,0xFE8E,None,None),
"ب":(0xFE8F,0xFE90,0xFE91,0xFE92),"پ":(0xFB56,0xFB57,0xFB58,0xFB59),
"ت":(0xFE95,0xFE96,0xFE97,0xFE98),"ث":(0xFE99,0xFE9A,0xFE9B,0xFE9C),
"ج":(0xFE9D,0xFE9E,0xFE9F,0xFEA0),"چ":(0xFB7A,0xFB7B,0xFB7C,0xFB7D),
"ح":(0xFEA1,0xFEA2,0xFEA3,0xFEA4),"خ":(0xFEA5,0xFEA6,0xFEA7,0xFEA8),
"د":(0xFEA9,0xFEAA,None,None),"ذ":(0xFEAB,0xFEAC,None,None),
"ر":(0xFEAD,0xFEAE,None,None),"ز":(0xFEAF,0xFEB0,None,None),
"ژ":(0xFB8A,0xFB8B,None,None),"س":(0xFEB1,0xFEB2,0xFEB3,0xFEB4),
"ش":(0xFEB5,0xFEB6,0xFEB7,0xFEB8),"ص":(0xFEB9,0xFEBA,0xFEBB,0xFEBC),
"ض":(0xFEBD,0xFEBE,0xFEBF,0xFEC0),"ط":(0xFEC1,0xFEC2,0xFEC3,0xFEC4),
"ظ":(0xFEC5,0xFEC6,0xFEC7,0xFEC8),"ع":(0xFEC9,0xFECA,0xFECB,0xFECC),
"غ":(0xFECD,0xFECE,0xFECF,0xFED0),"ف":(0xFED1,0xFED2,0xFED3,0xFED4),
"ق":(0xFED5,0xFED6,0xFED7,0xFED8),"ک":(0xFB8E,0xFB8F,0xFB90,0xFB91),
"گ":(0xFB92,0xFB93,0xFB94,0xFB95),"ل":(0xFEDD,0xFEDE,0xFEDF,0xFEE0),
"م":(0xFEE1,0xFEE2,0xFEE3,0xFEE4),"ن":(0xFEE5,0xFEE6,0xFEE7,0xFEE8),
"و":(0xFEED,0xFEEE,None,None),"ه":(0xFEE9,0xFEEA,0xFEEB,0xFEEC),
"ی":(0xFBFC,0xFBFD,0xFBFE,0xFBFF),"ء":(0xFE80,None,None,None),
"ئ":(0xFE89,0xFE8A,0xFE8B,0xFE8C),"ؤ":(0xFE85,0xFE86,None,None),
"ة":(0xFE93,0xFE94,None,None),"ى":(0xFEEF,0xFEF0,None,None),
}
RIGHT_JOIN_ONLY = set("اآدذرزوژؤءة")
PERSIAN_CHARS = set(SHAPES) | set("۰۱۲۳۴۵۶۷۸۹")

def shape_word(word):
    chars = list(word)
    shaped = []
    for i, ch in enumerate(chars):
        if ch not in SHAPES:
            shaped.append(ch)
            continue
        prev = chars[i-1] if i else ""
        nxt = chars[i+1] if i+1 < len(chars) else ""
        prev_join = prev in SHAPES and prev not in RIGHT_JOIN_ONLY
        next_join = ch not in RIGHT_JOIN_ONLY and nxt in SHAPES
        forms = SHAPES[ch]
        if prev_join and next_join and forms[3] is not None:
            code = forms[3]
        elif prev_join and forms[1] is not None:
            code = forms[1]
        elif next_join and forms[2] is not None:
            code = forms[2]
        else:
            code = forms[0]
        shaped.append(chr(code))
    return "".join(shaped)[::-1]

def visual_rtl(text):
    tokens = re.findall(r"\s+|[^\s]+", text)
    visual = []
    for token in tokens:
        if token.isspace():
            visual.append(token)
        elif any(ch in PERSIAN_CHARS for ch in token):
            visual.append(shape_word(token))
        else:
            visual.append(token)
    return "".join(reversed(visual))

PAGE_W, PAGE_H = A4
doc = SimpleDocTemplate(
    OUT, pagesize=A4, rightMargin=18*mm, leftMargin=18*mm,
    topMargin=17*mm, bottomMargin=22*mm, title="راهنمای نصب و استفاده از آرکان"
)
CONTENT_WIDTH = doc.width
styles = getSampleStyleSheet()
title_style = ParagraphStyle("TitleFa", parent=styles["Title"], fontName="DejaVu",
    fontSize=22, leading=34, alignment=TA_CENTER, textColor=colors.HexColor("#18243a"), spaceAfter=8)
subtitle_style = ParagraphStyle("SubFa", parent=styles["Normal"], fontName="DejaVu",
    fontSize=10, leading=19, alignment=TA_CENTER, textColor=colors.HexColor("#607086"), spaceAfter=12)
h1 = ParagraphStyle("H1Fa", parent=styles["Heading1"], fontName="DejaVu",
    fontSize=15, leading=25, alignment=TA_RIGHT, textColor=colors.HexColor("#17243b"), spaceBefore=7, spaceAfter=9)
h2 = ParagraphStyle("H2Fa", parent=styles["Heading2"], fontName="DejaVu",
    fontSize=10, leading=19, alignment=TA_RIGHT, textColor=colors.HexColor("#167f9d"), spaceBefore=6, spaceAfter=4)
body = ParagraphStyle("BodyFa", parent=styles["BodyText"], fontName="DejaVu",
    fontSize=8.5, leading=16, alignment=TA_RIGHT, textColor=colors.HexColor("#273447"), spaceAfter=6)
small = ParagraphStyle("SmallFa", parent=body, fontSize=8, leading=14, textColor=colors.HexColor("#536174"))
callout = ParagraphStyle("CalloutFa", parent=body, backColor=colors.HexColor("#eef5f7"),
    borderColor=colors.HexColor("#d5e6eb"), borderWidth=0.6, borderPadding=8, spaceBefore=5, spaceAfter=9)

def wrap_rtl(text, style):
    words = text.split()
    lines, current = [], []
    max_width = CONTENT_WIDTH - 12
    for word in words:
        candidate = " ".join(current + [word])
        measured = pdfmetrics.stringWidth(visual_rtl(candidate), style.fontName, style.fontSize)
        if current and measured > max_width:
            lines.append(" ".join(current))
            current = [word]
        else:
            current.append(word)
    if current:
        lines.append(" ".join(current))
    return lines or [""]

def P(text, style=body):
    lines = wrap_rtl(text, style)
    markup = "<br/>".join(escape(visual_rtl(line)) for line in lines)
    return Paragraph(markup, style)

story = []
story += [Spacer(1, 15*mm), P("راهنمای نصب و استفاده از آرکان", title_style),
          P("سامانه رابط کاربری ورود، ثبت‌نام و احراز هویت | نسخه محصول 1.0.0", subtitle_style),
          Spacer(1, 5*mm),
          P("آرکان یک بسته HTML، CSS و JavaScript برای ساخت تجربه‌های ورود و مدیریت هویت است. این بسته شامل ۳۰ دمو در دو نسخه راست‌چین و چپ‌چین است.", body),
          P("در هر دمو پنج صفحه آماده وجود دارد: ورود، ثبت‌نام، فراموشی رمز عبور، بازنشانی رمز عبور و تأیید کد یک‌بارمصرف.", body),
          P("نکته مهم: آرکان قالب وردپرس نیست و سامانه احراز هویت عملیاتی محسوب نمی‌شود. برای ورود واقعی، ارسال پیامک، پایگاه داده و مدیریت نشست باید بک‌اند امن جداگانه پیاده‌سازی شود.", callout),
          P("فهرست ۳۰ دمو", h1)]
demo_names = [
"۱. پزشکی و سلامت","۲. خلاقانه و هنری","۳. شرکتی و سازمانی","۴. فروشگاهی و تجارت الکترونیک",
"۵. موشن و کهکشانی","۶. آموزشی و دانشگاهی","۷. فین‌تک و خدمات مالی","۸. املاک و مستغلات",
"۹. نمایشگاه خودرو","۱۰. زیبایی و لوکس","۱۱. مینیمال","۱۲. سایبرپانک",
"۱۳. شبکه اجتماعی","۱۴. رترو","۱۵. گلس‌مورفیسم","۱۶. بروتالیست","۱۷. طبیعت",
"۱۸. آرت‌دکو","۱۹. گرادینت","۲۰. ذن","۲۱. گیمینگ","۲۲. ادیتوریال",
"۲۳. سفر","۲۴. نمونه‌کار","۲۵. اپلیکیشن","۲۶. نئومورفیسم","۲۷. معماری",
"۲۸. موسیقی","۲۹. غذا و رستوران","۳۰. ورزش"
]
for name in demo_names:
    story.append(P("• " + name, small))
story.append(PageBreak())

story += [P("۱. ساختار فایل‌های محصول", h1),
          P("پس از استخراج ZIP، پوشه‌های اصلی محصول را مشاهده می‌کنید. برای عملکرد صحیح، نام و جایگاه پوشه‌ها را تغییر ندهید.", body)]
for line in [
"RTL/: سی دموی راست‌چین برای فارسی و زبان‌های راست‌به‌چپ.",
"LTR/: سی دموی چپ‌چین برای انگلیسی و زبان‌های چپ‌به‌راست.",
"assets/: تصاویر، فایل‌های CSS، فونت‌ها و منابع برند.",
"shared/: اسکریپت‌های مشترک صفحات.",
"Demo-Showcase/: کاتالوگ و پیش‌نمایش همه دموها.",
"Documentation/: راهنمای خریدار و مستندات نصب.",
"Docs/: راهنمای فنی اتصال به بک‌اند."
]:
    story.append(P("• " + line, body))
story += [P("۲. اجرای محلی در ویندوز", h1)]
for line in [
"۱. ZIP محصول را استخراج کنید.",
"۲. پوشه اصلی آرکان را در Visual Studio Code باز کنید.",
"۳. افزونه Live Server را نصب یا فعال کنید.",
"۴. وارد پوشه RTL یا LTR و سپس پوشه دموی موردنظر شوید.",
"۵. فایل index.html را با گزینه Open with Live Server اجرا کنید.",
"۶. برای دیدن کاتالوگ، فایل Demo-Showcase/index.html را باز کنید."
]:
    story.append(P(line, body))
story += [P("۳. صفحات هر دمو", h1)]
for line in [
"index.html: صفحه ورود.",
"register.html: صفحه ثبت‌نام.",
"forgot-password.html: درخواست بازیابی رمز.",
"reset-password.html: فرم تعیین رمز جدید.",
"verify-otp.html: ورود و تأیید کد یک‌بارمصرف."
]:
    story.append(P("• " + line, body))
story += [P("برای مشاهده نسخه انگلیسی، همین مسیر را در پوشه LTR دنبال کنید. دموی خودرو برای سازگاری مسیر، نام پوشه قدیمی 09-SaaS را حفظ کرده است.", callout),
          PageBreak()]

story += [P("۴. انتشار روی هاست با cPanel", h1)]
for line in [
"۱. وارد کنترل‌پنل هاست شوید و File Manager را باز کنید.",
"۲. وارد public_html یا پوشه مقصد شوید.",
"۳. ZIP کامل محصول را بارگذاری و استخراج کنید.",
"۴. پوشه‌های RTL، LTR، assets، shared و Demo-Showcase را با همان ساختار نگه دارید.",
"۵. آدرس دموی موردنظر را در مرورگر باز کنید؛ برای نمونه: https://example.com/RTL/01-Medical/."
]:
    story.append(P(line, body))
story += [P("انتشار با FTP یا SFTP", h2)]
for line in [
"۱. با اطلاعات هاست به سرور متصل شوید.",
"۲. تمام پوشه‌ها و فایل‌های استخراج‌شده را به ریشه وب‌سایت منتقل کنید.",
"۳. تا پایان انتقال فایل‌ها صبر کنید و ساختار پوشه‌ها را تغییر ندهید.",
"۴. چند صفحه RTL و LTR را باز کنید و بارگذاری تصاویر، فونت‌ها و استایل‌ها را بررسی کنید."
]:
    story.append(P(line, body))
story += [P("۵. سفارشی‌سازی", h1)]
for line in [
"برای جایگزینی لوگو، فایل assets/brand/arkan-logo.svg را ویرایش یا جایگزین کنید.",
"تصاویر و تصویرسازی‌های دموها در assets/images/demos/ قرار دارند. مسیر و نام فایل‌های ارجاع‌شده را حفظ کنید.",
"برای تغییر رنگ‌ها و ظاهر، CSSهای مرتبط با دمو را ویرایش کنید. متن عنوان‌ها، برچسب‌ها و placeholderها در صفحات HTML همان دمو قرار دارند.",
"در صورت جایگزینی تصاویر، نسخه RTL و LTR و نمایش موبایل و دسکتاپ را بررسی کنید."
]:
    story.append(P("• " + line, body))
story += [P("۶. رفتار نمایشی فرم‌ها", h1),
          P("کد آزمایشی OTP در پیش‌نمایش ۱۲۳۴۵ است. ورود، ثبت‌نام، OTP، بازیابی رمز و ورود گوگل صرفاً رفتارهای نمایشی سمت مرورگر هستند؛ هیچ حساب واقعی ایجاد نمی‌شود و پیامک یا ایمیل ارسال نمی‌گردد.", callout),
          PageBreak()]

story += [P("۷. اتصال به بک‌اند واقعی", h1),
          P("برای استفاده عملیاتی، سرویس سمت سرور برای ورود، ثبت‌نام، درخواست و تأیید OTP، بازیابی رمز و OAuth پیاده‌سازی کنید. اعتبارسنجی سمت مرورگر کافی نیست.", body)]
for line in [
"رمزهای عبور را در سرور با Argon2id یا bcrypt هش کنید و هرگز متن خام رمز را ذخیره نکنید.",
"برای OTP انقضا، محدودیت تعداد تلاش، جلوگیری از استفاده مجدد و محدودیت نرخ درخواست در نظر بگیرید.",
"از HTTPS، کوکی نشست امن و HttpOnly و کنترل دسترسی سمت سرور استفاده کنید.",
"کلیدهای محرمانه API و OAuth را در کد JavaScript مرورگر قرار ندهید."
]:
    story.append(P("• " + line, body))
story += [P("راهنمای تکمیلی در Docs/Authentication-Integration.md قرار دارد.", body),
          P("۸. به‌روزرسانی محصول", h1),
          P("آرکان محصول HTML/CSS/JavaScript است و به‌روزرسان خودکار در پیشخوان وردپرس ندارد. پیش از نصب نسخه جدید از تغییرات خود پشتیبان بگیرید، فایل‌ها را مقایسه کنید و سپس نسخه جدید را با حفظ ساختار پوشه‌ها بارگذاری کنید.", body),
          P("۹. پشتیبانی", h1),
          P("برای دریافت پشتیبانی از سامانه تیکت رسمی فروشنده در ژاکت استفاده کنید. نسخه محصول، مسیر دموی مشکل‌دار، مرورگر و شرح دقیق مشکل را ارسال کنید. رمز عبور، کد OTP، کلید API یا اطلاعات ورود هاست را در تیکت قرار ندهید.", body),
          Spacer(1, 6*mm), P("آرکان | نسخه محصول 1.0.0", subtitle_style)]

def draw_page(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor("#dce5eb"))
    canvas.setLineWidth(0.5)
    canvas.line(18*mm, 15*mm, PAGE_W-18*mm, 15*mm)
    canvas.setFont("DejaVu", 7)
    canvas.setFillColor(colors.HexColor("#718096"))
    canvas.drawRightString(PAGE_W-18*mm, 10*mm, visual_rtl("راهنمای آرکان | نسخه 1.0.0"))
    canvas.drawString(18*mm, 10*mm, str(doc.page))
    canvas.restoreState()

doc.build(story, onFirstPage=draw_page, onLaterPages=draw_page)
print("Created Persian Help.pdf:", OUT, os.path.getsize(OUT))
