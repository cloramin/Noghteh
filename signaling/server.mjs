import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';

const origin = process.env.NOGHTEH_ORIGIN;
if (!origin) throw Error('Set NOGHTEH_ORIGIN to the origin of the published game.');
const invites = new Map();
const ttl = 5 * 60 * 1000;
const key = () => randomBytes(24).toString('base64url');
const valid = value => typeof value === 'string' && /^[\w-]{1,16000}$/.test(value);

async function jsonBody(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 17000) throw Error('Request too large');
  }
  return JSON.parse(body);
}

const server = createServer(async (req,res) => {
  function reply(status,body) {
    res.writeHead(status, {'Content-Type':'application/json','Cache-Control':'no-store'});
    res.end(JSON.stringify(body));
  }
  if (req.headers.origin !== origin) return reply(403,{error:'Origin not allowed'});
  res.setHeader('Access-Control-Allow-Origin',origin);
  res.setHeader('Vary','Origin');
  res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');
  if (req.method==='OPTIONS') { res.writeHead(204); return res.end(); }
  const path = (req.url??'').split('?')[0];
  const now=Date.now();
  try {
    if (path==='/invites' && req.method==='POST') {
      if (invites.size>=500) return reply(503,{error:'Invite service is busy'});
      const {offer}=await jsonBody(req);
      if (!valid(offer)) return reply(400,{error:'Invalid offer'});
      const id=key(), secret=key(), expires=Date.now()+ttl;
      invites.set(id,{offer,secret,expires,answer:null});
      return reply(201,{id,secret,expires});
    }
    const match=/^\/invites\/([\w-]{32})(\/answer)?$/.exec(path);
    if (!match) return reply(404,{error:'Unknown route'});
    const invite=invites.get(match[1]);
    if (!invite || invite.expires<=now) return reply(410,{error:'Invite expired'});
    if (match[2] && req.method==='GET') {
      if (req.headers.authorization!== 'Bearer '+invite.secret) return reply(403,{error:'Invalid invitation owner'});
      return reply(200,{answer:invite.answer});
    }
    if (invite.answer) return reply(409,{error:'Invite already used'});
    if (!match[2] && req.method==='GET') return reply(200,{offer:invite.offer,expires:invite.expires});
    if (match[2] && req.method==='POST') {
      const {answer}=await jsonBody(req);
      if (!valid(answer)) return reply(400,{error:'Invalid answer'});
      if (invite.expires<=Date.now()) return reply(410,{error:'Invite expired'});
      if (invite.answer) return reply(409,{error:'Invite already used'});
      invite.answer=answer;
      return reply(200,{ok:true});
    }
    return reply(405,{error:'Method not allowed'});
  } catch { if (!res.headersSent) reply(400,{error:'Invalid request'}); }
});
setInterval(()=>{
  const now=Date.now();
  for(const [id,invite] of invites) if(invite.expires<=now) invites.delete(id);
},30000).unref();
server.listen(Number(process.env.PORT)||4190,process.env.HOST||'0.0.0.0');
