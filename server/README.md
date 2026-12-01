# نقطه · Noghteh

**سودوکو برای یک نفر یا دو دوست روی یک جدول**  
**Classic and Killer Sudoku for one player, with live Classic co-op for two**

[فارسی](#fa) · [English](#en) · [GitHub Pages test](test/)

## پیش‌نمایش · Preview

<p align="center">
  <img src="./docs/images/desktop-fa.png" width="72%" alt="نقطه در دسکتاپ، رابط فارسی و تم تیره / Persian desktop game in dark mode">
  <img src="./docs/images/mobile-en.png" width="23%" alt="نقطه در موبایل، رابط انگلیسی و تم روشن / English mobile game in light mode">
</p>

<a id="fa"></a>

<div dir="rtl">

## فارسی

نقطه یک بازی سودوکو برای مرورگر گوشی و کامپیوتر است. در حالت تک‌نفره می‌توانی کلاسیک، کیلر یا معمای روزانه را حل کنی. در نسخهٔ کامل هم می‌توانی اتاق بسازی و جدول کلاسیک را همراه یک دوست حل کنی.

</div>

| | |
| --- | --- |
| **بازی و ابزار حل** | انتخاب سختی، راهنمای مرحله‌ای، یادداشت، برگشت حرکت، ریست با تأیید و ذخیرهٔ پیشرفت تکی |
| **ظاهر و کنترل‌ها** | فارسی و انگلیسی، تم روشن و تیره، صدا با امکان قطع و ورود اعداد با لمس یا کیبورد |
| **اتاق دونفره** | لینک دعوت، حرکت‌های زندهٔ جدول و چت با ریپلای، ری‌اکشن، عکس و پیام صوتی |
| **چالش و رتبه‌بندی** | اشتراک‌گذاری جدول برای رکوردشکنی و رتبه‌بندی بر اساس سطح، تعداد راهنما و زمان |

<div dir="rtl">

### اجرا و انتشار

برای نسخهٔ کامل، در پوشهٔ پروژه با Node.js 20 یا بالاتر دستور زیر را اجرا کن و بازی را روی پورت ۴۱۷۳ باز کن. برای بازی دونفره از دو شبکه، هر دو بازیکن باید به همان سرور از طریق یک نشانی مشترک HTTPS دسترسی داشته باشند. اگر پراکسی داری، جریان رویدادهای زندهٔ SSE را در پراکسی بافر نکن.

</div>

```sh
npm start
```

[باز کردن نسخهٔ محلی](http://localhost:4173/)

<div dir="rtl">

برای تست روی کامپیوتر، فایل <code>test/index.html</code> را مستقیم در مرورگر باز کن. پوشهٔ <code>test/</code> برای GitHub Pages هم آماده است. فایل‌های این پوشه را در ریشهٔ شاخهٔ <code>gh-pages</code> کپی کن. در تنظیمات مخزن، از مسیر <strong>Settings → Pages</strong> گزینهٔ <strong>Deploy from a branch</strong>، شاخهٔ <code>gh-pages</code> و پوشهٔ <code>/(root)</code> را انتخاب کن. بازی تکی، رکوردهای محلی و لینک‌های چالش کامل روی Pages کار می‌کنند. برای بازی دونفرهٔ مستقیم، نسخهٔ منتشرشده را باز کن، اتاق بساز و لینک را بفرست. هم‌بازی لینک را باز می‌کند و کد پاسخ را برایت می‌فرستد. کد را در همان صفحهٔ اتاق وارد کن. حرکت‌ها و چت متنی از طریق WebRTC ردوبدل می‌شوند. هر دو صفحه باید باز بمانند و هر دو شبکه باید اجازهٔ اتصال مستقیم بدهند. پیوست‌ها و کدهای پنج‌کاراکتری در نسخهٔ Node در دسترس‌اند.

پیشرفت تکی، تنظیمات و رکوردهای تکی در مرورگر ذخیره می‌شوند. اتاق‌ها و رکوردهای دونفره موقت‌اند و با راه‌اندازی دوبارهٔ سرور پاک می‌شوند.

</div>

<a id="en"></a>

## English

Noghteh is a responsive Sudoku game for desktop and mobile browsers. Pick Classic or Killer, play a daily puzzle, or invite a friend to solve a Classic grid together.

| Feature | What you can do |
| --- | --- |
| **Solve your way** | Choose a difficulty, enter digits by touch or keyboard, take pencil notes, get step-by-step hints, and resume a saved solo game. |
| **Make it yours** | Switch between English and Persian, choose light or dark mode, and mute game sounds. |
| **Play together** | Share an invite link, see each other's moves live, and use replies, reactions, photos, and voice messages in room chat. |
| **Challenge a friend** | Share a puzzle and a time to beat. Compare leaderboard results by difficulty, hints used, and time. |

### Run or publish

Run `npm start` with Node.js 20 or later and open [the local game](http://localhost:4173/). For remote co-op, share an HTTPS URL that points to the same Node server for both players. If you use a reverse proxy, disable buffering for the room's Server-Sent Events stream.

To try it locally, open [test/index.html](test/index.html) directly in a browser. For a **GitHub Pages trial**, copy the contents of [test/](test/) to the root of a `gh-pages` branch. In the repository settings, open **Settings → Pages**, choose **Deploy from a branch**, then select **gh-pages** and **/(root)**. Solo play, local scores and full challenge links run on Pages. For direct co-op on the published site, create a room and send the invite. Your friend opens it and sends back a reply code, which you paste into the room setup. WebRTC carries board moves and text chat. Both tabs must stay open, and both networks must allow a direct connection. Attachments and five-character challenge codes are available in the Node edition.

The browser stores solo progress, preferences, and solo scores. Live rooms and co-op scores reset when the server restarts.

### Project files · فایل‌های پروژه

| File | Role |
| --- | --- |
| [public/engine.js](public/engine.js) | Puzzle generation, validation and hints · تولید معما، اعتبارسنجی و راهنما |
| [public/app.js](public/app.js) | Game interface, keyboard controls and live room client · رابط بازی، کیبورد و اتصال اتاق |
| [public/emoji-art.js](public/emoji-art.js) | Chat emoji artwork mapping · نگاشت تصویرهای ایموجی چت |
| [server.js](server.js) | Static files, rooms, chat, shared scores and short challenge codes · فایل‌ها، اتاق، چت، رتبه‌بندی و کد کوتاه |
| [test/](test/) | Standalone static edition for GitHub Pages · نسخهٔ آزمایشی استاتیک |

### Credits · اعتبار آثار

The supplied PSD emoji pack credits SAEED7 at Farsgraphic. Other emoji use Fluent Emoji or the device's Unicode rendering. See the [Fluent Emoji license](FLUENT-EMOJI-LICENSE), [Unicode license](UNICODE-LICENSE), and [Vazirmatn license](Vazirmatn-LICENSE).

بستهٔ PSD ایموجی به نام SAEED7 از Farsgraphic ثبت شده است. سایر ایموجی‌ها از Fluent Emoji یا نمایش Unicode دستگاه استفاده می‌کنند.
