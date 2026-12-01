(() => {
  const opening = new URL(location.href).hash.slice(1);
  let link;
  const signaling = globalThis.NOGHTEH_SIGNALING_URL?.replace(/\/$/,'');
  async function signal(path, options) {
    const response=await fetch(signaling+path, {...options,signal:AbortSignal.timeout(8000)});
    if (!response.ok) {
      if (response.status===409) throw Error(t('این لینک استفاده شده.','This link has already been used.'));
      if (response.status===410) throw Error(t('مهلت لینک تموم شده.','This link has expired.'));
      throw Error(t('سرویس دعوت در دسترس نیست.','The invite service is unavailable.'));
    }
    return response.json();
  }
  const post = data => ({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  async function offerAutomatic(current, code) {
    const {id,secret,expires}=await signal('/invites',post({offer:code}));
    if (link!==current || !$('dialog').open) { current.close(); return; }
    const url=new URL(location.href);
    url.search='';
    url.hash='join='+id;
    show(label(),'<div class="invite-sheet"><p class="sub" id="inviteWait" role="status"></p><input readonly id="peerCode" dir="ltr"><button class="button primary" id="peerCopy">'+t('کپی لینک دعوت','Copy invite link')+'</button></div>','setup-sheet');
    $('peerCode').value=url.href;
    share($('peerCode'),$('peerCopy'));
    const status=$('inviteWait');
    while(link===current && Date.now()<expires) {
      const seconds=Math.max(0,Math.ceil((expires-Date.now())/1000));
      status.textContent=t('در انتظار هم‌بازی · ','Waiting for your friend · ')+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
      let result;
      try { result=await signal('/invites/'+id+'/answer',{headers:{Authorization:'Bearer '+secret}}); }
      catch (error) {
        if(link!==current) return;
        if(Date.now()>=expires) break;
        status.textContent=error.message;
      }
      if(link!==current) return;
      if(result?.answer) {
        status.textContent=t('هم‌بازی وارد شد؛ در حال اتصال…','Your friend joined; connecting…');
        await current.pc.setRemoteDescription({type:'answer',sdp:decode(result.answer)});
        waitForConnection(current);
        return;
      }
      await new Promise(resolve=>setTimeout(resolve,1000));
    }
    if(link===current) {
      current.close();
      status.textContent=t('این لینک منقضی شد. برای لینک تازه دوباره اتاق بساز.','This link expired. Create a new room for a fresh link.');
      $('peerCopy').disabled=true;
    }
  }
  const maxMedia = 5 * 1024 * 1024;
  const mediaTypes = new Set(['image/jpeg','image/png','image/webp','image/gif','audio/webm','audio/ogg','audio/mp4']);
  const media = new Map();
  window.staticAttachmentUrl = id => media.get(id) || '';
  function forgetAttachment(id) {
    if (!media.has(id)) return;
    URL.revokeObjectURL(media.get(id));
    media.delete(id);
  }
  function keepAttachment(id, blob) {
    forgetAttachment(id);
    media.set(id, URL.createObjectURL(blob));
  }
  function addAttachment(current, owner, transfer) {
    const {id, mime, replyTo} = transfer;
    const state = current.state;
    state.messages.push({id, player:owner, name:state.players[owner].name, media:mime.split('/')[0], sentAt:Date.now(), reactions:{}, replyTo:state.messages.find(entry=>entry.id===replyTo)?.id});
    trimMessages(state);
    publish(current);
  }
  function trimMessages(state) {
    while (state.messages.length > 30) forgetAttachment(state.messages.shift().id);
  }
  function acceptMedia(current, packet) {
    if (packet.kind === 'media-start') {
      if (!/^[a-f0-9-]{1,40}$/.test(packet.id) || !mediaTypes.has(packet.mime) || !Number.isSafeInteger(packet.size) || packet.size < 1 || packet.size > maxMedia || media.has(packet.id)) return;
      current.incoming = {id:packet.id, mime:packet.mime, replyTo:packet.replyTo, size:packet.size, length:0, parts:[]};
    } else if (packet.kind === 'media-chunk' && current.incoming?.id === packet.id && typeof packet.bytes === 'string' && packet.bytes.length <= 16400) {
      const transfer = current.incoming;
      const bytes = Uint8Array.from(atob(packet.bytes), c => c.charCodeAt(0));
      transfer.length += bytes.length;
      if (transfer.length > transfer.size) { current.incoming = null; return; }
      transfer.parts.push(bytes);
    } else if (packet.kind === 'media-end' && current.incoming?.id === packet.id) {
      const transfer = current.incoming;
      current.incoming = null;
      if (transfer.length !== transfer.size) return;
      keepAttachment(transfer.id, new Blob(transfer.parts, {type:transfer.mime}));
      if (current.host) addAttachment(current,1,transfer);
    }
  }
  window.staticSendAttachment = async (file, replyTo) => {
    const current = link;
    if (current?.channel?.readyState !== 'open' || current.sendingMedia) throw Error(t('ارسال فایل فعلاً ممکن نیست.','Cannot send a file right now.'));
    const mime = file.type.split(';')[0];
    if (!mediaTypes.has(mime) || !file.size || file.size > maxMedia) throw Error(t('فرمت یا حجم فایل پشتیبانی نمی‌شود.','Unsupported file type or size.'));
    const id = uuid();
    const transfer = {id,mime,replyTo,size:file.size};
    current.sendingMedia = true;
    try {
      keepAttachment(id,file);
      current.send({kind:'media-start',...transfer});
      const sendDeadline=Date.now()+60000;
      for (let offset=0;offset<file.size;offset+=12288) {
        while (current.channel.bufferedAmount > 262144) {
          if (current.channel.readyState !== 'open' || Date.now()>sendDeadline) throw Error(t('ارسال فایل متوقف شد.','File transfer stalled.'));
          await new Promise(resolve=>setTimeout(resolve,30));
        }
        const bytes = new Uint8Array(await file.slice(offset,offset+12288).arrayBuffer());
        current.send({kind:'media-chunk',id,bytes:btoa(String.fromCharCode(...bytes))});
      }
      current.send({kind:'media-end',id});
      if (current.host) addAttachment(current,0,transfer);
      else {
        const deadline = Date.now()+15000;
        while (link===current && !room?.messages.some(entry=>entry.id===id) && Date.now()<deadline) await new Promise(resolve=>setTimeout(resolve,60));
        if (!room?.messages.some(entry=>entry.id===id)) throw Error(t('ارسال فایل تأیید نشد.','File delivery was not confirmed.'));
      }
    } catch (error) { forgetAttachment(id); throw error; }
    finally { current.sendingMedia = false; }
  };
  const t = (fa, en) => prefs.lang === 'en' ? en : fa;
  const clean = (value, limit) => typeof value === 'string' ? value.trim().slice(0, limit) : '';
  const player = (id, name) => ({id, name, cell: -1, online: true});
  const uuid = () => [...crypto.getRandomValues(new Uint32Array(4))].map(n => n.toString(16)).join('-');
  const label = () => t('اتاق دونفره', 'Two-player room');

  function encode(sdp) {
    return btoa(sdp).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  }

  function decode(code) {
    if (!/^[\w-]{1,16000}$/.test(code)) throw Error('Invalid connection code');
    return atob(code.replaceAll('-', '+').replaceAll('_', '/'));
  }

  async function gather(peer, description) {
    await peer.setLocalDescription(description);
    if (peer.iceGatheringState !== 'complete') {
      await new Promise(resolve => {
        const timer = setTimeout(finishGathering, 8000);
        function finishGathering() {
          clearTimeout(timer);
          peer.removeEventListener('icegatheringstatechange', check);
          resolve();
        }
        function check() {
          if (peer.iceGatheringState === 'complete') finishGathering();
        }
        peer.addEventListener('icegatheringstatechange', check);
        check();
      });
    }
    return encode(peer.localDescription.sdp);
  }

  function connectionFailed(current) {
    if (link !== current) return;
    current.close();
    if (room) {
      leave();
      toast(t('ارتباط با هم‌بازی قطع شد.', 'Your partner disconnected.'));
      return;
    }
    show(label(),'<div class="invite-sheet"><p class="form-error" role="status">'+
      t('دو مرورگر نتونستن اتصال مستقیم برقرار کنن. برای امتحان دوباره، لینک تازه بساز. اگر روی همین دو شبکه تکرار شد، اتصال به رلهٔ TURN نیاز داره.',
        'The browsers could not connect directly. Start with a new link. If this keeps happening on these networks, a TURN relay is needed.')+
      '</p><button id="peerRetry" class="button primary">'+t('ساخت اتاق تازه','Create new room')+'</button></div>','setup-sheet');
    $('peerRetry').onclick=()=>setup();
  }

  function waitForConnection(current) {
    clearTimeout(current.connectTimer);
    if(link===current && !room) current.connectTimer=setTimeout(()=>connectionFailed(current),30000);
  }

  function connection(host, name) {
    link?.close();
    const pc = new RTCPeerConnection({iceServers: [{urls: 'stun:stun.l.google.com:19302'}]});
    const pending = new Map();
    const current = {
      host, name, pc, pending, sequence: 0,
      close() {
        clearTimeout(current.connectTimer);
        for (const request of pending.values()) request.reject(Error('Connection closed'));
        pending.clear();
        pc.close();
        if (link === current) for (const id of media.keys()) forgetAttachment(id);
        if (link === current) link = null;
      },
      send(data) { current.channel.send(JSON.stringify(data)); }
    };
    link = current;
    pc.onconnectionstatechange = () => {
      if (pc.connectionState==='failed') connectionFailed(current);
    };
    return current;
  }

  function receiveState(current, state) {
    const before = room;
    clearTimeout(current.connectTimer);
    room = state;
    for (const entry of before?.messages??[]) if (entry.media && !state.messages.some(item=>item.id===entry.id)) forgetAttachment(entry.id);
    if (!before) {
      membership = {player: current.host ? 0 : 1};
      stream = current;
      window.addEventListener('beforeunload', warnBeforeLeavingRoom);
      clearHint();
      notes = false;
      selected = room.givens.indexOf(0);
      close();
    }
    connected = true;
    if (currentHint && currentHint.board !== room.board.values.join('')) clearHint();
    updateChat();
    render();
    if (room.last?.at !== lastRoomMove) {
      lastRoomMove = room.last?.at;
      clearTimeout(flashTimer);
      flashTimer = setTimeout(render, 1050);
    }
    if (before && !before.finished && room.finished) finish();
  }

  function publish(current) {
    const snapshot = structuredClone(current.state);
    current.send({kind:'state', state:snapshot});
    receiveState(current, snapshot);
  }

  function apply(current, id, action) {
    const state = current.state;
    const {type, i, n, note, message, messageId, reaction, replyTo, clientId} = action;
    const member = state.players[id];
    const validCell = Number.isInteger(i) && i >= 0 && i < 81;
    const entry = state.messages.find(item => item.id === messageId);
    const text = clean(message, 400);
    if (type === 'select' && (validCell || i === -1)) member.cell = i;
    else if (type === 'chat' && text) {
      state.messages.push({id:uuid(), sentAt:Date.now(), player:id, name:member.name, text, clientId:clean(clientId,64), replyTo:state.messages.find(item=>item.id===replyTo)?.id, reactions:{}});
      trimMessages(state);
    } else if (type === 'chat-edit' && entry?.player === id && text) {
      entry.text = text;
      entry.editedAt = Date.now();
    } else if ((type === 'chat-delete' || type === 'chat-delete-media') && entry?.player === id) {
      state.messages.splice(state.messages.indexOf(entry), 1);
      forgetAttachment(entry.id);
    } else if (type === 'chat-react' && entry && typeof reaction === 'string' && reaction.length <= 32) {
      if (entry.reactions[id] === reaction) delete entry.reactions[id];
      else entry.reactions[id] = reaction;
    } else if (!state.finished && type === 'reset') {
      state.board = newBoard(state.givens);
      current.history.length = 0;
      state.resets++;
      state.started = Date.now();
      state.last = null;
    } else if (!state.finished && type === 'hint' && validCell) {
      const result = hint(state.board.values, state.givens, i);
      if (result.n) state.hints++;
      publish(current);
      return result;
    } else if (!state.finished && type === 'edit' && validCell && !state.givens[i] && Number.isInteger(n) && n >= 0 && n <= 9) {
      current.history.push({id, i, n:state.board.values[i], notes:state.board.notes[i].slice()});
      if (current.history.length > 250) current.history.shift();
      change(state.board, i, n, note === true);
      state.last = {player:id, i, at:Date.now()};
      if (completed(state.board, current.solution)) state.finished = Date.now();
    } else if (!state.finished && type === 'undo' && current.history.at(-1)?.id === id) {
      const previous = current.history.pop();
      state.board.values[previous.i] = previous.n;
      state.board.notes[previous.i] = previous.notes;
      state.last = {player:id, i:previous.i, at:Date.now()};
    } else throw Error(t('این حرکت در وضعیت فعلی بازی امکان‌پذیر نیست.', 'This action is unavailable.'));
    publish(current);
    return {ok:true};
  }

  function attach(current, channel) {
    current.channel = channel;
    let greeted=false;
    function greet() {
      if (current.host || greeted || channel.readyState!=='open') return;
      greeted=true;
      current.send({kind:'hello', name:current.name});
    }
    channel.onopen=greet;
    channel.onclose = () => {
      if (link !== current) return;
      current.close();
      if (room) {
        leave();
        toast(t('اتصال هم‌بازی قطع شد.', 'Your partner disconnected.'));
      }
    };
    channel.onmessage = ({data}) => {
      if (link !== current || typeof data !== 'string' || data.length > 180000) return;
      let packet;
      try { packet = JSON.parse(data); } catch { return; }
      if (!packet || typeof packet !== 'object') return;
      const roomReady=current.host ? current.state?.started : room;
      if (roomReady && typeof packet.kind==='string' && packet.kind.startsWith('media-')) {
        try { acceptMedia(current,packet); } catch { current.incoming=null; }
        return;
      }
      if (current.host && packet.kind === 'hello' && !current.state.started) {
        current.state.players.push(player(1, clean(packet.name,30) || 'Player 2'));
        current.state.started = Date.now();
        publish(current);
      } else if (current.host && current.state.started && packet.kind === 'action' && packet.action && Number.isSafeInteger(packet.id)) {
        let reply;
        try { reply = {value:apply(current,1,packet.action)}; }
        catch (error) { reply = {error:error.message}; }
        current.send({kind:'result', id:packet.id, ...reply});
      } else if (!current.host && packet.kind === 'state' && packet.state?.givens?.length === 81 && packet.state?.board?.values?.length === 81 && packet.state?.board?.notes?.length === 81 && packet.state?.players?.length === 2 && Array.isArray(packet.state.messages)) {
        receiveState(current, packet.state);
      } else if (!current.host && packet.kind === 'result') {
        const request = current.pending.get(packet.id);
        if (!request) return;
        if (packet.error) request.reject(Error(packet.error));
        else request.resolve(packet.value);
      }
    };
    greet();
  }

  window.staticRoomMove = async action => {
    const current = link;
    if (current?.channel?.readyState !== 'open') throw Error('Connection closed');
    if (current.host) return apply(current, 0, action);
    const id = ++current.sequence;
    return new Promise((resolve,reject) => {
      const timer = setTimeout(() => {
        current.pending.delete(id);
        reject(Error(t('پاسخ هم‌بازی نرسید.', 'The other browser did not respond.')));
      }, 10000);
      current.pending.set(id, {
        resolve(value) { clearTimeout(timer); current.pending.delete(id); resolve(value); },
        reject(error) { clearTimeout(timer); current.pending.delete(id); reject(error); }
      });
      try { current.send({kind:'action', id, action}); }
      catch (error) { current.pending.get(id).reject(error); }
    });
  };

  function share(field, button) {
    button.onclick = async () => {
      field.select();
      try { await navigator.clipboard.writeText(field.value); }
      catch { if (!document.execCommand('copy')) return; }
      button.textContent = t('کپی شد', 'Copied');
    };
  }

  function setup(offer, automaticId) {
    if (location.protocol === 'file:' || !window.RTCPeerConnection) {
      toast(t('برای اتصال دونفره، نسخهٔ منتشرشده رو در مرورگر باز کن.', 'Open the published game in a WebRTC-capable browser to play together.'));
      return;
    }
    const joining=Boolean(offer || automaticId);
    const heading = joining ? t('ورود به اتاق','Join room') : label();
    show(heading, '<form id="peerSetup"><label>'+t('نام نمایشی','Display name')+'<input name="name" maxlength="30" required dir="auto" autocomplete="nickname"></label>'+(joining ? '' : '<fieldset class="segments game-levels">'+segments('level',levels,solo.level)+'</fieldset>')+'<p class="form-error" id="peerError" role="status" hidden></p><button class="button primary">'+(joining?(automaticId?t('ورود به بازی','Join game'):t('ساخت کد پاسخ','Get reply code')):t('ساخت لینک دعوت','Create invite link'))+'</button></form>', 'setup-sheet');
    const form = $('peerSetup');
    form.onsubmit = async event => {
      event.preventDefault();
      const values = new FormData(form);
      const name = clean(values.get('name'), 30);
      if (!name) return;
      event.submitter.disabled = true;
      $('peerError').hidden = false;
      $('peerError').textContent = t('در حال آماده‌سازی اتصال…','Preparing the connection…');
      let current;
      try {
        current = connection(!joining, name);
        if (joining) {
          if (automaticId) ({offer}=await signal('/invites/'+automaticId));
          current.pc.ondatachannel = event => attach(current,event.channel);
          await current.pc.setRemoteDescription({type:'offer',sdp:decode(offer)});
          const reply = await gather(current.pc, await current.pc.createAnswer());
          if (link !== current || !$('dialog').open || !form.isConnected) { current.close(); return; }
          if (automaticId) {
            await signal('/invites/'+automaticId+'/answer',post({answer:reply}));
            waitForConnection(current);
            if (form.isConnected) $('peerError').textContent=t('در حال اتصال به میزبان…','Connecting to your friend…');
            return;
          }
          show(heading,'<div class="invite-sheet"><p class="sub">'+t('کد رو برای دوستت بفرست و این صفحه رو باز نگه دار.','Send this code back to your friend and keep this page open.')+'</p><input id="peerCode" readonly dir="ltr"><button id="peerCopy" class="button primary">'+t('کپی کد پاسخ','Copy reply code')+'</button></div>','setup-sheet');
          $('peerCode').value = reply;
        } else {
          const level = values.get('level');
          const {givens, solution} = puzzle(level);
          current.solution = solution;
          current.history = [];
          current.state = {id:uuid(), givens, level, board:newBoard(givens), players:[player(0,name)], messages:[], started:0, finished:0, hints:0, resets:0, last:null};
          attach(current, current.pc.createDataChannel('noghteh'));
          const code = await gather(current.pc, await current.pc.createOffer());
          if (link !== current || !$('dialog').open || !form.isConnected) { current.close(); return; }
          if (signaling) { await offerAutomatic(current,code); return; }
          const url = new URL(location.href);
          url.search = '';
          url.hash = 'play='+code;
          show(heading,'<form id="peerReply" class="invite-sheet"><p class="sub">'+t('لینک رو برای دوستت بفرست. کدی رو که برمی‌گردونه همین‌جا وارد کن.','Send the link to your friend, then paste the reply code here.')+'</p><input id="peerCode" readonly dir="ltr"><button id="peerCopy" type="button" class="button secondary">'+t('کپی لینک دعوت','Copy invite link')+'</button><label>'+t('کد پاسخ دوستت','Your friend’s reply code')+'<input name="answer" required dir="ltr" maxlength="16000"></label><p id="peerError" class="form-error" role="status" hidden></p><button class="button primary">'+t('اتصال','Connect')+'</button></form>','setup-sheet');
          $('peerCode').value = url.href;
          $('peerReply').onsubmit = async event => {
            event.preventDefault();
            const status = $('peerError');
            status.hidden = false;
            try {
              const answer = new FormData(event.currentTarget).get('answer').trim();
              await current.pc.setRemoteDescription({type:'answer',sdp:decode(answer)});
              waitForConnection(current);
              status.textContent = t('در حال اتصال مستقیم…','Connecting directly…');
              event.submitter.disabled = true;
            } catch {
              status.textContent = t('کد پاسخ معتبر نیست.','The reply code is invalid.');
            }
          };
        }
        share($('peerCode'), $('peerCopy'));
      } catch (error) {
        console.warn('Room setup failed', error);
        current?.close();
        if (form.isConnected) {
          $('peerError').textContent = automaticId ? error.message : t('آماده‌سازی اتصال ناموفق بود. دوباره امتحان کن.','Could not prepare the connection. Try again.');
        } else if ($('inviteWait')) {
          $('inviteWait').textContent = t('اتصال برقرار نشد. دوباره اتاق بساز.','Connection failed. Create a new room.');
          $('peerCopy').disabled = true;
        }
        if(form.isConnected){
          event.submitter.disabled = false;
        }
      }
    };
  }

  $('dialog').addEventListener('close', () => { if (!room && !$('dialog').open) link?.close(); });
  $('room').onclick = () => setup();
  if (opening.startsWith('join=') && /^[\w-]{32}$/.test(opening.slice(5))) {
    history.replaceState(null, '', location.pathname + location.search);
    if(signaling) setup(null,opening.slice(5));
    else toast(t('سرویس دعوت برای این نسخه تنظیم نشده.','The invite service is not configured.'));
  } else if (opening.startsWith('play=')) {
    history.replaceState(null, '', location.pathname + location.search);
    setup(opening.slice(5));
  }
})();



