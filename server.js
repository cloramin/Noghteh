import {chatEmoji} from './public/assets/emoji/chat-emoji.js';
import http from 'node:http';
import {randomInt,randomUUID} from 'node:crypto';
import {appendFileSync,closeSync,openSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {readFile} from 'node:fs/promises';
import {levels,puzzle,newBoard,change,completed,hint,solve,decodeKillerChallenge} from './public/engine.js';

const rooms=new Map(), roomInvites=new Map(), scores=[];
const attachments=new Map();
const validReactions=new Set(chatEmoji.map(([emoji])=>emoji));
let attachmentBytes=0;
const mediaLimit=5*1024*1024;
const mediaTypes=new Set(['image/jpeg','image/png','image/webp','image/gif','audio/webm','audio/ogg','audio/mp4']);
function removeAttachment(id){
  const media=attachments.get(id);
  if(media){attachmentBytes-=media.data.length;attachments.delete(id);}
}
function addMessage(room,entry){
  room.messages.push({...entry,sentAt:Date.now(),reactions:{}});
  if(room.messages.length>100)removeAttachment(room.messages.shift().id);
}
const challengeAlphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function selectChallengeFile(){
  const configured=process.env.NOGHTEH_CHALLENGE_FILE;
  const preferred=configured||new URL('./challenges.jsonl',import.meta.url);
  try{
    closeSync(openSync(preferred,'a'));
    return preferred;
  }catch(error){
    if(configured||!['EACCES','EPERM','EROFS'].includes(error.code))throw error;
    const fallback=join(tmpdir(),'noghteh-challenges.jsonl');
    closeSync(openSync(fallback,'a'));
    console.warn('Challenge storage: using the temporary directory because the app directory is read-only.');
    return fallback;
  }
}
const challengeFile=selectChallengeFile();
const challenges=new Map(), challengeCodes=new Map();
try{
  for(const line of readFileSync(challengeFile,'utf8').split(/\r?\n/)){
    if(!line.trim()) continue;
    const {code,payload}=JSON.parse(line);
    challenges.set(code,payload);
    challengeCodes.set(payload,code);
  }
}catch(error){
  if(error.code!=='ENOENT') throw error;
}
const files={'/':'index.html','/app.js':'app.js','/assets/emoji/chat-emoji.js':'assets/emoji/chat-emoji.js','/engine.js':'engine.js','/style.css':'style.css','/font-500.woff2':'font-500.woff2','/font-700.woff2':'font-700.woff2','/font-900.woff2':'font-900.woff2'};
for(const [,name] of chatEmoji)files['/assets/emoji/'+name]='assets/emoji/'+name;
const types={png:'image/png',html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',woff2:'font/woff2'};
const json=(res,value,status=200)=>res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}).end(JSON.stringify(value));
async function body(req){
  let raw='';
  for await(const part of req){raw+=part;if(raw.length>4096) throw Error('درخواست بیش از حد طولانی است.');}
  return JSON.parse(raw||'{}');
}
const clean=(value,max)=>typeof value==='string'?value.trim().slice(0,max):'';
const token=()=>randomUUID();
function view(room){
  const {solution, members, listeners, history, ...publicRoom}=room;
  return {...publicRoom,players:members.map(({name,cell,last,online},id)=>({name,cell,last,online,id}))};
}
function send(room){
  const event='data: '+JSON.stringify(view(room))+'\n\n';
  for(const stream of room.listeners) stream.write(event);
}
function addScore(entry){
  scores.push(entry);
  scores.sort((a,b)=>a.hints-b.hints||a.seconds-b.seconds);
  if(scores.length>300) scores.length=300;
}
const fail=(res,message,status=400)=>json(res,{error:message},status);
const server=http.createServer(async(req,res)=>{
  try{
    const path=new URL(req.url,'http://localhost').pathname;
    if(req.method==='POST' && path==='/api/challenges'){
      const {payload}=await body(req);
      const killer=typeof payload==='string'&&payload.startsWith('SD2-');
      if(typeof payload!=='string'||(!killer&&!/^SD1-[0-5]-(x|[0-9]{1,9})-[0-9]{81}$/.test(payload))){
        return fail(res,'کد جدول معتبر نیست.');
      }
      const existing=challengeCodes.get(payload);
      if(existing) return json(res,{code:existing});
      const givens=killer?null:Array.from(payload.split('-').at(-1),Number);
      const valid=killer?Boolean(decodeKillerChallenge(payload)):givens.includes(0)&&givens.filter(Boolean).length>=17&&solve(givens).length===1;
      if(!valid){
        return fail(res,'کد باید یک جدول سودوکوی معتبر و تک‌جواب بسازد.');
      }
      if(challenges.size>=100000) return fail(res,'ظرفیت سرور پر است.',503);
      let code;
      do{
        code=Array.from({length:5},()=>challengeAlphabet[randomInt(challengeAlphabet.length)]).join('');
      }while(challenges.has(code)||!/[A-Z]/.test(code)||!/[2-9]/.test(code));
      try{
        appendFileSync(challengeFile,JSON.stringify({code,payload})+'\n','utf8');
      }catch(error){
        console.error('Challenge storage write failed:',error.code??error.name);
        return fail(res,'ذخیرهٔ کد چالش روی سرور ممکن نیست.',503);
      }
      challenges.set(code,payload);
      challengeCodes.set(payload,code);
      return json(res,{code},201);
    }
    const challengeMatch=/^\/api\/challenges\/([A-Z0-9]{5})$/i.exec(path);
    if(req.method==='GET'&&challengeMatch){
      const payload=challenges.get(challengeMatch[1].toUpperCase());
      if(!payload) return fail(res,'این کد چالش پیدا نشد.',404);
      return json(res,{payload});
    }
    const mediaPath=/^\/api\/chat-media\/([a-f0-9-]+)$/.exec(path);
    if(req.method==='GET'&&mediaPath){
      const media=attachments.get(mediaPath[1]);
      if(!media)return fail(res,'فایل در دسترس نیست.',404);
      const download=new URL(req.url,'http://localhost').searchParams.has('download');
      const ext=media.type==='image/jpeg'?'jpg':media.type.split('/')[1];
      const headers={'Content-Type':media.type,'Content-Length':media.data.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
      if(download)headers['Content-Disposition']='attachment; filename="noghteh-'+mediaPath[1].slice(0,8)+'.'+ext+'"';
      return res.writeHead(200,headers).end(media.data);
    }
    if(req.method==='GET' && path==='/api/scores') return json(res,scores);
    if(req.method==='GET' && Object.hasOwn(files,path)){
      const file=files[path];
      return res.writeHead(200,{'Content-Type':types[file.split('.').pop()]}).end(await readFile(new URL('./public/'+file,import.meta.url)));
    }
    if(req.method==='POST' && path==='/api/rooms'){
      const input=await body(req), name=clean(input.name,30), level=Object.hasOwn(levels,input.level)?input.level:'medium';
      if(!name) return fail(res,'نامت را وارد کن.');
      if(rooms.size>=200) return fail(res,'ظرفیت سرور پر است.',503);
      const {givens,solution}=puzzle(level), id=token();
      let inviteCode;
      do{inviteCode=Array.from({length:7},()=>challengeAlphabet[randomInt(challengeAlphabet.length)]).join('');}while(roomInvites.has(inviteCode));
      const room={id,inviteCode,givens,solution,level,board:newBoard(givens),members:[],listeners:new Set(),history:[],messages:[],started:0,finished:0,touched:Date.now(),hints:0,resets:0,last:null};
      const member={name,token:token(),cell:-1,last:-1,online:false,connections:0,claimUntil:Date.now()+8000};
      room.members.push(member);rooms.set(id,room);roomInvites.set(inviteCode,id);
      return json(res,{token:member.token,player:0,room:view(room)});
    }
    const match=/^\/api\/rooms\/([a-z0-9-]+)\/(join|resume|events|move|media)$/i.exec(path);
    if(!match) return fail(res,'مسیر پیدا نشد.',404);
    const room=rooms.get(match[1])||(['join','resume'].includes(match[2])?rooms.get(roomInvites.get(match[1].toUpperCase())):undefined);
    if(!room) return fail(res,'اتاق دیگر در دسترس نیست.',404);
    const action=match[2];
    if(action==='join'&&req.method==='POST'){
      const name=clean((await body(req)).name,30);
      if(!name) return fail(res,'نامت را وارد کن.');
      const existingMember=room.members.find(member=>member.name.normalize('NFKC').toLowerCase()===name.normalize('NFKC').toLowerCase());
      if(existingMember){
        if(existingMember.connections>0||existingMember.claimUntil>Date.now()){
          return fail(res,'این بازیکن هنوز وصل است یا دارد وصل می‌شود. بعد از قطع اتصال، دوباره امتحان کن.',409);
        }
        existingMember.token=token();
        existingMember.cell=-1;
        existingMember.claimUntil=Date.now()+8000;
        room.touched=Date.now();
        return json(res,{token:existingMember.token,player:room.members.indexOf(existingMember),room:view(room)});
      }
      if(room.members.length>=2) return fail(res,'این اتاق دو نفر دارد.',409);
      const member={name,token:token(),cell:-1,last:-1,online:false,connections:0,claimUntil:Date.now()+8000};
      room.members.push(member);room.started=room.touched=Date.now();send(room);
      return json(res,{token:member.token,player:1,room:view(room)});
    }
    const key=action==='events'?new URL(req.url,'http://localhost').searchParams.get('key'):req.headers.authorization;
    const player=room.members.findIndex(m=>m.token===key), member=room.members[player];
    if(!member) return fail(res,'دسترسی به اتاق تأیید نشد.',403);
    room.touched=Date.now();
    if(action==='resume'&&req.method==='POST')return json(res,{token:member.token,player,room:view(room)});
    if(action==='events'&&req.method==='GET'){
      res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache, no-transform','X-Accel-Buffering':'no'});
      room.listeners.add(res);member.connections++;member.online=true;member.claimUntil=0;send(room);
      const pulse=setInterval(()=>res.write(': pulse\n\n'),15000);
      res.on('close',()=>{clearInterval(pulse);room.listeners.delete(res);member.online=--member.connections>0;room.touched=Date.now();send(room);});
      return;
    }
    if(action==='media'&&req.method==='POST'){
      const type=(req.headers['content-type']||'').split(';')[0];
      if(!mediaTypes.has(type))return fail(res,'فرمت فایل پشتیبانی نمی‌شود.',415);
      if(Number(req.headers['content-length'])>mediaLimit)return fail(res,'حداکثر حجم فایل ۵ مگابایت است.',413);
      const parts=[];
      let length=0;
      for await(const part of req){
        length+=part.length;
        if(length>mediaLimit)return fail(res,'حداکثر حجم فایل ۵ مگابایت است.',413);
        parts.push(part);
      }
      if(!length)return fail(res,'فایل خالی است.');
      if(attachmentBytes+length>64*1024*1024)return fail(res,'ظرفیت سرور پر است.',503);
      const id=token();
      attachments.set(id,{type,data:Buffer.concat(parts,length)});
      attachmentBytes+=length;
      const params=new URL(req.url,'http://localhost').searchParams;
      const replyTo=params.get('replyTo'), media=type.split('/')[0];
      const duration=Number(params.get('duration')), waveform=params.get('waveform');
      addMessage(room,{
        id,name:member.name,player,media,bytes:length,replyTo:room.messages.find(entry=>entry.id===replyTo)?.id,
        ...(media==='audio'&&duration>0&&duration<=3600?{duration}:{}),
        ...(media==='audio'&&/^[a-z0-9]{40}$/.test(waveform??'')?{waveform}:{})
      });
      send(room);
      return json(res,{ok:true});
    }
    if(action!=='move'||req.method!=='POST') return fail(res,'عملیات نامعتبر است.');
    const {type,i,n,note,message,clientId,messageId,replyTo,reaction}=await body(req);
    const validCell=Number.isInteger(i)&&i>=0&&i<81;
    if(type==='select'&&(validCell||i===-1)) member.cell=i;
    else if(type==='chat'&&clean(message,400)){
      addMessage(room,{name:member.name,player,text:clean(message,400),id:token(),clientId:clean(clientId,64),replyTo:room.messages.find(entry=>entry.id===replyTo)?.id});
    } else if(type==='chat-edit'||type==='chat-react'||type==='chat-delete-media'||type==='chat-delete'){
      const entry=room.messages.find(item=>item.id===messageId);
      if(!entry)return fail(res,'پیام در دسترس نیست.',404);
      if(type==='chat-delete-media'||type==='chat-delete'){
        if(entry.player!==player||(type==='chat-delete-media'&&!entry.media))return fail(res,'فقط فرستنده می‌تواند پیام را حذف کند.',403);
        room.messages.splice(room.messages.indexOf(entry),1);
        removeAttachment(entry.id);
      }else if(type==='chat-edit'){
        if(entry.player!==player)return fail(res,'تنها فرستنده می‌تواند پیام را ویرایش کند.',403);
        if(entry.media||!clean(message,400))return fail(res,'متن پیام را وارد کن.');
        entry.text=clean(message,400);
        entry.editedAt=Date.now();
      }else{
        if(!validReactions.has(reaction))return fail(res,'واکنش نامعتبر است.');
        if(entry.reactions[player]===reaction)delete entry.reactions[player];
        else entry.reactions[player]=reaction;
      }
    } else if(room.started&&!room.finished&&type==='reset'){
      room.board=newBoard(room.givens);
      room.history=[];room.resets++;room.started=Date.now();room.last=null;
    } else if(room.started&&!room.finished&&type==='hint'){
      const result=hint(room.board.values,room.givens,i);
      if(result.n) room.hints++;
      send(room);return json(res,result);
    } else if(room.started&&!room.finished&&type==='edit'&&validCell&&!room.givens[i]&&Number.isInteger(n)&&n>=0&&n<=9){
      room.history.push({player,i,n:room.board.values[i],notes:room.board.notes[i].slice()});
      if(room.history.length>250) room.history.shift();
      change(room.board,i,n,note===true);
      room.last={player,i,at:Date.now()};
      if(completed(room.board,room.solution)){
        room.finished=Date.now();
        addScore({name:room.members.map(m=>m.name).join(' و '),level:room.level,seconds:Math.floor((room.finished-room.started)/1000),hints:room.hints,resets:room.resets,mode:'room'});
      }
    } else if(room.started&&!room.finished&&type==='undo'&&room.history.at(-1)?.player===player){
      const previous=room.history.pop();
      room.board.values[previous.i]=previous.n;room.board.notes[previous.i]=previous.notes;
      room.last={player,i:previous.i,at:Date.now()};
    } else return fail(res,'این حرکت در وضعیت فعلی بازی امکان‌پذیر نیست.');
    send(room);return json(res,{ok:true});
  }catch{if(!res.headersSent) fail(res,'درخواست انجام نشد.');else res.end();}
});
const port=Number(process.env.PORT||4173);
server.listen(port,process.env.HOST||'0.0.0.0',()=>console.log('http://localhost:'+port));

