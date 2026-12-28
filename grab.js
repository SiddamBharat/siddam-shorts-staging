window.of=window.of||window.fetch.bind(window);
if(!window.__grab){window.__grab=1;
const of=window.of;window.fetch=async(u,o)=>{try{const b=o&&o.body&&typeof o.body==='string'?JSON.parse(o.body):null;const t=b?.context?.request?.sessionInfo?.token;if(t)window.TOK=t;}catch(e){}return of(u,o)};
const os=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.send=function(b){try{const j=typeof b==='string'?JSON.parse(b):null;const t=j?.context?.request?.sessionInfo?.token;if(t)window.TOK=t;}catch(e){}return os.apply(this,arguments)};}
'grab';
