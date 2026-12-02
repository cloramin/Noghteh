# نقطه · Noghteh Server

**سودوکو تکی و اتاق دونفره با چت زنده**  
**Solo Sudoku and live two-player rooms**

<p align="center">
  <img src="./docs/images/desktop-fa.png" width="72%" alt="رابط فارسی بازی نقطه روی دسکتاپ">
  <img src="./docs/images/mobile-en.png" width="23%" alt="Noghteh on mobile in English">
</p>

## اجرا

در این پوشه با Node.js 20 یا بالاتر اجرا کن:

```sh
npm start
```

[بازی روی پورت ۴۱۷۳](http://localhost:4173/) باز می‌شه. میزبان اتاق می‌سازه و لینک رو می‌فرسته. نفر دوم تا پنج دقیقه فرصت داره با نامش وارد بشه. برای بازی از دو شبکه، هر دو نفر باید به نشانی عمومی HTTPS همین سرور دسترسی داشته باشن.

در اتاق می‌تونی هم‌زمان جدول رو حل کنی، پیام بدی، ریپلای و ری‌اکشن بزنی یا عکس و ویس بفرستی. هر پیوست تا ۵ مگابایت است. ضبط ویس در مرورگر به مجوز میکروفون و HTTPS نیاز داره. کد اشتراک چالش در نسخهٔ سرور پنج کاراکتره.

## Run

Run `npm start` with Node.js 20 or later and open [the local game](http://localhost:4173/). For remote co-op, serve the same app at a public HTTPS address. A room invite lets the first guest join within five minutes. Room chat supports replies, reactions, image uploads, and voice messages. When using a reverse proxy, disable buffering for the room's Server-Sent Events stream.

| Path | Purpose |
| --- | --- |
| [server.js](server.js) | Rooms, live events, chat, media, and short challenge codes |
| [public/](public/) | Game interface and puzzle engine |
| [public/assets/emoji/](public/assets/emoji/) | Emoji images and picker data |
| [docs/images/](docs/images/) | Desktop and mobile screenshots |

The chat picker includes 29 selected emoji. Most artwork comes from the Apple folder of the user-supplied Farsgraphic pack. Three of the selections use the existing artwork. See the [Fluent Emoji license](FLUENT-EMOJI-LICENSE), [Unicode license](UNICODE-LICENSE), and [Vazirmatn license](Vazirmatn-LICENSE).
