# نقطه · Noghteh-Test

## بازی دونفره

در این پوشه با Node.js 20 یا بالاتر اجرا کن:

```sh
npm start
```

[بازی روی همین دستگاه](http://localhost:4192/) باز می‌شود. در صفحه **اتاق دونفره** را بزن، نام و سختی را انتخاب کن و لینک را بفرست. مهمان لینک را باز می‌کند و اسمش را می‌نویسد. لینک برای پیوستن اولین مهمان پنج دقیقه معتبر است. قبل از پیوستن مهمان، باز کردن دوبارهٔ پنجرهٔ لینک دعوت مهلت را تمدید می‌کند.

برای بازی از دو کشور، همین برنامه را روی یک میزبان Node با HTTPS اجرا کن. هر دو نفر بازی را از نشانی عمومی همان میزبان باز می‌کنند. جدول، چت، عکس و ویس از سرور عبور می‌کنند. اگر سرور پشت پراکسی است، برای جریان رویدادهای SSE بافر پاسخ را غیرفعال کن.

## GitHub Pages

می‌توانی `index.html` و فایل‌های استاتیک کنارش را روی Pages منتشر کنی تا بازی تک‌نفره در دسترس باشد. برای ساخت اتاق و ارسال چت، نشانی سرور Node را باز کن.

## English

Run `npm start` with Node.js 20 or later and open [the local game](http://localhost:4192/). To play across networks, host the same Node app at a public HTTPS address and start the room from that address. The guest opens your invite and enters a display name within five minutes. The server carries live board updates, chat, images, and voice messages. GitHub Pages serves the solo edition.
