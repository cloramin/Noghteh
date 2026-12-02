import {chatEmoji} from './assets/emoji/chat-emoji.js?v=3';
import {levels,puzzle,newBoard,change,completed,hint,solve,peers,killerLevels,dailyPuzzle,encodeKillerChallenge,decodeKillerChallenge} from './engine.js?v=4';
const $=id=>document.getElementById(id);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('noghteh-'+key))??fallback;}catch{return fallback;}};
const save=(key,value)=>{try{localStorage.setItem('noghteh-'+key,JSON.stringify(value));}catch{}};
const copy={
  'ادامه با نام ذخیره‌شده':'Continue with saved name',
  'عضویت ذخیره‌شده در دسترس نیست. نام بازیکن را وارد کن.':'The saved seat is unavailable. Enter the player name to join.',
  'این بازیکن هنوز وصل است یا دارد وصل می‌شود. بعد از قطع اتصال، دوباره امتحان کن.':'This player is still connected or joining. Try again after they disconnect.',
  'ادامه روی دستگاه دیگر':'Continue on another device',
  'این لینک شخصی است و جای تو را در اتاق باز می‌کند. فقط روی دستگاه خودت بازش کن.':'This is your personal room link. Only open it on a device you control.',
  'لینک ادامه معتبر نیست یا اتاق دیگر در دسترس نیست.':'The resume link is invalid or the room is unavailable.',
  'پیام تازه':'New message',
  'رفتن به گفتگو':'Go to chat',
  'رفتن به پیام اصلی':'Jump to original message',
  'پخش ویس':'Play voice message',
  'مکث ویس':'Pause voice message',
  'موقعیت پخش ویس':'Voice playback position',
  'پخش ویس انجام نشد.':'Could not play the voice message.',
  'کپی نشد. لینک را دستی کپی کن.':'Copy failed. Copy the link manually.',
  'دستهٔ ایموجی':'Emoji category',
  'همهٔ ایموجی‌ها':'All emoji','جست‌وجوی ایموجی':'Search emoji','پرکاربرد':'Favorites','ذخیرهٔ عکس':'Save photo','ذخیرهٔ ویس':'Save voice message','فهرست ایموجی بارگیری نشد.':'Could not load the emoji list.',

  'حذف پیام؟':'Delete message?','این پیام برای هر دو بازیکن حذف می‌شود.':'This message will be deleted for both players.','فقط فرستنده می‌تواند پیام را حذف کند.':'Only the sender can delete this message.',

  'نشانگر هم‌بازی':'Partner cursor','پیشرفت ضبط':'Recording progress','توقف ضبط':'Stop recording','حذف پیش‌نویس ویس':'Discard voice draft','ارسال ویس':'Send voice message','حذف برای هر دو':'Delete for both','فقط فرستنده می‌تواند پیوست را حذف کند.':'Only the sender can delete this attachment.',

  'اطلاعات و گزینه‌های پیام':'Message details and actions','پاسخ':'Reply','ویرایش':'Edit','ویرایش شد':'Edited','پیام در دسترس نیست.':'Message unavailable.','تنها فرستنده می‌تواند پیام را ویرایش کند.':'Only the sender can edit this message.','متن پیام را وارد کن.':'Enter a message.','واکنش نامعتبر است.':'Invalid reaction.','واکنش':'React','ویس':'Voice message',

  'ارسال فایل طول کشید. دوباره امتحان کن.':'The upload timed out. Try again.',
  'ارتباط با سرور هنگام ارسال فایل قطع شد. دوباره امتحان کن.':'The connection dropped during upload. Try again.',
  'برای ارسال فایل صبر کن تا اتصال اتاق برقرار شود.':'Wait for the room to reconnect before sending.',
  'پیوست':'Attachment','عکس':'Photo','ضبط ویس':'Record voice','توقف و ارسال':'Stop and send','در حال ضبط ویس…':'Recording voice…','در حال ارسال فایل…':'Sending attachment…','حداکثر حجم فایل ۵ مگابایت است.':'Attachments must be 5 MB or less.','فرمت فایل پشتیبانی نمی‌شود.':'Unsupported attachment type.','فایل خالی است.':'The file is empty.','برای ضبط ویس دسترسی میکروفون و HTTPS لازم است.':'Recording needs microphone access and HTTPS.','ضبط ویس انجام نشد.':'Could not record voice.',

  'ایموجی':'Emoji','ارسال نشد':'Not sent','در حال ارسال':'Sending',
  'انتخاب نوع بازی و سختی':'Choose game mode and difficulty','کلاسیک':'Classic','کیلر':'Killer','حرفه‌ای':'Expert','مستر':'Master','غیر ممکن':'Extreme','سودوکوی روز':'Daily Sudoku','تاریخ معما':'Puzzle date','در هر ناحیهٔ خط‌چین، عددها تکرار نمی‌شوند و جمعشان باید برابر عدد گوشهٔ ناحیه باشد.':'Digits cannot repeat in a dotted cage and must add up to its corner number.','جمع و اعداد ناحیه‌ها را دوباره بررسی کن.':'Check the cage totals and digits again.',

  'نقطه':'Noghteh','سودوکو':'Sudoku','نقطه، صفحه بازی':'Noghteh, game home','تغییر پوسته':'Toggle theme','تغییر صدا':'Toggle sound','پوسته روشن':'Light theme','پوسته تاریک':'Dark theme','وصل صدا':'Unmute','قطع صدا':'Mute',
  'کد جدول':'Puzzle code','رتبه‌بندی':'Leaderboard','جدول بازی':'Game board','جدول ۹ در ۹':'9 × 9 grid','مکث یا ادامه':'Pause or resume','سختی بازی را انتخاب کن':'Choose a difficulty','سطح سختی':'Difficulty','شروع بازی':'Start game','آسان':'Easy','متوسط':'Medium','سخت':'Hard',
  'بازی مکث شده':'Game paused','ادامهٔ بازی':'Resume game','پیشرفت حل':'Progress','ابزار حل':'Tools','برگشت':'Undo','پاک‌کن':'Erase','یادداشت':'Notes','راهنما':'Hint','نمایش جواب این خانه':'Reveal this cell','صفحه‌کلید اعداد':'Number pad','خانه':'cells','خالی':'empty','سطر':'Row','ستون':'column','ثابت':'given',
  'بازی تازه':'New game','ساخت اتاق دونفره':'Create a room','لینک دعوت':'Invite link','گفت‌وگو':'Chat','بازگشت به بازی تکی':'Back to solo','گفت‌وگوی اتاق':'Room chat','بستن گفتگو':'Close chat','پیام بنویس…':'Write a message…','پیام':'Message','ارسال پیام':'Send message','بستن':'Close',
  'برای یادداشت‌گذاری، اسپیس را نگه دار و عدد را بزن.':'Hold Space and press a number to add a note.',
  'حالت تک‌نفره':'Solo play','در حال اتصال دوباره…':'Reconnecting…','در انتظار هم‌بازی':'Waiting for another player','اتاق دونفره · متصل':'Two-player room · Connected','هم‌بازی آفلاین است':'Other player is offline','متصل':'Online','آفلاین':'Offline',
  'جدول حل شد':'Puzzle solved','زمان حل':'Time','سطح':'Difficulty','بازی دوباره':'Play again','بازگشت به جدول':'Back to board','مهمان':'Guest','راهنماها':'Hints',
  'با شروع بازی تازه، جدول تکی فعلی جایگزین می‌شود.':'Starting a new game replaces your current solo puzzle.',
  'اتاق دونفره':'Two-player room','ورود به اتاق':'Join room','نام نمایشی':'Display name','نامت را بنویس':'Enter your name','ساخت اتاق':'Create room','هم‌بازی‌ات با این لینک و نام خودش وارد جدول می‌شود.':'The other player can join with this link and their own name.',
  'کپی لینک':'Copy link','لینک کپی شد':'Link copied','گفت‌وگو را با یک پیام شروع کن.':'Send a message to start the chat.',
  'نوع بازی':'Game mode','تک‌نفره':'Solo','دونفره':'Two players','اول راهنمای کمتر، بعد زمان کوتاه‌تر':'Fewest hints first, then fastest time','در حال دریافت رتبه‌ها':'Loading scores','رتبه‌های دونفره در دسترس نیستند':'Room scores are unavailable','هنوز نتیجه‌ای ثبت نشده':'No scores yet','نتیجهٔ اولین جدول حل‌شده در این سطح اینجا می‌آید.':'Your first result at this difficulty will appear here.',
  'خروج از اتاق؟':'Leave the room?','از بازی دونفره خارج می‌شوی و به صفحهٔ بازی تکی برمی‌گردی.':'You will leave this room and return to solo play.','ماندن در اتاق':'Stay in room','خروج از اتاق':'Leave room',
  'ریست جدول؟':'Reset the board?','ریست جدول':'Reset board','انصراف':'Cancel','عددها و یادداشت‌ها پاک می‌شوند و زمان از صفر شروع می‌شود.':'Your entries and notes will be cleared and the timer will restart.','عددها و یادداشت‌های هر دو بازیکن پاک می‌شوند و زمان از صفر شروع می‌شود.':'Both players’ entries and notes will be cleared and the timer will restart.',
  'کپی کد':'Copy code','کد کپی شد':'Code copied','در حال ساخت کد چالش…':'Creating challenge code…','این کد چالش پیدا نشد.':'This challenge code was not found.','ساخت یا باز کردن کد کوتاه به سرور بازی نیاز دارد.':'Short codes need the game server.','کد جدول معتبر نیست.':'Invalid puzzle code.',
  'ریست‌ها':'Resets',
  'چالش خصوصی':'Private challenge','زمان هدف':'Time to beat','اشتراک چالش':'Share challenge','شروع چالش':'Start challenge','رکورد را زدی':'You beat the record','جدول چالش حل شد':'Challenge complete','لینک چالش':'Challenge link','کد این جدول':'Code for this puzzle',
  'کد چالش، لینک دعوت به چالش یا ۸۱ رقم جدول را وارد کن. برای خانهٔ خالی از صفر استفاده کن.':'Enter a challenge code, challenge link, or 81 puzzle digits. Use zero for empty cells.','کد باید یک جدول سودوکوی معتبر و تک‌جواب بسازد.':'Enter a valid Sudoku puzzle with exactly one solution.','این لینک، جدول خالی و زمان هدف را برای هم‌بازی باز می‌کند.':'This link opens the original puzzle with the target time for another player.','این لینک جدول را از ابتدا باز می‌کند.':'This link opens the puzzle from the start.',
  'اول یک خانهٔ خالی انتخاب کن.':'Select an empty cell first.','این عدد ثابت است. یک خانهٔ خالی انتخاب کن.':'This is a given. Select an empty cell.','عدد این خانه در سطر، ستون یا بلوک تکرار شده. اول آن را اصلاح کن.':'This value repeats in its row, column, or box. Correct it first.','برای گرفتن راهنما، یک خانهٔ خالی انتخاب کن.':'Select an empty cell for a hint.','عددهای اطراف هیچ گزینه‌ای برای این خانه باقی نگذاشته‌اند. سطر، ستون و بلوک را بررسی کن.':'No candidate fits here. Check the row, column, and box.','با عددهای فعلی، جدول راه‌حل ندارد. عددهای واردشده را مرور کن.':'The current entries leave no solution. Review your entries.','عددهای سطر، ستون و بلوک این خانه را خط بزن. فقط یک گزینه باقی می‌ماند.':'Eliminate the digits in this row, column, and box. One candidate remains.',
  'اتاق و چت به سرور بازی نیاز دارند.':'Rooms and chat need the game server.','ارتباط با سرور برقرار نشد.':'Could not connect to the server.','نامت را وارد کن.':'Enter your display name.','ظرفیت سرور پر است.':'The server is full.','این اتاق دو نفر دارد.':'This room is full.','اتاق دیگر در دسترس نیست.':'This room is no longer available.','اتاق دیگر در دسترس نیست یا عضویت منقضی شده است.':'The room is unavailable or your session expired.','این حرکت در وضعیت فعلی بازی امکان‌پذیر نیست.':'This action is unavailable right now.','دسترسی به اتاق تأیید نشد.':'Room access was denied.','درخواست انجام نشد.':'The request failed.'
};
const originals=new WeakMap();
function tr(value){
  if(prefs.lang!=='en') return value;
  if(Object.hasOwn(copy,value)) return copy[value];
  if(value.startsWith('گزینه‌های این خانه')) return 'Candidates for this cell: '+value.split(': ')[1].replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replaceAll('،',',');
  if(value.startsWith('با توجه به جمع ناحیه')) return 'Candidates allowed by the cage sum: '+value.split(': ')[1].replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replaceAll('،',',');
  const unit=/^گزینه‌های خانه‌های خالی این (سطر|ستون|بلوک)/.exec(value)?.[1];
  if(unit) return 'Compare the empty cells in this '+({سطر:'row',ستون:'column',بلوک:'box'}[unit])+'. One digit fits only in the selected cell.';
  return value;
}
function translate(root){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const item=walker.currentNode, parent=item.parentElement;
    if(parent.closest('#messages,#presence,#board,#progress,#subtitle,#timer,#keys,#lang')) continue;
    const original=originals.get(item)??item.data.trim();
    if(Object.hasOwn(copy,original)){originals.set(item,original);item.data=tr(original);}
  }
  for(const item of root.querySelectorAll('[aria-label],[placeholder]')){
    if(item.closest('#board,#keys button,#lang'))continue;
    for(const attr of ['aria-label','placeholder']){
      const current=item.getAttribute(attr);if(current===null)continue;
      const key='source'+(attr==='aria-label'?'Label':'Placeholder');
      const original=item.dataset[key]??current;
      if(Object.hasOwn(copy,original)){item.dataset[key]=original;item.setAttribute(attr,tr(original));}
    }
  }
}
const fa=value=>prefs.lang==='en'?String(value):String(value).replace(/[0-9]/g,x=>'۰۱۲۳۴۵۶۷۸۹'[x]);
const time=seconds=>fa([Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':'));
const paths={
  stop:'<rect x="7" y="7" width="10" height="10" rx="1"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 3v6m4-6v6"/>',

  clip:'<path d="m8 13 6-6a2 2 0 0 1 3 3l-8 8a4 4 0 0 1-6-6l9-9a5 5 0 0 1 7 7l-8 8"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"/>',
  sound:'<path d="M3 9h4l5-4v14l-5-4H3zm13 0c2 2 2 4 0 6m2-9c4 3 4 9 0 12"/>',
  mute:'<path d="M3 9h4l5-4v14l-5-4H3zm13 1 5 5m0-5-5 5"/>',
  trophy:'<path d="M7 3h10v7a5 5 0 0 1-10 0zm0 2H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4m-5 4v5m-4 0h8"/>',
  clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
  pause:'<path d="M9 5v14m6-14v14"/>',play:'<path d="m8 5 11 7-11 7z"/>',
  reset:'<path d="M20 6v5h-5m5-.5A8 8 0 1 0 20 15"/>',
  exit:'<path d="M11 4H5v16h6m-2-8h12m-4-4 4 4-4 4"/>',
  undo:'<path d="M9 6 4 11l5 5m-5-5h10a5 5 0 0 1 0 10h-2"/>',
  erase:'<path d="m4 14 9-9 7 7-8 8H9zm5-5 7 7m-5 4h10"/>',
  note:'<path d="M12 20H4V4h10m-5 11 1-4L18 3l3 3-8 8z"/>',
  bulb:'<path d="M9 18h6m-5 3h4m-5-6v-2a6 6 0 1 1 6 0v2z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 19v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5"/>',
  link:'<path d="M10 14l4-4m-5 6-2 2a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m4-1 2-2a3.5 3.5 0 0 1 5 5l-4 4a3.5 3.5 0 0 1-5 0"/>',
  send:'<path d="M20 5 4 11l7 2 2 7zM11 13l9-8"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  chat:'<path d="M20 5H4v12h4l4 4v-4h8zM8 10h8m-8 3h5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>'
};
const icon=name=>'<svg class="symbol" viewBox="0 0 24 24" aria-hidden="true">'+paths[name]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(node=>node.innerHTML=icon(node.dataset.icon));
const prefs=read('prefs',{theme:'dark',mute:false});
const saved=read('solo',null);
const started=Boolean(saved&&(saved.started??(saved.history.length||saved.hints||saved.finished)));
const empty=Array(81).fill(0);
let solo=started?saved:{started:false,level:saved?.level??'medium',givens:empty,board:newBoard(empty),history:[],hints:0,resets:0,seconds:0,paused:false,finished:false}, room=null, membership=null, stream=null, connected=false;
let selected=40, notes=false, currentHint=null, toastTimer, flashTimer, lastRoomMove=0;
let audio, moveQueue=Promise.resolve();
const inviteId=new URL(location.href).searchParams.get('room');
function fresh(level, challenge=null, mode='classic'){
  const {givens,solution,cages=[]}=challenge||puzzle(level,mode);
  solo={started:true,givens,solution,cages,mode,day:challenge?.day,challenge:challenge?.record??null,unranked:Boolean(challenge),level,board:newBoard(givens),history:[],hints:0,resets:0,seconds:0,paused:false,finished:false};
  selected=givens.indexOf(0);notes=false;tick=Date.now();clearHint();persist();
}
const persist=()=>save('solo',solo);
const active=()=>room||solo;
const seconds=()=>room?(room.started?Math.max(0,Math.floor(((room.finished||Date.now())-room.started)/1000)):0):solo.seconds;
function setPrefs(){
  const english=prefs.lang==='en';
  document.documentElement.lang=english?'en':'fa';
  document.documentElement.dir=english?'ltr':'rtl';
  document.title=english?'Noghteh | Sudoku':'نقطه | سودوکو';
  $('notes').title=tr('برای یادداشت‌گذاری، اسپیس را نگه دار و عدد را بزن.');
  $('lang').textContent=english?'FA':'EN';
  $('lang').setAttribute('aria-label',english?'فارسی':'English');
  document.documentElement.dataset.theme=prefs.theme;
  $('theme').innerHTML=icon(prefs.theme==='dark'?'sun':'moon');
  $('theme').title=tr(prefs.theme==='dark'?'پوسته روشن':'پوسته تاریک');
  $('sound').innerHTML=icon(prefs.mute?'mute':'sound');
  $('sound').title=tr(prefs.mute?'وصل صدا':'قطع صدا');$('sound').setAttribute('aria-pressed',String(prefs.mute));
  save('prefs',prefs);
}
function sound(kind){
  if(prefs.mute) return;
  try{
    audio??=new AudioContext();if(audio.state==='suspended') audio.resume().catch(()=>{});
    const tones=kind==='win'?[523,659,784]:kind==='error'?[228,190]:[494,659];
    tones.forEach((hz,i)=>{
      const start=audio.currentTime+i*.065, osc=audio.createOscillator(), gain=audio.createGain();
      osc.type='sine';osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,start);
      gain.gain.exponentialRampToValueAtTime(.075,start+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+.16);
      osc.connect(gain);gain.connect(audio.destination);osc.start(start);osc.stop(start+.17);
    });
  }catch{}
}
function toast(message){
  $('toast').textContent=tr(message);$('toast').hidden=false;clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('toast').hidden=true,3200);
}
function show(title,content,style=''){
  $('dialog').className=style;
  $('dialogTitle').textContent=tr(title);$('dialogBody').innerHTML=content;translate($('dialogBody'));
  if(!$('dialog').open) $('dialog').showModal();
}
const close=()=>$('dialog').close();
$('close').onclick=close;
const cells=Array.from({length:81},(_,i)=>{
  const cell=document.createElement('button');cell.type='button';cell.className='cell';
  cell.onclick=()=>{select(i);cell.focus({preventScroll:true});};cell.onfocus=()=>{if(selected!==i) select(i);};
  $('board').append(cell);return cell;
});
for(let n=1;n<=9;n++){
  const key=document.createElement('button');key.textContent=fa(n);key.onclick=()=>edit(n);$('keys').append(key);
}
function clearHint(){currentHint=null;$('hintBox').hidden=true;}
function select(i){
  if(i<-1||i>80||(!room&&(!solo.started||solo.paused))) return;
  const changed=selected!==i;
  if(changed) clearHint();
  selected=i;
  if(i===-1&&document.activeElement?.closest('#board'))document.activeElement.blur();
  render();
  if(changed&&connected) move({type:'select',i},false);
}
function updateClock(){$('timer').textContent=time(seconds());}
function render(){
  const game=active(), {values,notes:pencil}=game.board;
  const running=room?Boolean(room.started)&&connected&&!room.finished:solo.started&&!solo.paused&&!solo.finished;
  const other=room?.players.find(m=>m.id!==membership.player);
  const cageAt=Array(81);
  for(const cage of game.cages??[]) for(const i of cage.cells) cageAt[i]=cage;
  cells.forEach((cell,i)=>{
    const value=values[i], given=game.givens[i];
    const partnerSelected=prefs.partnerCursor!==false&&other?.online&&other.cell===i;
    const partnerMoved=prefs.partnerCursor!==false&&room?.last?.player===other?.id&&room?.last?.i===i&&Date.now()-room.last.at<1000;
    cell.className=['cell',given&&'given',selected===i&&'selected',peers[selected]?.has(i)&&'peer',value&&values[selected]===value&&'same',partnerSelected&&'remote',partnerMoved&&'recent'].filter(Boolean).join(' ');
    const cage=cageAt[i];
    if(cage){
      cell.classList.toggle('cage-top',cageAt[i-9]!==cage);
      cell.classList.toggle('cage-bottom',cageAt[i+9]!==cage);
      cell.classList.toggle('cage-left',i%9===0||cageAt[i-1]!==cage);
      cell.classList.toggle('cage-right',i%9===8||cageAt[i+1]!==cage);
    }
    const label=cage?.cells[0]===i?'<span class="cage-sum" aria-hidden="true">'+fa(cage.sum)+'</span>':'';
    const digit=value?fa(value):pencil[i].length?'<span class="pencil">'+Array.from({length:9},(_,j)=>'<span>'+(pencil[i].includes(j+1)?fa(j+1):'')+'</span>').join('')+'</span>':'';
    const html=label+digit;
    if(cell.innerHTML!==html) cell.innerHTML=html;
    cell.tabIndex=selected===i||selected===-1&&i===0?0:-1;
    const description=value?fa(value):pencil[i].length?tr('یادداشت')+' '+pencil[i].map(fa).join(', '):tr('خالی');
    cell.setAttribute('aria-label',tr('سطر')+' '+fa(Math.floor(i/9)+1)+', '+tr('ستون')+' '+fa(i%9+1)+', '+description+(given?', '+tr('ثابت'):'')+(cage?', '+(prefs.lang==='en'?'Cage sum ':'جمع ناحیه ')+fa(cage.sum):''));
    cell.setAttribute('aria-pressed',String(i===selected));cell.disabled=!room&&(!solo.started||solo.paused);
  });
  const added=values.filter((n,i)=>n&&!game.givens[i]).length, missing=game.givens.filter(n=>!n).length;
  $('meter').value=added/missing;$('progress').textContent=fa(added)+' / '+fa(missing)+' '+tr('خانه');
  $('difficulty').textContent=(game.mode==='killer'?tr('کیلر')+' · ':'')+tr(levels[game.level]);
  $('pause').hidden=Boolean(room)||!solo.started||solo.finished;
  const ready=!room&&!solo.started;
  $('ready').hidden=!ready;
  $('board').inert=ready||(!room&&solo.paused);
  $('difficulty').hidden=ready;
  $('timer').parentElement.hidden=ready;
  $('progress').parentElement.hidden=ready;
  $('new').hidden=ready;
  $('tools').hidden=ready;
  $('reset').disabled=room?!connected||!room.started||Boolean(room.finished):!solo.started;
  $('importBoard').hidden=Boolean(room);
  $('daily').hidden=Boolean(room);
  $('sendChat').disabled=!connected;
  $('chatInput').disabled=!connected;
  $('pause').innerHTML=icon(solo.paused?'play':'pause');
  $('paused').hidden=Boolean(room)||!solo.paused;
  $('notes').setAttribute('aria-pressed',String(notes));
  for(const key of $('keys').children) key.disabled=!running;
  for(const id of ['erase','notes','hint','undo']) $(id).disabled=!running;
  if(!room) $('undo').disabled||=!solo.history.length;
  const reset=$('reset'), resetAnchor=room?$('exit'):$('room');
  if(reset.nextElementSibling!==resetAnchor)resetAnchor.before(reset);
  reset.hidden=!room&&!solo.started;
  $('partnerCursor').setAttribute('aria-checked',String(prefs.partnerCursor!==false));
  $('chatPartner').textContent=other?.name??tr('گفت‌وگوی اتاق');
  $('chatAvatar').textContent=Array.from(other?.name.trim()??'')[0]?.toLocaleUpperCase()??'·';
  $('chatPresence').textContent=room?tr(!connected?'در حال اتصال دوباره…':other?.online?'متصل':'هم‌بازی آفلاین است'):'';
  $('chatPresence').classList.toggle('is-online',Boolean(connected&&other?.online));
  $('soloActions').hidden=Boolean(room);$('roomActions').hidden=!room;$('chat').hidden=!room;
  $('subtitle').textContent=room?tr(!connected?'در حال اتصال دوباره…':room.players.length<2?'در انتظار هم‌بازی':other?.online?'اتاق دونفره · متصل':'هم‌بازی آفلاین است'):solo.day?tr('سودوکوی روز')+' · '+fa(solo.day):solo.unranked?tr('چالش خصوصی')+(solo.challenge===null?'':' · '+tr('زمان هدف')+' '+time(solo.challenge)):tr('حالت تک‌نفره');
  $('presence').replaceChildren(...(room?.players||[]).map(player=>{
    const span=document.createElement('bdi');span.className='player'+(player.id===membership.player?'':' other');
    span.textContent=player.name;span.classList.toggle('offline',!player.online);span.title=tr(player.online?'متصل':'آفلاین');return span;
  }));
  updateClock();
}
function edit(n,force=false,asNote=false){
  const {board,givens}=active(), i=selected;
  if(i<0||givens[i]||(!room&&(!solo.started||solo.paused||solo.finished))) return;
  if(room&&(!connected||!room.started||room.finished)) return;
  const note=asNote||(notes&&!force);
  if(note&&n&&board.values[i]) return;
  clearHint();
  sound('set');
  if(room){move({type:'edit',i,n,note});return;}
  solo.history.push({i,n:board.values[i],notes:board.notes[i].slice()});
  change(board,i,n,note);
  if(completed(board,solo.solution)){
    solo.finished=true;
    const scores=read('scores',[]);
    if(!solo.unranked){
      scores.push({mode:'solo',name:'مهمان',variant:solo.mode,level:solo.level,hints:solo.hints,resets:solo.resets??0,seconds:solo.seconds});
      save('scores',scores.slice(-300));
    }
    finish();
  }
  persist();render();
}
function victoryDecoration(){
  const colors=['#ffd580','#beb1ff','#72d7c6','#ff98b7','#80beff'];
  const pieces=[-65,-46,-26,-8,14,31,53];
  return '<div class="victory-hero" aria-hidden="true">'+
    ['left','right'].map(side=>'<div class="victory-burst '+side+'">'+pieces.map((angle,i)=>
      '<i style="--lift:'+angle+'px;--spread:'+(48+i*12)+'px;--spin:'+(110+i*67)+'deg;--delay:'+(i*18)+'ms;--paper:'+colors[i%colors.length]+'"></i>'
    ).join('')+'</div>').join('')+
    '<span class="victory-trophy">'+icon('trophy')+'</span></div>';
}
function finish(){
  sound('win');
  show('جدول حل شد','<div class="finish-summary">'+victoryDecoration()+'<dl class="result-stats"><div><dt>زمان حل</dt><dd dir="ltr">'+time(seconds())+'</dd></div><div><dt>راهنما</dt><dd>'+fa(active().hints)+'</dd></div><div><dt>ریست‌ها</dt><dd>'+fa(active().resets??0)+'</dd></div><div><dt>سطح</dt><dd>'+levels[active().level]+'</dd></div></dl>'+(!room&&solo.challenge!==null&&solo.unranked?'<p class="challenge-result">'+tr(seconds()<solo.challenge?'رکورد را زدی':'جدول چالش حل شد')+'</p>':'')+'<button id="shareResult" class="button secondary">اشتراک چالش</button><button id="finishNext"  class="button primary">'+(room?'بازگشت به جدول':'بازی دوباره')+'</button></div>','finish-sheet');
  $('shareResult').onclick=()=>shareChallenge(active(),seconds());
  $('finishNext').onclick=()=>room?close():newDialog();
}
function pause(){
  if(room||!solo.started||solo.finished)return;
  solo.paused=!solo.paused;tick=Date.now();clearHint();persist();render();
  if(solo.paused)$('resume').focus();else cells[selected]?.focus();
}
function segments(name,choices,selected){
  return Object.entries(choices).map(([v,label])=>'<label><input type="radio" name="'+name+'" value="'+v+'" '+(v===selected?'checked':'')+'><span>'+label+'</span></label>').join('');
}
function newDialog(){
  const modes={classic:'کلاسیک',killer:'کیلر'};
  show('بازی تازه','<form id="newForm"><fieldset class="segments" aria-label="نوع بازی">'+segments('mode',modes,solo.mode??'classic')+'</fieldset><p id="killerRules" class="sub">در هر ناحیهٔ خط‌چین، عددها تکرار نمی‌شوند و جمعشان باید برابر عدد گوشهٔ ناحیه باشد.</p><fieldset id="gameLevels" class="segments game-levels" aria-label="سطح سختی"></fieldset>'+(solo.history.length&&!solo.finished?'<p class="sub">با شروع بازی تازه، جدول تکی فعلی جایگزین می‌شود.</p>':'')+'<button class="button primary">شروع بازی</button></form>','setup-sheet');
  const form=$('newForm'), levelBox=$('gameLevels');
  function paint(){
    const data=new FormData(form), killer=data.get('mode')==='killer';
    const choices=killer?killerLevels:levels;
    const preferred=data.get('level')??solo.level;
    levelBox.innerHTML=segments('level',choices,Object.hasOwn(choices,preferred)?preferred:'medium');
    $('killerRules').hidden=!killer;translate(levelBox);
  }
  form.onchange=event=>{if(event.target.name==='mode')paint();};
  form.onsubmit=event=>{
    event.preventDefault();
    const data=new FormData(form);
    fresh(data.get('level'),null,data.get('mode'));close();render();cells[selected].focus();
  };
  paint();
}
function dailyDialog(){
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran'}).format(new Date());
  show('سودوکوی روز','<form id="dailyForm"><label>تاریخ معما<input id="dailyDate" type="date" required></label>'+(solo.history.length&&!solo.finished?'<p class="sub">با شروع بازی تازه، جدول تکی فعلی جایگزین می‌شود.</p>':'')+'<button class="button primary">شروع بازی</button></form>','setup-sheet');
  const input=$('dailyDate');
  input.min='2024-01-01';input.max=today;input.value=solo.day??today;
  $('dailyForm').onsubmit=event=>{
    event.preventDefault();
    const day=input.value;
    fresh('medium',{...dailyPuzzle(day),day});close();render();cells[selected].focus();
  };
}
async function api(url, data, key){
  const res=await fetch(url,data===undefined?undefined:{method:'POST',headers:{'Content-Type':'application/json',...(key?{Authorization:key}:{})},body:JSON.stringify(data)});
  if(!res.headers.get('Content-Type')?.includes('application/json')) throw Error('اتاق و چت به سرور بازی نیاز دارند.');
  const result=await res.json();
  if(!res.ok) throw Error(result.error||'ارتباط با سرور برقرار نشد.');
  return result;
}
function move(data,notify=true){
  if(!connected)return Promise.resolve();
  const current=membership, id=room.id;
  const run=moveQueue.then(()=>membership===current?api('/api/rooms/'+id+'/move',data,current.token):undefined);
  moveQueue=run.catch(()=>{});
  return run.catch(error=>{if(notify) toast(error.message);return undefined;});
}
function warnBeforeLeavingRoom(event){
  if(!room)return;
  event.preventDefault();
  event.returnValue='';
}
function enter(id,data,existing=false){
  window.addEventListener('beforeunload',warnBeforeLeavingRoom);
  room=data.room||solo;
  const inviteCode=data.room?.inviteCode||data.inviteCode||id;
  const name=data.room?.players?.[data.player]?.name||data.name||read('name','');
  membership={token:data.token,player:data.player,roomId:id,inviteCode,name};
  try{
    sessionStorage.setItem('room-'+id,JSON.stringify(membership));
    sessionStorage.setItem('room-'+inviteCode,JSON.stringify(membership));
    save('room-'+id,membership);
    save('room-'+inviteCode,membership);
  }catch{}
  const url=new URL(location.href);url.searchParams.set('room',inviteCode);history.replaceState(null,'',url);
  clearHint();notes=false;selected=room.givens.indexOf(0);lastRoomMove=0;
  stream?.close();
  let received=false;
  const feed=new EventSource('/api/rooms/'+id+'/events?key='+encodeURIComponent(data.token));stream=feed;
  feed.onmessage=event=>{
    if(stream!==feed)return;
    const previous=room.messages??[];
    const wasFinished=room.finished;room=JSON.parse(event.data);connected=true;
    if(currentHint&&currentHint.board!==room.board.values.join('')) clearHint();
    updateChat();render();
    if(received)notifyChat(previous);
    if(room.last?.at&&room.last.at!==lastRoomMove){
      lastRoomMove=room.last.at;clearTimeout(flashTimer);flashTimer=setTimeout(render,1050);
    }
    if(received&&!wasFinished&&room.finished)finish();
    received=true;
  };
  feed.onerror=()=>{
    if(stream!==feed)return;
    connected=false;render();
    if(feed.readyState===EventSource.CLOSED){
      leave();toast('اتاق دیگر در دسترس نیست یا عضویت منقضی شده است.');
      if(existing) roomDialog(id);
    }
  };
  render();
}
function leave(){
  window.removeEventListener('beforeunload',warnBeforeLeavingRoom);
  outgoingChat.clear();
  dismissChatNotice();
  closeEmojiSuggestions();
  setChatContext(null);
  closeMessageMenu();
  setAttachMenu(false);
  $('mediaStatus').hidden=true;
  discardVoice();
  playingVoice?.pause();
  playingVoice=null;
  setEmojiPicker(false);
  stream?.close();stream=null;room=null;tick=Date.now();membership=null;connected=false;notes=false;
  const url=new URL(location.href);url.searchParams.delete('room');history.replaceState(null,'',url);
  $('chat').hidden=true;selected=solo.givens.indexOf(0);clearHint();render();
}
function roomDialog(id,cached){
  show(id?'ورود به اتاق':'اتاق دونفره','<form id="roomForm"><label class="field-label">نام نمایشی<input id="name" dir="auto" required maxlength="30" autocomplete="nickname" placeholder="نامت را بنویس"></label>'+(!id?'<fieldset class="segments game-levels" aria-label="سطح سختی">'+segments('level',levels,solo.level)+'</fieldset>':'')+'<p class="form-error" id="roomError" role="alert" hidden></p><button class="button primary">'+(id?'ورود به اتاق':'ساخت اتاق')+'</button></form>','setup-sheet');
  $('name').value=cached?.name||read('name','');
  if(id&&cached?.token){
    const button=document.createElement('button');
    button.type='button';button.className='button secondary';
    const name=cached.name||read('name','');
    button.textContent=tr('ادامه با نام ذخیره‌شده')+(name?' · '+name:'');
    const form=$('roomForm');
    form.append(button);
    button.onclick=async()=>{
      const errorBox=$('roomError');
      button.disabled=true;errorBox.hidden=true;
      try{
        const data=await api('/api/rooms/'+encodeURIComponent(id)+'/resume',{},cached.token);
        if(!form.isConnected)return;
        close();enter(data.room.id,data);
      }catch{
        if(!form.isConnected)return;
        button.remove();
        errorBox.textContent=tr('عضویت ذخیره‌شده در دسترس نیست. نام بازیکن را وارد کن.');
        errorBox.hidden=false;$('name').focus();
      }finally{button.disabled=false;}
    };
  }
  $('roomForm').onsubmit=async e=>{
    e.preventDefault();const button=e.submitter;button.disabled=true;$('roomError').hidden=true;
    const name=$('name').value.trim();
    try{
      const data=await api('/api/rooms'+(id?'/'+encodeURIComponent(id)+'/join':''),{name,level:new FormData(e.currentTarget).get('level')});
      save('name',name);close();enter(data.room.id,data);
      if(!id) invite();
    }catch(error){if($('roomError')){$('roomError').textContent=tr(error.message);$('roomError').hidden=false;}}finally{button.disabled=false;}
  };
}
function invite(personal=false){
  personal=personal===true;
  show(personal?'ادامه روی دستگاه دیگر':'لینک دعوت','<div class="invite-sheet"><p class="sub">'+(personal?tr('این لینک شخصی است و جای تو را در اتاق باز می‌کند. فقط روی دستگاه خودت بازش کن.'):tr('هم‌بازی‌ات با این لینک و نام خودش وارد جدول می‌شود.'))+'</p><input readonly id="inviteUrl" dir="ltr" aria-label="لینک دعوت"><button id="copy" class="button primary">'+icon('link')+'<span>کپی لینک</span></button></div>','setup-sheet');
  const input=$('inviteUrl'), button=$('copy'), url=new URL(location.href);
  if(personal)url.hash='resume='+encodeURIComponent(membership.token);
  const link=url.href;
  if(!personal){
    const transfer=document.createElement('button');
    transfer.type='button';transfer.className='button secondary';
    transfer.textContent=tr('ادامه روی دستگاه دیگر');transfer.onclick=()=>invite(true);
    button.after(transfer);
  }
  input.value=link;
  input.onclick=()=>input.select();
  button.onclick=async()=>{
    button.disabled=true;
    let copied=false;
    try{await navigator.clipboard.writeText(link);copied=true;}
    catch{
      if(input.isConnected){
        input.select();
        try{copied=document.execCommand('copy');}catch{}
      }
    }
    if(!button.isConnected||!$('dialog').open)return;
    if(copied){close();toast('لینک کپی شد');}
    else{button.disabled=false;toast('کپی نشد. لینک را دستی کپی کن.');}
  };
}
const outgoingChat=new Map();
let chatSignature;
let chatContext=null;
const chatReactions=['❤️','💔','😭','🤣','😍','👍🏻','🔥'];
const chatEmojiImages=new Map(chatEmoji.map(([emoji,path])=>[emoji.replaceAll('\uFE0F',''),path]));
function emojiArt(emoji){
  return chatEmojiImages.get(emoji.replaceAll('\uFE0F',''));
}
function putEmoji(node,emoji,lazy=false){
  const asset=emojiArt(emoji);
  if(!asset){node.textContent=emoji;return;}
  const img=document.createElement('img');
  img.className='glossy-emoji';img.alt=emoji;img.draggable=false;
  if(lazy)img.loading='lazy';
  img.onerror=()=>img.replaceWith(document.createTextNode(emoji));
  img.src='./assets/emoji/'+asset;
  node.append(img);
}
const emojiSegmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
function renderMessageText(node,text){
  if(!emojiSegmenter){node.textContent=text;return;}
  let plain='';
  for(const {segment} of emojiSegmenter.segment(text)){
    if(emojiArt(segment)){
      if(plain){node.append(plain);plain='';}
      putEmoji(node,segment);
    }else plain+=segment;
  }
  if(plain)node.append(plain);
}
function previewMessage(message){
  if(!message)return tr('پیام در دسترس نیست.');
  return message.media?tr(message.media==='image'?'عکس':'ویس'):message.text;
}
let chatNoticeTimer, chatNoticeId;
function dismissChatNotice(){
  clearTimeout(chatNoticeTimer);
  chatNoticeId=null;
  $('chatNotice').hidden=true;
}
function notifyChat(previous){
  const known=new Set(previous.map(message=>message.id));
  const next=room.messages.filter(message=>message.player!==membership.player&&!known.has(message.id)).at(-1);
  if(!next)return;
  const list=$('messages'), rect=list.getBoundingClientRect();
  const last=list.lastElementChild?.getBoundingClientRect();
  if(rect.bottom>0&&rect.top<innerHeight&&last&&last.bottom<=Math.min(rect.bottom,innerHeight)&&last.bottom>Math.max(rect.top,0))return;
  chatNoticeId=next.id;
  $('chatNoticeName').textContent=next.name;
  $('chatNoticeText').textContent=previewMessage(next);
  $('chatNotice').hidden=false;
  clearTimeout(chatNoticeTimer);
  chatNoticeTimer=setTimeout(dismissChatNotice,7500);
}
$('chatNoticeOpen').onclick=()=>{
  const id=chatNoticeId;
  dismissChatNotice();
  if(!id||!room)return;
  $('chat').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  jumpToMessage(id);
};
$('chatNoticeClose').onclick=dismissChatNotice;
function jumpToMessage(id){
  const messages=$('messages');
  const target=[...messages.children].find(line=>line.dataset.id===id);
  if(!target){toast(tr('پیام در دسترس نیست.'));return;}
  const viewport=messages.getBoundingClientRect(), row=target.getBoundingClientRect();
  const top=messages.scrollTop+row.top-viewport.top-(messages.clientHeight-row.height)/2;
  for(const highlighted of messages.querySelectorAll('.message-jump-target'))highlighted.classList.remove('message-jump-target');
  target.classList.add('message-jump-target');
  target.focus({preventScroll:true});
  messages.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  setTimeout(()=>target.classList.remove('message-jump-target'),1500);
}
function setChatContext(mode,message){
  chatContext=mode?{mode,id:message.id}:null;
  $('chatContext').hidden=!mode;
  $('chatContextText').textContent=mode?tr(mode==='edit'?'ویرایش':'پاسخ')+' · '+previewMessage(message):'';
}
$('cancelChatContext').onclick=()=>{setChatContext(null);$('chatInput').focus();};
async function chatAction(data){
  if(!connected||!room)return false;
  try{
    await api('/api/rooms/'+room.id+'/move',data,membership.token);
    return true;
  }catch(error){toast(error.message);return false;}
}
const messageMenu=document.createElement('div');
messageMenu.className='message-menu';
messageMenu.hidden=true;
document.body.append(messageMenu);
function closeMessageMenu(){messageMenu.hidden=true;}
function reactTo(entry,emoji){
  return chatAction({type:'chat-react',messageId:entry.id,reaction:emoji});
}
function deleteMessage(entry){
  show('حذف پیام؟','<p class="sub">این پیام برای هر دو بازیکن حذف می‌شود.</p><div class="dialog-buttons"><button id="cancelDeleteMessage" class="button secondary" autofocus>انصراف</button><button id="confirmDeleteMessage" class="button primary">حذف برای هر دو</button></div>','setup-sheet');
  $('cancelDeleteMessage').onclick=close;
  $('confirmDeleteMessage').onclick=async()=>{
    $('confirmDeleteMessage').disabled=true;
    const deleted=await chatAction({type:'chat-delete',messageId:entry.id});
    if(!$('confirmDeleteMessage'))return;
    if(deleted){
      if(chatContext?.id===entry.id)setChatContext(null);
      close();
    }else $('confirmDeleteMessage').disabled=false;
  };
}
function openMessageMenu(entry,mine,line,x,y){
  messageMenu.classList.remove('full-emoji-panel');
  messageMenu.replaceChildren();
  const choices=document.createElement('div');
  choices.className='message-reaction-choices';
  for(const emoji of chatReactions){
    const button=document.createElement('button');
    button.type='button';putEmoji(button,emoji);
    button.setAttribute('aria-label',tr('واکنش')+' '+emoji);
    button.onclick=()=>{closeMessageMenu();reactTo(entry,emoji);};
    choices.append(button);
  }
  const more=document.createElement('button');
  more.type='button';more.className='reaction-expand';more.innerHTML='<svg class="symbol" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';more.setAttribute('aria-label',tr('همهٔ ایموجی‌ها'));
  more.onclick=async()=>{
    await fillEmojiPicker(messageMenu,emoji=>{closeMessageMenu();reactTo(entry,emoji);});
    if(messageMenu.hidden||!messageMenu.classList.contains('full-emoji-panel'))return;
    const rect=messageMenu.getBoundingClientRect();
    messageMenu.style.left=Math.max(8,Math.min(rect.left,innerWidth-rect.width-8))+'px';
    messageMenu.style.top=Math.max(8,Math.min(rect.top,innerHeight-rect.height-8))+'px';
  };
  choices.append(more);
  const actions=document.createElement('div');
  actions.className='message-menu-actions';
  messageMenu.append(choices,actions);
  if(entry.media){
    const download=document.createElement('a');
    download.className='message-download';
    download.href='/api/chat-media/'+encodeURIComponent(entry.id)+'?download=1';
    download.download='noghteh-'+entry.id;
    download.textContent=tr(entry.media==='image'?'ذخیرهٔ عکس':'ذخیرهٔ ویس');
    download.onclick=closeMessageMenu;
    actions.append(download);
  }
  const items=[['پاسخ',()=>{
    setChatContext('reply',entry);
    $('chatInput').focus();
  },'','undo']];
  if(mine&&!entry.media)items.push(['ویرایش',()=>{
    setChatContext('edit',entry);
    $('chatInput').value=entry.text;
    $('chatInput').focus();
  },'','note']);
  if(mine)items.push(['حذف برای هر دو',()=>deleteMessage(entry),'delete-media','trash']);
  for(const [label,action,className,symbol] of items){
    const button=document.createElement('button');
    button.type='button';button.className=className??'';
    if(symbol && paths[symbol])button.innerHTML=icon(symbol);
    button.append(tr(label));
    button.onclick=()=>{closeMessageMenu();action();};
    actions.append(button);
  }
  messageMenu.hidden=false;
  const anchor=line.getBoundingClientRect();
  const width=messageMenu.offsetWidth,height=messageMenu.offsetHeight;
  const left=Math.max(8,Math.min(x??anchor.left,innerWidth-width-8));
  const top=Math.max(8,Math.min(y??anchor.bottom,innerHeight-height-8));
  messageMenu.style.left=left+'px';
  messageMenu.style.top=top+'px';
}
let pendingMessageTap;
function cancelMessageTap(){
  clearTimeout(pendingMessageTap?.timer);
  pendingMessageTap=null;
}
function messageActions(entry,mine,line){
  const interactive=target=>target.closest('button,audio,a,input');
  let start, lastTouchHeart=-Infinity;
  const cancelPress=()=>{start=null;};
  line.tabIndex=0;
  line.oncontextmenu=event=>{
    if(interactive(event.target))return;
    event.preventDefault();
    if(event.pointerType==='touch'||event.sourceCapabilities?.firesTouchEvents||start)return;
    cancelMessageTap();
    openMessageMenu(entry,mine,line,event.clientX,event.clientY);
  };
  line.onkeydown=event=>{
    if(event.target!==line)return;
    if(event.key==='ContextMenu'||event.shiftKey&&event.key==='F10'){
      event.preventDefault();
      openMessageMenu(entry,mine,line);
      messageMenu.querySelector('button').focus();
    }
  };
  line.onpointerdown=event=>{
    if(event.pointerType!=='touch'||interactive(event.target))return;
    start={x:event.clientX,y:event.clientY,at:performance.now()};
  };
  line.onpointermove=event=>{
    if(start&&Math.hypot(event.clientX-start.x,event.clientY-start.y)>10)cancelPress();
  };
  line.onpointercancel=line.onpointerleave=cancelPress;
  line.onpointerup=event=>{
    const tap=start;
    cancelPress();
    if(event.pointerType!=='touch'||!tap||interactive(event.target))return;
    const now=performance.now();
    if(now-tap.at>=450||Math.hypot(event.clientX-tap.x,event.clientY-tap.y)>10)return;
    const previous=pendingMessageTap;
    cancelMessageTap();
    if(previous?.line===line&&now-previous.at<=300&&Math.hypot(previous.x-tap.x,previous.y-tap.y)<=24){
      lastTouchHeart=now;
      reactTo(entry,'❤️');
      return;
    }
    const timer=setTimeout(()=>{
      pendingMessageTap=null;
      if(line.isConnected)openMessageMenu(entry,mine,line,tap.x,tap.y);
    },300);
    pendingMessageTap={line,at:now,x:tap.x,y:tap.y,timer};
  };
  line.ondblclick=event=>{
    if(!interactive(event.target)&&!event.sourceCapabilities?.firesTouchEvents&&performance.now()-lastTouchHeart>400)reactTo(entry,'❤️');
  };
  const counts=new Map();
  for(const emoji of Object.values(entry.reactions??{})){
    if(emojiArt(emoji))counts.set(emoji,(counts.get(emoji)??0)+1);
  }
  if(counts.size){
    const reactions=document.createElement('div');reactions.className='message-reactions';
    for(const [emoji,count] of counts){
      const chip=document.createElement('button');chip.type='button';putEmoji(chip,emoji);chip.append(' '+fa(count));
      chip.setAttribute('aria-pressed',String(entry.reactions[membership.player]===emoji));
      chip.onclick=()=>reactTo(entry,emoji);reactions.append(chip);
    }
    line.append(reactions);
  }
}
document.addEventListener('pointerdown',event=>{
  if(pendingMessageTap&&!pendingMessageTap.line.contains(event.target))cancelMessageTap();
  if(!event.target.closest('.message-menu'))closeMessageMenu();
});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMessageMenu();});
window.addEventListener('resize',closeMessageMenu);
$('messages').addEventListener('scroll',()=>{cancelMessageTap();closeMessageMenu();});
const chatTime=at=>new Intl.DateTimeFormat(prefs.lang==='en'?'en':'fa',{hour:'2-digit',minute:'2-digit'}).format(new Date(at));
const voicePlayers=new WeakMap();
let playingVoice;
const voiceBarCount=40;
const voiceTime=(seconds)=>time(Math.floor(Math.max(0,seconds)));
function voiceSize(bytes){
  if(!Number.isFinite(bytes)||bytes<=0)return '';
  const large=bytes>=1024*1024;
  return new Intl.NumberFormat(prefs.lang==='en'?'en':'fa',{maximumFractionDigits:1}).format(bytes/(large?1024*1024:1024))+' '+(large?'MB':'KB');
}
function makeVoicePlayer(message){
  const node=document.createElement('div'), audio=document.createElement('audio');
  const button=document.createElement('button'), body=document.createElement('div');
  const wave=document.createElement('div'), seek=document.createElement('input'), summary=document.createElement('span');
  node.className='message-voice';node.dir='ltr';
  audio.hidden=true;audio.preload=message.duration?'none':'metadata';
  audio.src='/api/chat-media/'+encodeURIComponent(message.id);
  button.type='button';button.className='voice-play';
  body.className='voice-player-body';wave.className='voice-wave';
  seek.type='range';seek.min='0';seek.step='0.1';seek.value='0';seek.disabled=true;
  summary.className='voice-player-summary';
  const bars=Array.from({length:voiceBarCount},(_,index)=>{
    const bar=document.createElement('i');
    const peak=message.waveform?parseInt(message.waveform[index],36)/35:0.22+((index*17+index*index*3)%23)/42;
    bar.style.setProperty('--peak',String(0.16+.84*peak));
    bar.setAttribute('aria-hidden','true');
    return bar;
  });
  wave.append(...bars,seek);body.append(wave,summary);node.append(button,body,audio);
  let duration=message.duration||0;
  function refresh(){
    if(Number.isFinite(audio.duration)&&audio.duration>0)duration=audio.duration;
    const current=audio.currentTime;
    seek.disabled=duration<=0;seek.max=String(duration);seek.value=String(current);
    seek.setAttribute('aria-label',tr('موقعیت پخش ویس'));
    seek.setAttribute('aria-valuetext',voiceTime(current));
    const label=tr(audio.paused?'پخش ویس':'مکث ویس');
    button.setAttribute('aria-label',label);button.title=label;
    button.innerHTML=icon(audio.paused?'play':'pause');
    const progress=duration?current/duration:0;
    for(const [index,bar] of bars.entries())bar.classList.toggle('played',progress>(index+.5)/bars.length);
    summary.textContent=[
      current>0&&!audio.ended?voiceTime(current)+' / '+(duration?voiceTime(duration):'–:––'):duration?voiceTime(duration):'–:––',
      voiceSize(message.bytes)
    ].filter(Boolean).join(' · ');
  }
  for(const event of ['play','pause','ended','timeupdate','durationchange','loadedmetadata']) audio.addEventListener(event,refresh);
  seek.oninput=()=>{
    if(audio.readyState>0)audio.currentTime=Number(seek.value);
  };
  button.onclick=async()=>{
    if(!audio.paused){audio.pause();return;}
    if(playingVoice&&playingVoice!==audio)playingVoice.pause();
    try{
      playingVoice=audio;
      await audio.play();
    }catch(error){if(error.name!=='AbortError')toast(tr('پخش ویس انجام نشد.'));}
  };
  voicePlayers.set(node,{audio,refresh});
  refresh();
  return node;
}
function labelEditedMarker(marker){
  const label=tr('ویرایش شد');
  marker.title=label;
  marker.setAttribute('aria-label',label);
}
function updateChatLanguage(){
  for(const marker of $('messages').querySelectorAll('.message-edited')) labelEditedMarker(marker);
  for(const node of $('messages').querySelectorAll('.message-voice')) voicePlayers.get(node)?.refresh();
  for(const stamp of $('messages').querySelectorAll('time.message-time')) stamp.textContent=chatTime(stamp.dateTime);
  const empty=$('messages').querySelector('.chat-empty');
  if(empty)empty.textContent=tr('گفت‌وگو را با یک پیام شروع کن.');
  closeMessageMenu();
}
function updateChat(follow=false){
  const messages=$('messages');
  const lastScroll=messages.scrollTop;
  const nearBottom=messages.scrollHeight-messages.clientHeight-lastScroll<32;
  for(const entry of room.messages){
    if(entry.player===membership.player) outgoingChat.delete(entry.clientId);
  }
  const visible=[...room.messages,...[...outgoingChat.values()].filter(entry=>entry.roomId===room.id)];
  const signature=JSON.stringify([room.id,visible.map(entry=>[entry.id,entry.status,entry.text,entry.editedAt,entry.reactions])]);
  if(signature===chatSignature)return;
  chatSignature=signature;
  if(!visible.length){
    const emptyState=document.createElement('p');emptyState.className='chat-empty sub';emptyState.textContent=tr('گفت‌وگو را با یک پیام شروع کن.');
    $('messages').replaceChildren(emptyState);return;
  }
  const existingVoices=new Map([...$('messages').querySelectorAll('.message-voice')].map(node=>[node.closest('.message').dataset.id,node]));
  $('messages').replaceChildren(...visible.map((m,index)=>{
    const line=document.createElement('div'), label=document.createElement('b'), content=document.createElement('div');
    line.dataset.id=m.id;
    const grouped=visible[index-1]?.player===m.player;
    line.className='message'+(m.player===membership.player?' mine':'')+(grouped?' grouped':'');
    label.hidden=grouped||m.player===membership.player;
    content.className='message-content';
    label.dir=content.dir='auto';label.textContent=m.name;
    if(m.media==='audio'){
      line.classList.add('voice-message');
      const player=existingVoices.get(m.id)??makeVoicePlayer(m);
      existingVoices.delete(m.id);
      content.append(player);
    }else if(m.media==='image'){
      const attachment=document.createElement('img');
      attachment.src='/api/chat-media/'+encodeURIComponent(m.id);
      attachment.alt=tr('عکس');attachment.loading='lazy';
      content.append(attachment);
    }else renderMessageText(content,m.text);
    line.append(label);
    if(m.replyTo){
      const original=room.messages.find(entry=>entry.id===m.replyTo);
      const quote=document.createElement(original?'button':'blockquote');
      quote.className='message-quote';quote.dir='auto';quote.textContent=previewMessage(original);
      if(original){
        quote.type='button';
        quote.title=tr('رفتن به پیام اصلی');
        quote.setAttribute('aria-label',quote.title+' · '+quote.textContent);
        quote.onclick=()=>jumpToMessage(original.id);
      }
      line.append(quote);
    }
    line.append(content);
    if(m.sentAt){
      const metadata=document.createElement('div'), stamp=document.createElement('time');
      metadata.className='message-metadata';
      stamp.className='message-time';stamp.dateTime=new Date(m.sentAt).toISOString();
      stamp.textContent=chatTime(m.sentAt);
      if(m.editedAt){
        const marker=document.createElement('span');
        marker.className='message-edited';marker.setAttribute('role','img');
        marker.innerHTML=icon('note');
        labelEditedMarker(marker);
        metadata.append(marker);
      }
      metadata.append(stamp);
      line.append(metadata);
    }
    if(m.sentAt)messageActions(m,m.player===membership.player,line);
    if(m.status==='failed'){
      const status=document.createElement('small');
      status.textContent=tr('ارسال نشد');
      line.append(status);
    }
    return line;
  }));
  for(const player of existingVoices.values())voicePlayers.get(player)?.audio.pause();
  messages.scrollTop=follow||nearBottom?messages.scrollHeight:lastScroll;
}
async function leader(){
  show('رتبه‌بندی','<form id="scoreFilters"><fieldset class="segments" aria-label="نوع بازی">'+segments('mode',{solo:'تک‌نفره',killer:'کیلر',room:'دونفره'},room?'room':active().mode==='killer'?'killer':'solo')+'</fieldset><fieldset class="segments quiet game-levels" aria-label="سطح سختی">'+segments('level',levels,active().level)+'</fieldset></form><div class="score-content"><ol id="scores" class="scores"></ol><div id="scoreEmpty" class="score-empty" role="status" hidden><div class="score-icon">'+icon('trophy')+'</div><strong id="scoreEmptyTitle"></strong><p id="scoreEmptyText" class="sub"></p></div></div><p class="score-rule sub">اول راهنمای کمتر، بعد زمان کوتاه‌تر</p>','leader-sheet');
  let shared=[], error=false, loading=true;
  const form=$('scoreFilters');
  function paint(){
    if(!form.isConnected)return;
    const filters=new FormData(form), mode=filters.get('mode'), list=(mode==='room'?shared:read('scores',[])).filter(s=>s.level===filters.get('level')&&(mode==='room'||(s.variant==='killer')===(mode==='killer'))).sort((a,b)=>a.hints-b.hints||a.seconds-b.seconds).slice(0,20);
    $('scores').replaceChildren(...list.map((s,i)=>{
      const li=document.createElement('li'), name=document.createElement('bdi');
      const rank=document.createElement('span'), info=document.createElement('span');
      rank.className='score-rank';rank.textContent=fa(i+1);
      name.textContent=s.mode==='solo'?tr(s.name):s.name;
      info.className='score-meta';
      const duration=document.createElement('time');
      duration.dir='ltr';duration.textContent=time(s.seconds);
      const hints=document.createElement('span'), resets=document.createElement('span');
      hints.textContent=tr('راهنما')+' '+fa(s.hints);
      resets.textContent=tr('ریست‌ها')+' '+fa(s.resets??0);
      info.append(duration,hints,resets);
      li.append(rank,name,info);
      return li;
    }));
    const busy=mode==='room'&&loading, unavailable=mode==='room'&&error;
    $('scoreEmptyTitle').textContent=tr(busy?'در حال دریافت رتبه‌ها':unavailable?'رتبه‌های دونفره در دسترس نیستند':'هنوز نتیجه‌ای ثبت نشده');
    $('scoreEmptyText').textContent=tr(busy||unavailable?'':'نتیجهٔ اولین جدول حل‌شده در این سطح اینجا می‌آید.');
    $('scoreEmpty').hidden=Boolean(list.length);
    $('scores').hidden=!list.length;
  }
  form.onchange=paint;paint();
  try{shared=await api('/api/scores');}catch{error=true;}finally{loading=false;}paint();
}
function challengeCode(game, record){
  if(game.mode==='killer')return encodeKillerChallenge(game,record);
  return 'SD1-'+Object.keys(levels).indexOf(game.level)+'-'+(record??'x')+'-'+game.givens.join('');
}
function parseChallenge(text){
  if(text.startsWith('SD2-'))return decodeKillerChallenge(text);
  const normalized=text.trim().replace(/[۰-۹٠-٩]/g,d=>String('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩'.indexOf(d)%10));
  const match=/^SD1-([0-5])-(x|[0-9]{1,9})-([0-9]{81})$/i.exec(normalized);
  const digits=match?.[3]??normalized.replace(/[.]/g,'0').replace(/\s/g,'');
  if(!/^[0-9]{81}$/.test(digits)||!digits.includes('0')) return null;
  const givens=Array.from(digits,Number);
  if(givens.filter(Boolean).length<17) return null;
  const answers=solve(givens);
  if(answers.length!==1) return null;
  return {givens,solution:answers[0],level:Object.keys(levels)[Number(match?.[1]??1)],record:match?.[2]&&match[2].toLowerCase()!=='x'?Number(match[2]):null};
}
function openChallenge(code=''){
  show('چالش خصوصی','<form id="challengeForm"><p class="sub">کد چالش، لینک دعوت به چالش یا ۸۱ رقم جدول را وارد کن. برای خانهٔ خالی از صفر استفاده کن.</p><label>کد جدول<input id="challengeCode" dir="ltr" required maxlength="2300"></label><p id="challengeError" class="form-error" role="alert" hidden></p><button class="button primary">شروع چالش</button></form>','setup-sheet');
  $('challengeCode').value=code;
  if(solo.started&&!code){
    const button=document.createElement('button');button.type='button';button.className='button secondary';button.textContent=tr('کد این جدول');
    button.onclick=()=>shareChallenge(solo,solo.finished?solo.seconds:null);
    $('challengeForm').append(button);
  }
  const form=$('challengeForm');
  form.onsubmit=async event=>{
    event.preventDefault();
    const button=event.submitter;
    const errorBox=$('challengeError');
    errorBox.hidden=true;
    let value=$('challengeCode').value.trim();
    try{value=new URL(value).searchParams.get('challenge')??value;}catch{}
    if(/^[a-z0-9]{5}$/i.test(value)){
      button.disabled=true;
      try{value=(await api('/api/challenges/'+value.toUpperCase())).payload;}
      catch(error){
        errorBox.textContent=tr(error.message==='اتاق و چت به سرور بازی نیاز دارند.'?'ساخت یا باز کردن کد کوتاه به سرور بازی نیاز دارد.':error.message);
        errorBox.hidden=false;
        return;
      }finally{button.disabled=false;}
      if(!$('dialog').open||$('challengeForm')!==form) return;
    }
    const challenge=parseChallenge(value);
    if(!challenge){
      $('challengeError').textContent=tr('کد باید یک جدول سودوکوی معتبر و تک‌جواب بسازد.');
      $('challengeError').hidden=false;
      return;
    }
    const url=new URL(location.href);url.searchParams.delete('challenge');history.replaceState(null,'',url);
    fresh(challenge.level,challenge,challenge.mode);close();render();cells[selected].focus();
  };
}
async function shareChallenge(game,record){
  show('اشتراک چالش','<div id="shortShare" class="invite-sheet"><p role="status">در حال ساخت کد چالش…</p></div>','setup-sheet');
  const panel=$('shortShare');
  try{
    const {code}=await api('/api/challenges',{payload:challengeCode(game,record)});
    if(!$('dialog').open||$('shortShare')!==panel) return;
    const url=new URL(location.href);url.search='';url.searchParams.set('challenge',code);
    panel.innerHTML='<input id="shareCode" class="share-code" readonly dir="ltr" aria-label="کد جدول"><button id="copyChallengeCode" class="button primary">کپی کد</button><button id="copyChallengeLink" class="button secondary">کپی لینک</button>';
    translate(panel);
    const field=$('shareCode');
    field.value=code;
    field.onclick=()=>field.select();
    const copyValue=async(button,value,label)=>{
      try{await navigator.clipboard.writeText(value);}
      catch{
        const previous=field.value;
        field.value=value;field.select();
        const copied=document.execCommand('copy');
        field.value=previous;
        if(!copied) return;
      }
      button.textContent=tr(label);
    };
    $('copyChallengeCode').onclick=event=>copyValue(event.currentTarget,code,'کد کپی شد');
    $('copyChallengeLink').onclick=event=>copyValue(event.currentTarget,url.href,'لینک کپی شد');
  }catch(error){
    panel.firstElementChild.textContent=tr(error.message==='اتاق و چت به سرور بازی نیاز دارند.'?'ساخت یا باز کردن کد کوتاه به سرور بازی نیاز دارد.':error.message);
  }
}
$('importBoard').onclick=()=>openChallenge();
$('reset').onclick=()=>{
  show('ریست جدول؟','<p class="sub">'+tr(room?'عددها و یادداشت‌های هر دو بازیکن پاک می‌شوند و زمان از صفر شروع می‌شود.':'عددها و یادداشت‌ها پاک می‌شوند و زمان از صفر شروع می‌شود.')+'</p><div class="dialog-buttons"><button id="cancelReset" class="button secondary" autofocus>انصراف</button><button id="confirmReset" class="button primary">ریست جدول</button></div>','setup-sheet');
  $('cancelReset').onclick=close;
  $('confirmReset').onclick=()=>{
    close();
    if(room){move({type:'reset'});return;}
    solo.board=newBoard(solo.givens);solo.history=[];solo.seconds=0;solo.resets=(solo.resets??0)+1;solo.finished=false;solo.paused=false;
    notes=false;selected=solo.givens.indexOf(0);tick=Date.now();clearHint();persist();render();cells[selected].focus();
  };
};
$('lang').onclick=()=>{
  prefs.lang=prefs.lang==='en'?'fa':'en';
  setPrefs();translate(document.body);clearHint();
  if(room)updateChatLanguage();
  for(const [i,key] of Array.from($('keys').children).entries()) key.textContent=fa(i+1);
  render();
};
$('new').onclick=newDialog;$('room').onclick=()=>roomDialog();$('leader').onclick=leader;
$('theme').onclick=()=>{prefs.theme=prefs.theme==='dark'?'light':'dark';setPrefs();};
$('sound').onclick=()=>{prefs.mute=!prefs.mute;setPrefs();sound('set');};
$('pause').onclick=$('resume').onclick=pause;
$('invite').onclick=invite;
function confirmLeaveRoom(){
  if(!room)return;
  show('خروج از اتاق؟','<p class="sub">از بازی دونفره خارج می‌شوی و به صفحهٔ بازی تکی برمی‌گردی.</p><div class="dialog-buttons"><button id="stayInRoom" class="button secondary" autofocus>ماندن در اتاق</button><button id="confirmExit" class="button primary">خروج از اتاق</button></div>','setup-sheet');
  $('stayInRoom').onclick=close;
  $('confirmExit').onclick=()=>{close();leave();};
}
$('exit').onclick=confirmLeaveRoom;
document.querySelector('.brand').onclick=event=>{
  if(!room)return;
  event.preventDefault();
  confirmLeaveRoom();
};
$('notes').onclick=()=>{notes=!notes;render();};$('erase').onclick=()=>edit(0);
$('undo').onclick=()=>{
  clearHint();if(room){move({type:'undo'});return;}
  const previous=solo.history.pop();if(!previous)return;
  solo.board.values[previous.i]=previous.n;solo.board.notes[previous.i]=previous.notes;
  selected=previous.i;persist();render();
};
$('hint').onclick=async()=>{
  const game=active(), i=selected, board=game.board.values.join('');
  clearHint();
  const next=room?await move({type:'hint',i}):hint(game.board.values,game.givens,i,game.cages);
  if(!next||game.id!==active().id||selected!==i||active().board.values.join('')!==board) return;
  if(!room&&next.n){solo.hints++;persist();}
  currentHint={...next,i,board};
  $('hintText').textContent=tr(next.reason);$('hintBox').hidden=false;$('reveal').hidden=!next.n;
};
$('reveal').onclick=()=>{
  if(currentHint?.n&&selected===currentHint.i&&active().board.values.join('')===currentHint.board) edit(currentHint.n,true);
};
let voiceRecorder=null, askingMic=false, voiceDraft=null, voiceUrl=null, voiceTick=null, voiceDraftDuration=0;
function discardVoice(){
  if(voiceRecorder?.state==='recording'){
    voiceRecorder.discarded=true;
    voiceRecorder.stop();
  }
  clearInterval(voiceTick);
  voiceDraft=null;
  $('voiceAudio').removeAttribute('src');$('voiceAudio').load();
  if(voiceUrl){URL.revokeObjectURL(voiceUrl);voiceUrl=null;}
  $('voiceTray').hidden=$('voiceRecording').hidden=$('voiceReview').hidden=true;
}
$('partnerCursor').onclick=()=>{
  prefs.partnerCursor=prefs.partnerCursor===false;
  save('prefs',prefs);
  render();
};
$('voiceStop').onclick=()=>{if(voiceRecorder?.state==='recording')voiceRecorder.stop();};
$('voiceDiscard').onclick=discardVoice;
$('voiceSend').onclick=async()=>{
  const draft=voiceDraft, button=$('voiceSend');
  if(!draft||button.disabled)return;
  button.disabled=true;
  try{if(await sendAttachment(draft,voiceDraftDuration)&&voiceDraft===draft)discardVoice();}
  finally{button.disabled=false;}
};

function setAttachMenu(open){
  $('attachMenu').hidden=!open;
  $('attachToggle').setAttribute('aria-expanded',String(open));
}
function mediaStatus(message=''){
  $('mediaStatus').textContent=tr(message);
  $('mediaStatus').hidden=!message;
}
async function measureVoice(file){
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context)return null;
  let decoder,timer;
  try{
    decoder=new Context();
    const decode=file.arrayBuffer().then(buffer=>decoder.decodeAudioData(buffer));
    const buffer=await Promise.race([decode,new Promise(resolve=>{timer=setTimeout(()=>resolve(null),1200);})]);
    if(!buffer)return null;
    const samples=buffer.getChannelData(0);
    const peaks=Array.from({length:voiceBarCount},(_,index)=>{
      const start=Math.floor(samples.length*index/voiceBarCount);
      const end=Math.floor(samples.length*(index+1)/voiceBarCount);
      let peak=0;
      for(let i=start;i<end;i+=Math.max(1,Math.floor((end-start)/200)))peak=Math.max(peak,Math.abs(samples[i]));
      return peak;
    });
    const maximum=Math.max(.001,...peaks);
    return {duration:buffer.duration,waveform:peaks.map(peak=>Math.round(Math.sqrt(peak/maximum)*35).toString(36)).join('')};
  }catch{return null;}
  finally{clearTimeout(timer);decoder?.close().catch(()=>{});}
}
async function sendAttachment(file,voiceDuration=0){
  if(!connected||!room){toast('برای ارسال فایل صبر کن تا اتصال اتاق برقرار شود.');return false;}
  if(!file.size){toast('فایل خالی است.');return false;}
  if(file.size>5*1024*1024){toast('حداکثر حجم فایل ۵ مگابایت است.');return false;}
  const current=membership, id=room.id;
  mediaStatus('در حال ارسال فایل…');
  try{
    const reply=chatContext?.mode==='reply'?chatContext.id:null;
    const params=new URLSearchParams();
    if(reply)params.set('replyTo',reply);
    const type=file.type.split(';')[0];
    if(type.startsWith('audio/')){
      const measured=await measureVoice(file);
      if(membership!==current)return false;
      const duration=measured?.duration||voiceDuration;
      if(duration>0)params.set('duration',duration.toFixed(2));
      if(measured)params.set('waveform',measured.waveform);
    }
    const signal=AbortSignal.timeout(20000);
    const res=await fetch('/api/rooms/'+id+'/media?'+params,{method:'POST',headers:{Authorization:current.token,'Content-Type':type},body:file,signal});
    if(!res.ok){
      const result=await res.json().catch(()=>null);
      throw Error(result?.error||(prefs.lang==='en'?'Upload failed':'ارسال فایل ناموفق بود')+' (HTTP '+res.status+')');
    }
    if(membership===current&&reply&&chatContext?.id===reply)setChatContext(null);
    return true;
  }catch(error){
    if(membership===current){
      const message=error.name==='TimeoutError'?'ارسال فایل طول کشید. دوباره امتحان کن.':
        error instanceof TypeError?'ارتباط با سرور هنگام ارسال فایل قطع شد. دوباره امتحان کن.':error.message;
      toast(message);
    }
    return false;
  }finally{if(membership===current)mediaStatus();}
}
$('attachToggle').onclick=()=>{
  setEmojiPicker(false);
  setAttachMenu($('attachMenu').hidden);
};
document.addEventListener('click',event=>{if(!event.target.closest('.attach-wrap'))setAttachMenu(false);});
$('photoPick').onclick=()=>{setAttachMenu(false);$('photoInput').click();};
$('photoInput').onchange=event=>{
  const file=event.target.files[0];
  event.target.value='';
  if(file)sendAttachment(file);
};
$('voicePick').onclick=async()=>{
  setAttachMenu(false);
  if(voiceRecorder||voiceDraft||askingMic||!connected||!room)return;
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){toast('برای ضبط ویس دسترسی میکروفون و HTTPS لازم است.');return;}
  const current=membership;
  let microphone;
  askingMic=true;
  try{
    microphone=await navigator.mediaDevices.getUserMedia({audio:true});
    if(membership!==current){microphone.getTracks().forEach(track=>track.stop());return;}
    const mimeType=['audio/webm','audio/mp4','audio/ogg'].find(type=>MediaRecorder.isTypeSupported(type));
    const recorder=new MediaRecorder(microphone,mimeType?{mimeType}:undefined);
    const parts=[];
    recorder.ondataavailable=event=>{if(event.data.size)parts.push(event.data);};
    recorder.onstop=()=>{
      clearInterval(voiceTick);
      microphone.getTracks().forEach(track=>track.stop());
      voiceRecorder=null;
      $('voiceRecording').hidden=true;
      if(membership!==current||recorder.discarded||!parts.length){$('voiceTray').hidden=true;return;}
      voiceDraft=new Blob(parts,{type:recorder.mimeType});
      voiceDraftDuration=(performance.now()-began)/1000;
      voiceUrl=URL.createObjectURL(voiceDraft);
      $('voiceAudio').src=voiceUrl;
      $('voiceReview').hidden=false;
    };
    recorder.start();
    voiceRecorder=recorder;
    $('voiceTray').hidden=$('voiceRecording').hidden=false;
    const began=performance.now();
    const update=()=>{
      const seconds=Math.min(60,(performance.now()-began)/1000);
      $('voiceTime').textContent=time(Math.floor(seconds));
      $('voiceProgress').value=seconds;
      if(seconds>=60&&recorder.state==='recording')recorder.stop();
    };
    update();voiceTick=setInterval(update,100);
  }catch{
    microphone?.getTracks().forEach(track=>track.stop());
    if(membership===current)toast('ضبط ویس انجام نشد.');
  }finally{askingMic=false;}
};
function setEmojiPicker(open){
  $('emojiPicker').hidden=!open;
  $('emojiToggle').setAttribute('aria-expanded',String(open));
}
function fitEmojiPanel(panel,anchor){
  if(panel.hidden)return;
  const box=anchor.getBoundingClientRect();
  const width=panel.offsetWidth,height=panel.offsetHeight;
  const below=box.bottom+7, above=box.top-height-7;
  panel.style.left=Math.max(8,Math.min(box.left,innerWidth-width-8))+'px';
  panel.style.top=Math.max(8,Math.min(above>=8?above:below,innerHeight-height-8))+'px';
}
const emojiAliases={
  '🙏🏻':'تشکر ممنون خواهش دعا لطفا thanks please pray',
  '🤔':'فکر تأمل تامل مطمئن thinking hmm',
  '👀':'چشم نگاه ببین eyes look watching',
  '😂':'اشک خنده joy face with tears',
  '🤣':'خنده قهقهه lol laugh rofl',
  '😍':'چشم‌قلبی عاشق heart eyes',
  '🧐':'تک‌چشم ذره‌بین monocle',
  '🤓':'خرخون عینک nerd',
  '😎':'خفن عینک آفتابی cool',
  '😏':'پوزخند smirk',
  '😒':'بی‌حوصله unamused',
  '😞':'ناامید disappointed',
  '😔':'غمگین ناراحت sad',
  '☹️':'اخم ناراحت frown',
  '😭':'گریه اشک cry sob',
  '😤':'حرص بخار steam',
  '🤬':'فحش عصبانی swear angry',
  '👏🏻':'دست‌زدن تشویق clap',
  '🤝':'دست‌دادن توافق handshake',
  '👍🏻':'لایک تایید like thumbs up',
  '👎🏻':'دیسلایک مخالف dislike thumbs down',
  '👊🏻':'مشت fist',
  '👆🏻':'بالا اشاره up',
  '👇🏻':'پایین اشاره down',
  '👋🏻':'سلام خداحافظ wave',
  '💪🏻':'بازو قوی muscle',
  '💋':'بوس لب kiss',
  '🤦🏻‍♂️':'دست روی صورت دست به پیشانی facepalm palm',
  '🤦🏻‍♀️':'دست روی صورت دست به پیشانی facepalm palm',
  '❤️':'قلب عشق heart love',
  '💔':'قلب‌شکسته broken heart',
  '🔥':'آتش اتیش fire flame'
};
const normalizeEmojiQuery=value=>value.toLowerCase().replace(/[-_‌]/g,' ').replace(/ي/g,'ی').replace(/ك/g,'ک').trim();
const chatInput=$('chatInput');
const emojiSuggestions=$('emojiSuggestions');
let emojiMatch, suggestionIndex=0;
function closeEmojiSuggestions(){
  emojiMatch=null;emojiSuggestions.hidden=true;
  chatInput.setAttribute('aria-expanded','false');
  chatInput.removeAttribute('aria-activedescendant');
}
function highlightEmojiSuggestion(index){
  suggestionIndex=index;
  for(const [i,option] of [...emojiSuggestions.children].entries())option.setAttribute('aria-selected',String(i===index));
  chatInput.setAttribute('aria-activedescendant',emojiSuggestions.children[index].id);
}
function applyEmojiSuggestion(emoji){
  if(!emojiMatch)return;
  const {start,end}=emojiMatch;
  if(chatInput.value.length-(end-start)+emoji.length>chatInput.maxLength)return;
  chatInput.setRangeText(emoji,start,end,'end');
  closeEmojiSuggestions();
  chatInput.focus();
}
function updateEmojiSuggestions(){
  const end=chatInput.selectionStart;
  const token=chatInput.value.slice(0,end).match(/(?:^|\s):([\p{L}\p{M}_‌-]*)$/u);
  if(!token||chatInput.disabled||end!==chatInput.selectionEnd){closeEmojiSuggestions();return;}
  const query=normalizeEmojiQuery(token[1]);
  const rows=chatEmoji.map(([emoji,,name])=>{
    const alias=emojiAliases[emoji]||'';
    const words=normalizeEmojiQuery(alias+' '+name).split(/\s+/);
    const rank=query?(words[0]?.startsWith(query)?0:words.some(word=>word.startsWith(query))?1:2):0;
    return {emoji,name,label:prefs.lang==='en'?name:alias.split(' ').find(word=>/[آ-ی]/.test(word))||name,rank};
  }).filter(row=>row.rank<2).sort((a,b)=>a.rank-b.rank).slice(0,5);
  if(!rows.length){closeEmojiSuggestions();return;}
  emojiMatch={start:end-token[1].length-1,end,rows};
  emojiSuggestions.replaceChildren(...rows.map(({emoji,label},index)=>{
    const option=document.createElement('button');
    option.className='emoji-suggestion';
    option.id='emoji-option-'+index;
    option.type='button';option.tabIndex=-1;option.setAttribute('role','option');
    putEmoji(option,emoji);
    const caption=document.createElement('bdi');caption.textContent=label;option.append(caption);
    option.onpointerdown=event=>event.preventDefault();
    option.onclick=()=>applyEmojiSuggestion(emoji);
    return option;
  }));
  emojiSuggestions.hidden=false;
  chatInput.setAttribute('aria-expanded','true');
  highlightEmojiSuggestion(0);
  fitEmojiPanel(emojiSuggestions,chatInput);
}
chatInput.addEventListener('input',event=>{if(!event.isComposing)updateEmojiSuggestions();});
chatInput.addEventListener('compositionend',updateEmojiSuggestions);
chatInput.addEventListener('blur',closeEmojiSuggestions);
chatInput.addEventListener('keydown',event=>{
  if(!emojiMatch||event.isComposing)return;
  if(event.key==='Escape'){
    event.preventDefault();event.stopPropagation();closeEmojiSuggestions();
  }else if(event.key==='ArrowDown'||event.key==='ArrowUp'){
    event.preventDefault();
    const length=emojiMatch.rows.length;
    highlightEmojiSuggestion((suggestionIndex+(event.key==='ArrowDown'?1:-1)+length)%length);
  }else if(event.key==='Enter'||event.key==='Tab'&&!event.shiftKey){
    event.preventDefault();
    applyEmojiSuggestion(emojiMatch.rows[suggestionIndex].emoji);
  }else if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key))closeEmojiSuggestions();
});
window.addEventListener('resize',()=>fitEmojiPanel(emojiSuggestions,chatInput));
window.addEventListener('scroll',()=>fitEmojiPanel(emojiSuggestions,chatInput),{passive:true});
function fillEmojiPicker(panel,choose){
  const grid=document.createElement('div'), filters=document.createElement('div');
  const search=document.createElement('input');
  search.type='search';search.placeholder=prefs.lang==='en'?'Search emoji':'جست‌وجوی ایموجی';
  search.setAttribute('aria-label',tr('جست‌وجوی ایموجی'));search.autocomplete='off';
  grid.className='emoji-grid';filters.className='emoji-filters';filters.append(search);
  panel.classList.add('full-emoji-panel');panel.replaceChildren(filters,grid);
  function renderEmoji(){
    const query=normalizeEmojiQuery(search.value);
    const matches=query?chatEmoji.filter(([emoji,,name])=>{
      const searchable=normalizeEmojiQuery(name+' '+(emojiAliases[emoji]??''));
      return emoji.includes(query)||query.split(/\s+/).every(word=>searchable.includes(word));
    }):chatEmoji;
    const fragment=document.createDocumentFragment();
    for(const [emoji,,name] of matches){
      const button=document.createElement('button');
      button.type='button';button.title=name;button.setAttribute('aria-label',name);
      putEmoji(button,emoji);
      button.onclick=()=>choose(emoji);
      fragment.append(button);
    }
    if(!matches.length){
      const empty=document.createElement('p');empty.className='emoji-empty';
      empty.textContent=prefs.lang==='en'?'No emoji found':'ایموجی پیدا نشد';
      fragment.append(empty);
    }
    grid.replaceChildren(fragment);grid.scrollTop=0;
  }
  search.oninput=renderEmoji;renderEmoji();
}
function insertChatEmoji(emoji){
  const input=$('chatInput');
  const start=input.selectionStart??input.value.length;
  const end=input.selectionEnd??start;
  if(input.value.length-end+start+emoji.length<=input.maxLength)input.setRangeText(emoji,start,end,'end');
  setEmojiPicker(false);closeEmojiSuggestions();input.focus();
}
$('emojiToggle').onclick=()=>{
  setAttachMenu(false);
  const open=$('emojiPicker').hidden;
  setEmojiPicker(open);
  if(open){
    const panel=$('emojiPicker');
    fillEmojiPicker(panel,insertChatEmoji);
    fitEmojiPanel(panel,$('emojiToggle'));
  }
};
document.addEventListener('click',event=>{if(!event.target.closest('.emoji-wrap'))setEmojiPicker(false);});
window.addEventListener('resize',()=>fitEmojiPanel($('emojiPicker'),$('emojiToggle')));
window.addEventListener('scroll',()=>fitEmojiPanel($('emojiPicker'),$('emojiToggle')),{passive:true});
$('chatForm').onsubmit=async event=>{
  event.preventDefault();
  closeEmojiSuggestions();
  const input=$('chatInput'), message=input.value.trim();
  if(!message||!connected||!room||outgoingChat.size>=100)return;
  const context=chatContext;
  if(context?.mode==='edit'){
    if(await chatAction({type:'chat-edit',messageId:context.id,message})&&chatContext===context){
      setChatContext(null);if(input.value.trim()===message)input.value='';
    }
    return;
  }
  const replyTo=context?.id;
  setChatContext(null);
  const roomId=room.id, current=membership;
  const id=typeof crypto.randomUUID==='function'?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(16)).join('-');
  const pending={id,roomId,player:current.player,name:room.players.find(player=>player.id===current.player)?.name,text:message,status:'pending',replyTo};
  outgoingChat.set(id,pending);
  input.value='';setEmojiPicker(false);updateChat(true);
  try{
    await api('/api/rooms/'+roomId+'/move',{type:'chat',message,clientId:id,replyTo},current.token);
    if(membership===current&&outgoingChat.has(id)){
      // The room event confirms delivery and replaces this local bubble.
      pending.status=null;
      updateChat();
    }
  }catch(error){
    if(membership===current&&outgoingChat.has(id)){
      pending.status='failed';
      if(!input.value)input.value=message;
      updateChat();
      outgoingChat.delete(id);
      toast(error.message);
    }
  }
};
let spaceHeld=false, spaceUsed=false;
function clearSpaceShortcut(){
  spaceHeld=false;
  spaceUsed=false;
}
window.addEventListener('blur',clearSpaceShortcut);
document.addEventListener('visibilitychange',clearSpaceShortcut);
document.addEventListener('keyup',event=>{
  if(event.code!=='Space')return;
  if(spaceUsed)event.preventDefault();
  clearSpaceShortcut();
});
document.addEventListener('pointerdown',event=>{
  if(selected>=0&&!$('dialog').open&&!event.target.closest('.board-wrap,#tools'))select(-1);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('dialog').open&&selected>=0)select(-1);
  if(e.key==='Escape'&&!$('emojiPicker').hidden){setEmojiPicker(false);$('emojiToggle').focus();return;}
  if($('dialog').open||e.isComposing||e.altKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable]')||(!room&&(!solo.started||solo.paused)))return;
  if(e.code==='Space'&&!e.ctrlKey){
    spaceHeld=true;
    if(!e.target.closest('button:not(.cell),a'))e.preventDefault();
    return;
  }
  const i=selected, col=i%9, arrows={ArrowUp:i>=9?i-9:i,ArrowDown:i<72?i+9:i,ArrowLeft:col?i-1:i,ArrowRight:col<8?i+1:i};
  const localized='۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩';
  const position=e.key.length===1?localized.indexOf(e.key):-1;
  const digit=position>=0?position%10:/^[0-9]$/.test(e.key)?Number(e.key):null;
  if(spaceHeld||e.ctrlKey){
    const noteDigit=digit??Number(/^(?:Digit|Numpad)([1-9])$/.exec(e.code)?.[1]);
    if(noteDigit>=1&&noteDigit<=9){
      e.preventDefault();
      spaceUsed=spaceHeld;
      if(!e.repeat)edit(noteDigit,false,true);
    }
    return;
  }
  if(e.key in arrows){e.preventDefault();select(selected===-1?(active().givens.indexOf(0)+81)%81:arrows[e.key]);cells[selected]?.focus();return;}
  if(digit!==null||['Backspace','Delete'].includes(e.key)){e.preventDefault();edit(digit??0);}
});
let tick=Date.now();
if(solo.started&&!solo.finished)solo.paused=true;
selected=solo.givens.indexOf(0);
$('chooseGame').onclick=newDialog;
$('daily').onclick=dailyDialog;
setPrefs();translate(document.body);render();
setInterval(()=>{
  const now=Date.now(), elapsed=Math.floor((now-tick)/1000);
  if(elapsed<1)return;
  tick+=elapsed*1000;
  if(!room&&solo.started&&!solo.paused&&!solo.finished&&!document.hidden){solo.seconds+=elapsed;persist();}
  updateClock();
},250);
document.addEventListener('visibilitychange',()=>{tick=Date.now();});
const incomingChallenge=new URL(location.href).searchParams.get('challenge');
if(incomingChallenge&&!inviteId)openChallenge(incomingChallenge);
const transferKey=new URLSearchParams(location.hash.slice(1)).get('resume');
if(inviteId&&transferKey){
  const cleanUrl=new URL(location.href);cleanUrl.hash='';history.replaceState(null,'',cleanUrl);
  api('/api/rooms/'+encodeURIComponent(inviteId)+'/resume',{},transferKey)
    .then(data=>enter(data.room.id,data)).catch(()=>{toast('لینک ادامه معتبر نیست یا اتاق دیگر در دسترس نیست.');roomDialog(inviteId);});
}else if(inviteId){
  let existing;
  try{existing=JSON.parse(sessionStorage.getItem('room-'+inviteId));}catch{}
  existing??=read('room-'+inviteId,null);
  roomDialog(inviteId,existing);
}
