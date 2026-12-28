window.of=window.of||window.fetch.bind(window);
if(!window.__grab){window.__grab=1;
const of=window.of;window.fetch=async(u,o)=>{try{const b=o&&o.body&&typeof o.body==='string'?JSON.parse(o.body):null;const t=b?.context?.request?.sessionInfo?.token;if(t)window.TOK=t;}catch(e){}return of(u,o)};
const os=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.send=function(b){try{const j=typeof b==='string'?JSON.parse(b):null;const t=j?.context?.request?.sessionInfo?.token;if(t)window.TOK=t;}catch(e){}return os.apply(this,arguments)};}
'grab';
// needs window.TOK (sessionInfo token captured by patching fetch) and window.of = original fetch
window.API=async(p,b)=>{const sap=document.cookie.match(/SAPISID=([^;]+)/)[1];const ts=Math.floor(Date.now()/1000);const h=await crypto.subtle.digest('SHA-1',new TextEncoder().encode(ts+' '+sap+' https://studio.youtube.com'));const hx=[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('');const ctx=JSON.parse(JSON.stringify(ytcfg.get('INNERTUBE_CONTEXT')));ctx.request=ctx.request||{};ctx.request.sessionInfo={token:TOK};b.context=ctx;return of('/youtubei/v1/'+p+'?alt=json',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'SAPISIDHASH '+ts+'_'+hx,'X-Origin':'https://studio.youtube.com','X-Goog-AuthUser':'0'},body:JSON.stringify(b)}).then(r=>r.json())};
window.sl=ms=>new Promise(r=>setTimeout(r,ms));
window.RAW='https://raw.githubusercontent.com/SiddamBharat/siddam-shorts-staging/staging/';
window.U={
 D(){return document.querySelector('ytcp-uploads-dialog');},
 async seo(){if(!U.S)U.S=await (await fetch(RAW+'seo.json?'+Date.now())).json();return Object.keys(U.S);},
 async file(names,type){const bl=[];for(const n of names){const r=await fetch(RAW+n);if(!r.ok)throw n+' '+r.status;bl.push(await r.blob());}return new File(bl,names[0].replace(/\.part\d+$/,''),{type});},
 async open(){const c=[...document.querySelectorAll('ytcp-button,button,#create-icon')].find(b=>/^\s*Create\s*$/.test(b.innerText||'')&&b.offsetParent);c.click();await sl(1200);
  const it=[...document.querySelectorAll('tp-yt-paper-item,ytcp-ve,[role=menuitem]')].find(e=>/Upload videos/.test(e.innerText)&&e.offsetParent);it.click();await sl(2500);return !!document.querySelector('ytcp-uploads-file-picker');},
 async upload(names){const f=await U.file(names,'video/mp4');const inp=document.querySelector('ytcp-uploads-file-picker input[type=file]');const dt=new DataTransfer();dt.items.add(f);inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));await sl(6000);return f.size;},
 async thumb(name){const f=await U.file([name],'image/jpeg');const inp=U.D().querySelector('ytcp-thumbnail-uploader input#file-loader')||document.querySelector('ytcp-thumbnail-uploader input#file-loader');const dt=new DataTransfer();dt.items.add(f);inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));await sl(4000);return f.size;},
 async details(ep){await U.seo();const s=U.S[ep],D=U.D();
  const t=D.querySelector('#title-textarea #textbox');t.focus();getSelection().selectAllChildren(t);document.execCommand('insertText',false,s.title);await sl(300);
  const d=D.querySelector('#description-textarea #textbox');d.focus();getSelection().selectAllChildren(d);document.execCommand('insertText',false,s.desc);await sl(300);
  D.querySelector('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]')?.click();await sl(300);
  const tg=D.querySelector('#toggle-button');if(tg&&/Show more/i.test(tg.innerText))tg.click();await sl(1000);
  const ti=D.querySelector('#tags-container input#text-input, ytcp-free-text-chip-bar input');ti.focus();document.execCommand('insertText',false,s.tags);await sl(200);
  for(const type of ['keydown','keypress','keyup'])ti.dispatchEvent(new KeyboardEvent(type,{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true}));await sl(600);
  return {title:t.innerText.length,desc:d.innerText.length,chips:D.querySelectorAll('#tags-container ytcp-chip').length};},
 async noPaid(){const D=U.D();const r=[...D.querySelectorAll('tp-yt-paper-radio-button, [role=radio]')].find(e=>/doesn.t include paid promotion|No, my video/i.test(e.innerText||e.getAttribute('aria-label')||''));if(r){r.scrollIntoView();r.click();}await sl(400);return !!r;},
 async cat(){const D=U.D();for(let k=0;k<4;k++){const c=D.querySelector('#category');c.scrollIntoView();(c.querySelector('ytcp-dropdown-trigger')||c).click();await sl(1300);const it=[...document.querySelectorAll('tp-yt-paper-item')].find(e=>e.offsetParent&&e.innerText.trim()==='Education');if(it){it.click();await sl(800);}if(/^Education/.test(c.innerText.trim()))return 'Education';}return D.querySelector('#category').innerText;},
 async monetOn(){U.D().querySelector('ytcp-video-monetization .m10n-text').click();await sl(1500);const dl=document.querySelector('ytcp-video-monetization-edit-dialog');[...dl.querySelectorAll('tp-yt-paper-radio-button')].find(r=>/^On/.test(r.innerText.trim())).click();await sl(500);[...dl.querySelectorAll('ytcp-button,button')].find(b=>/Done/.test(b.innerText)).click();await sl(1500);return U.D().querySelector('ytcp-video-monetization').innerText.trim();},
 async rating(){const D=U.D();const none=[...D.querySelectorAll('ytcp-checkbox-lit, tp-yt-paper-checkbox, [role=checkbox]')].find(e=>/None of the above/.test(e.closest('div,label')?.innerText||e.parentElement?.innerText||''));none?.click();await sl(700);const sub=[...D.querySelectorAll('button,ytcp-button')].find(b=>/Submit rating/.test(b.innerText)&&b.offsetParent);sub?.click();await sl(3000);return [!!none,!!sub];},
 async related(name){const D=U.D();
  const blocks=[...D.querySelectorAll('*')].filter(e=>/^Related video/.test(e.innerText||'')&&e.querySelector('ytcp-button,button'));const blk=blocks[blocks.length-1];if(!blk)return 'no block';
  [...blk.querySelectorAll('ytcp-button,button')].find(b=>/Add/.test(b.innerText))?.click();await sl(2500);
  const dlg=[...document.querySelectorAll('tp-yt-paper-dialog,ytcp-dialog')].find(d=>/Choose specific video|Select a video|related video/i.test(d.innerText)&&d.offsetParent);if(!dlg)return 'no dialog';
  [...dlg.querySelectorAll('*')].find(e=>e.children.length==0&&/Choose specific video/.test(e.innerText||''))?.click();await sl(1500);
  const it=[...dlg.querySelectorAll('ytcp-entity-card, .card, ytcp-video-card, ytcp-video-pick-dialog-item, [role=option], li')].find(e=>e.innerText.includes(name));if(!it)return 'not found';it.click();await sl(2000);return blk.innerText.slice(0,120);},
 step(){return [...document.querySelectorAll('ytcp-uploads-dialog ytcp-stepper button')].find(b=>b.getAttribute('aria-selected')==='true')?.innerText.trim();},
 async next(){U.D().querySelector('#next-button').click();await sl(2500);return U.step();},
 async to(name){for(let i=0;i<5&&!new RegExp(name,'i').test(U.step()||'');i++)await U.next();return U.step();},
 async date(day){const D=U.D();const ex=D.querySelector('#second-container-expand-button');if(ex&&ex.offsetParent)ex.click();await sl(1500);
  D.querySelector('#datepicker-trigger').click();await sl(1200);const inp=[...document.querySelectorAll('ytcp-date-picker input, tp-yt-paper-dialog input')].find(e=>e.offsetParent);
  inp.focus();inp.select();document.execCommand('insertText',false,day);inp.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true}));await sl(900);return D.querySelector('#datepicker-trigger').innerText.trim();},
 async setTime(t){const D=U.D();const inp=D.querySelector('#time-of-day-container input');inp.click();await sl(900);
  const it=[...document.querySelectorAll('tp-yt-paper-item')].find(e=>e.offsetParent&&e.innerText.trim()===t);if(!it)return 'no item '+t;it.scrollIntoView();it.click();await sl(700);return inp.value;},
 async closeAll(){for(const b of [...document.querySelectorAll('ytcp-button,button')].filter(b=>/^(Got it|Close)$/i.test(b.innerText.trim())&&b.offsetParent))b.click();await sl(800);}
};'ok'
window.U.vid=()=>{const a=[...U.D().querySelectorAll('a')].find(a=>/youtu\.be\/|\/shorts\/|watch\?v=/.test(a.href));return a?a.href.split('/').pop().split('=').pop():null;};
window.U.part1=async(ep)=>{await U.open();await U.upload(['ep'+ep+'.mp4']);await sl(8000);const id=U.vid();await U.thumb('thumb'+ep+'.jpg');
 U.D().querySelector('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]')?.click();await sl(500);
 const s1=await U.next();let m='';try{m=await U.monetOn();}catch(e){m='monet err '+e}
 const s2=await U.next();const r=await U.rating();const s3=await U.to('Visibility');
 const D=U.D();const ex=D.querySelector('#second-container-expand-button');if(ex&&ex.offsetParent)ex.click();await sl(1500);
 const tm=await U.setTime('9:00 PM');D.querySelector('#datepicker-trigger').click();await sl(1200);
 return {id,s1,m,s2,r,s3,tm};};
window.U.meta=async(id)=>{const s=await (await fetch(RAW+'seo.json?'+Date.now())).json();
 const r=await API('video_manager/metadata_update',{encryptedVideoId:id,title:{newTitle:s.title},description:{newDescription:s.desc},tags:{newTags:s.tags.split(',').map(x=>x.trim()).filter(Boolean)},category:{newCategoryId:27},addToPlaylist:{addToPlaylistIds:['PLAx6CjMCWa2o']}});
 const g=await API('creator/get_creator_videos',{videoIds:[id],mask:{title:true,scheduledPublishingDetails:{all:true},privacy:true}});
 return {keys:Object.keys(r),res:JSON.stringify(r).slice(0,300),v:JSON.stringify(g).slice(0,400)};};
'ok'
// NOTE 23 Dec: U.open() menu lookup fails; click Create via JS/UI and Upload videos at (758,76), then set U.open=async()=>true before U.part1(ep).
// Time list is 24h: after part1 click the date, then await U.setTime('21:00'). Schedule (921,683) -> Got it (678,486) -> U.closeAll() -> U.meta(id).
window.__B = window.__B || {};
window.FO = async (pre, urls) => {
  const out = [];
  for (let i = 0; i < urls.length; i++) {
    let ab;
    for (let t = 0; t < 3; t++) { try { ab = await (await fetch(urls[i])).arrayBuffer(); break; } catch (e) { if (t == 2) throw e; } }
    const buf = await new OfflineAudioContext(1, 48000, 48000).decodeAudioData(ab);
    const pcm = buf.getChannelData(0); const pk = []; let err = null;
    const enc = new AudioEncoder({ output: c => { const b = new Uint8Array(c.byteLength); c.copyTo(b); pk.push(b); }, error: e => err = e });
    enc.configure({ codec: 'opus', sampleRate: 48000, numberOfChannels: 1, bitrate: 64000 });
    for (let o = 0; o < pcm.length; o += 48000) {
      const s = pcm.slice(o, Math.min(o + 48000, pcm.length));
      enc.encode(new AudioData({ format: 'f32', sampleRate: 48000, numberOfFrames: s.length, numberOfChannels: 1, timestamp: Math.round(o / 48000 * 1e6), data: s }));
    }
    await enc.flush(); if (err) throw err;
    let n = 6; pk.forEach(p => n += 2 + p.length);
    const u = new Uint8Array(n); const dv = new DataView(u.buffer); dv.setUint32(0, 48000, true); dv.setUint16(4, 1, true);
    let q = 6; pk.forEach(p => { dv.setUint16(q, p.length, true); u.set(p, q + 2); q += 2 + p.length; });
    let s = ''; for (let j = 0; j < u.length; j += 32768) s += String.fromCharCode.apply(null, u.subarray(j, j + 32768));
    const b = btoa(s); window.__B[pre + i] = b; out.push(Math.ceil(b.length / 225000));
  }
  return out;
};
window.p3 = (k, n) => { const d = window.__B[k]; const T = Math.ceil(d.length / 225000); return `@@B64|${k}_${n}|0|${T}|${d.slice(n * 225000, (n + 1) * 225000)}|END@@`; };
'ok'
