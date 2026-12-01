# نقطه · نسخهٔ GitHub Pages

بازی تکی را با باز کردن `index.html` امتحان کن. برای انتشار، محتویات این پوشه را در ریشهٔ شاخهٔ `gh-pages` بگذار و در **Settings → Pages** همان شاخه و مسیر **/(root)** را انتخاب کن.

## دعوت دونفره بدون کد پاسخ

برای فعال کردن این روش، سرویس کوچک [دعوت](signaling/server.mjs) را روی یک میزبان Node با HTTPS اجرا کن. مقدار `NOGHTEH_ORIGIN` باید فقط مبدأ صفحهٔ منتشرشده باشد، برای مثال `https://username.github.io`، بدون نام مخزن و اسلش پایانی. فرمان اجرا `node signaling/server.mjs` است. در [signaling-config.js](signaling-config.js)، نشانی HTTPS سرویس را در `NOGHTEH_SIGNALING_URL` بگذار و نسخهٔ Pages را دوباره منتشر کن.

میزبان اتاق می‌سازد و لینک را برای دوستش می‌فرستد. اولین نفر که ظرف پنج دقیقه لینک را باز کند و نامش را ثبت کند جا می‌گیرد. میزبان همان صفحه را باز نگه می‌دارد. جدول، چت، عکس و ویس بعد از اتصال مستقیماً بین مرورگرها ردوبدل می‌شوند. سرویس دعوت فقط اطلاعات موقت اتصال را نگه می‌دارد. اگر نشانی سرویس را خالی بگذاری، روش دستی لینک و کد پاسخ در دسترس است.

ارسال عکس و ویس تا ۵ مگابایت است. ضبط ویس در مرورگر به HTTPS و اجازهٔ میکروفون نیاز دارد. اگر شبکه‌ها اتصال مستقیم WebRTC را مسدود کنند، برای همان اتصال به TURN نیاز است.

## English

Publish the contents of this folder from a GitHub Pages branch root. To enable automatic five-minute invitations, run `node signaling/server.mjs` on an HTTPS Node host. Set `NOGHTEH_ORIGIN` to the Pages origin, without a repository path, and enter the relay’s HTTPS address in `signaling-config.js` before publishing. Without a relay address, manual offer and reply codes are available.

Rooms use WebRTC for live moves and chat, including image and voice attachments up to 5 MB. Voice recording requires microphone permission and HTTPS. A TURN relay may be needed on networks that block direct connections.
