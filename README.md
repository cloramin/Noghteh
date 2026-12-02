# نقطه · Noghteh

**سودوکو کلاسیک و کیلر، برای مرورگر گوشی و کامپیوتر**  
**Classic and Killer Sudoku for desktop and mobile browsers**

[فارسی](#fa) · [English](#en) · [ساختار پروژه](#files)

<p align="center">
  <img src="./docs/images/desktop-fa.png" width="72%" alt="سودوکوی نقطه در دسکتاپ با رابط فارسی و تم تیره">
  <img src="./docs/images/mobile-en.png" width="23%" alt="Noghteh on mobile in English and light mode">
</p>

<a id="fa"></a>

<div dir="rtl">

## فارسی

در نقطه می‌تونی سودوکوی کلاسیک، کیلر یا معمای روز رو با لمس یا کیبورد حل کنی. بازی تکی در مرورگر ذخیره می‌شه و می‌تونی تم، زبان و صدا رو تنظیم کنی. برای جدول‌های تازه، لینک چالش هفت‌کاراکتری می‌تونی بسازی.

### انتشار در GitHub Pages

1. محتویات بستهٔ Pages رو در ریشهٔ شاخهٔ <code>gh-pages</code> قرار بده.
2. در مخزن به <strong>Settings → Pages</strong> برو. <strong>Deploy from a branch</strong>، شاخهٔ <code>gh-pages</code> و مسیر <code>/(root)</code> رو انتخاب کن.
3. بعد از انتشار، لینک بازی توی همون صفحهٔ تنظیمات نمایش داده می‌شه.

نسخهٔ Pages برای بازی تک‌نفره است. اتاق، چت، عکس و ویس در نسخهٔ سرور در دسترس‌اند.

</div>

<a id="en"></a>

## English

Choose Classic, Killer, or the daily puzzle. Play with a keyboard or touch, use pencil notes and hints, and resume saved progress in your browser. The Pages edition creates seven-character challenge codes for newly generated puzzles.

### Publish to GitHub Pages

1. Put the contents of the Pages package in the root of the `gh-pages` branch.
2. Open **Settings → Pages**, choose **Deploy from a branch**, then select **gh-pages** and **/(root)**.
3. Open the public URL shown in the Pages settings when deployment finishes.

Pages hosts solo play. Use the separate Node edition for rooms, text chat, pictures, and voice messages.

<a id="files"></a>

## Project structure · ساختار پروژه

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | Game entry point · صفحهٔ اصلی بازی |
| [app.js](app.js) | Game interface and controls · رابط و کنترل‌ها |
| [engine.js](engine.js) | Puzzle generation and validation · ساخت و اعتبارسنجی جدول |
| [assets/emoji/](assets/emoji/) | Emoji images and picker data · تصویر و داده‌های ایموجی |
| [docs/images/](docs/images/) | Game screenshots · عکس‌های بازی |

### Credits · اعتبار آثار

The supplied PSD emoji pack credits SAEED7 at Farsgraphic. See the [Fluent Emoji license](FLUENT-EMOJI-LICENSE), [Unicode license](UNICODE-LICENSE), and [Vazirmatn license](Vazirmatn-LICENSE).
