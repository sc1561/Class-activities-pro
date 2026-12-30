/* محرك Blood — نسخة برنامج الأنشطة الصفية التفاعلية
   المنطق مكتوب بلغة Blood (main.blood) ومترجم إلى WebAssembly مضمّن هنا،
   مع بديل JS مطابق يعمل تلقائيًا إن حظر المتصفح WebAssembly.
   عشوائية كل الأنشطة (Math.random) تمر عبر مولّد Blood. */
(function(){
"use strict";
function rng32(state){let x=(state>>>0)||2463534242;x^=x<<13;x^=x>>>17;x^=x<<5;return x>>>0}
function hash32(seed){let h=seed>>>0;h^=h>>>16;h=Math.imul(h,2246822519);h^=h>>>13;h=Math.imul(h,3266489917);h^=h>>>16;return h>>>0}
const FB={ca_rng:rng32,
 ca_pick(seed,n){return n===0?0:rng32(seed)%n},
 ca_shuffle_key(seed,i){return rng32((seed^(Math.imul(i,2654435761)+1013904223))>>>0)},
 ca_streak_bonus(s){return s>=5?50:s>=3?25:s>=2?10:0},
 ca_score(correct,left,streak){return correct===0?0:100+left*5+FB.ca_streak_bonus(streak)},
 ca_timer_permille(rem,total){return total===0?0:rem>=total?1000:Math.floor(rem*1000/total)},
 ca_timer_level(rem,total){if(rem===0)return 3;const p=FB.ca_timer_permille(rem,total);return p<=150?2:p<=400?1:0},
 ca_vote_permille(v,total){return total===0?0:Math.floor(v*1000/total)},
 ca_dice(seed){return rng32(seed)%6+1},
 ca_move(pos,roll,board){return board===0?0:(pos+roll)%board},
 ca_grade_permille(score,max){return max===0?0:score>=max?1000:Math.floor(score*1000/max)},
 ca_hash:hash32,
 ca_wave(x,t){const v=x+t,w=v-Math.trunc(v/6.283185307179586)*6.283185307179586,
  s=w>3.141592653589793?w-6.283185307179586:w;return s-s*s*s/6+s*s*s*s*s/120}};
let B=FB,seed=(Date.now()>>>0)||12345;
const nativeRandom=Math.random;
Math.random=function(){seed=B.ca_rng(seed>>>0)>>>0;return seed/4294967296};
window.BloodEngine={get engine(){return B},fallback:FB,isBlood:function(){return B!==FB},
 random:Math.random,nativeRandom:nativeRandom,
 pick:function(n){seed=B.ca_rng(seed>>>0)>>>0;return B.ca_pick(seed,n)},
 shuffle:function(a){return a.map(function(v,i){seed=B.ca_rng(seed>>>0)>>>0;return [B.ca_shuffle_key(seed,i),v]}).sort(function(x,y){return x[0]-y[0]}).map(function(x){return x[1]})}};
function b64ToBytes(s){const abc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
 const T={};for(let i=0;i<64;i++)T[abc[i]]=i;s=s.replace(/\s/g,"");
 const out=[];let buf=0,bits=0;
 for(const ch of s){if(ch==="=")break;const v=T[ch];if(v===undefined)throw new Error("Base64 غير صالح");
  buf=(buf<<6)|v;bits+=6;if(bits>=8){bits-=8;out.push((buf>>bits)&255)}}
 return new Uint8Array(out)}
function badge(text,fallback){try{
 let el=document.getElementById("bloodEngineBadge");
 if(!el){el=document.createElement("div");el.id="bloodEngineBadge";
  el.style.cssText="position:fixed;bottom:10px;inset-inline-start:10px;z-index:99999;padding:6px 12px;border-radius:999px;font:700 12px Cairo,Tahoma,sans-serif;color:#fff;background:rgba(120,10,30,.88);border:1px solid rgba(255,255,255,.45);box-shadow:0 4px 16px rgba(0,0,0,.35);pointer-events:none";
  (document.body||document.documentElement).appendChild(el)}
 el.textContent=text;if(fallback)el.style.background="rgba(120,80,10,.9)";}catch(e){}}
function beautify(){try{
 const st=document.createElement("style");st.id="bloodBeautify";
 st.textContent="body::before{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(60% 50% at 15% 0%,rgba(0,188,212,.20),transparent 60%),radial-gradient(55% 45% at 85% 10%,rgba(156,39,176,.18),transparent 60%),radial-gradient(50% 40% at 50% 110%,rgba(255,87,34,.16),transparent 60%);animation:bloodAurora 14s ease-in-out infinite alternate}@keyframes bloodAurora{from{filter:hue-rotate(0deg);opacity:.75}to{filter:hue-rotate(35deg);opacity:1}}a,button{transition:transform .18s ease,box-shadow .18s ease}a:hover,button:hover{transform:translateY(-2px)}img[src*='school-logo']{filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))}";
 (document.head||document.documentElement).appendChild(st);}catch(e){}}
async function loadBlood(){
 badge("⚙️ المحرك العامل: احتياطي JS — جارٍ تجربة Blood…",true);
 try{
  if(typeof WebAssembly==="undefined"||!WebAssembly.instantiate)throw new Error("WebAssembly غير مدعوم في هذا المتصفح");
  const bytes=b64ToBytes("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");
  const buf=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
  const attempts=[function(){return WebAssembly.instantiate(buf,{})},
   function(){return WebAssembly.instantiate(bytes,{})},
   async function(){return {instance:await WebAssembly.instantiate(await WebAssembly.compile(buf),{})}}];
  let lastErr=null;
  for(const attempt of attempts){try{const r=await attempt();const ex=r.instance.exports;
    const need=["ca_rng","ca_pick","ca_shuffle_key","ca_score","ca_timer_permille","ca_timer_level","ca_vote_permille","ca_dice","ca_move","ca_grade_permille","ca_hash","ca_wave"];
    if(need.some(function(k){return typeof ex[k]!=="function"}))throw new Error("دوال Blood ناقصة في المحرك");
    if(ex.ca_score(1,10,0)!==150||ex.ca_dice(7)<1||ex.ca_dice(7)>6)throw new Error("فشل اختبار محرك Blood");
    B=ex;badge("🩸 المحرك العامل: Blood (WebAssembly)",false);return}
   catch(e){lastErr=e}}
  throw lastErr||new Error("تعذر تحميل Blood");
 }catch(e){B=FB;badge("⚙️ المحرك العامل: احتياطي JS — كل الأنشطة تعمل كاملة",true)}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){beautify();loadBlood()});
else{beautify();loadBlood()}
})();
/* المكتبة الصوتية: مؤثرات مولّدة برمجيًا بـ WebAudio (بلا ملفات، خفيفة)
   + أصوات المشروع الأصلي تعمل كما هي من روابطها. زر كتم/تشغيل ثابت. */
(function(){
"use strict";
let ctx=null,muted=false;
try{muted=localStorage.getItem("blood_sound_muted")==="1"}catch(e){}
function ac(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;ctx=new AC()}
 if(ctx.state==="suspended")ctx.resume();return ctx}
function tone(freq,dur,type,vol,when,slideTo){if(muted)return;const c=ac();if(!c)return;
 const t=c.currentTime+(when||0),o=c.createOscillator(),g=c.createGain();
 o.type=type||"sine";o.frequency.setValueAtTime(freq,t);
 if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.15,t+0.02);
 g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
 o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+0.05)}
function noise(dur,vol,when){if(muted)return;const c=ac();if(!c)return;
 const t=c.currentTime+(when||0),len=Math.floor(c.sampleRate*dur),
 buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
 const src=c.createBufferSource();src.buffer=buf;
 const f=c.createBiquadFilter();f.type="bandpass";f.frequency.value=1800;
 const g=c.createGain();g.gain.value=vol||0.12;
 src.connect(f);f.connect(g);g.connect(c.destination);src.start(t)}
const S={
 click:function(){tone(660,0.08,"triangle",0.10,0,880)},
 hover:function(){tone(520,0.05,"sine",0.04)},
 correct:function(){[523,659,784].forEach(function(f,i){tone(f,0.22,"triangle",0.16,i*0.09)})},
 wrong:function(){tone(220,0.35,"sawtooth",0.10,0,140);tone(185,0.4,"sawtooth",0.08,0.08,110)},
 win:function(){[523,659,784,1047,784,1047].forEach(function(f,i){tone(f,0.3,"triangle",0.18,i*0.13)});
  noise(0.7,0.08,0.2);noise(0.9,0.06,0.5)},
 draw:function(){for(let i=0;i<10;i++)tone(300+i*70,0.07,"square",0.05,i*0.07);
  tone(1047,0.35,"triangle",0.18,0.75)},
 countdown:function(){tone(880,0.12,"square",0.10)},
 countdownEnd:function(){tone(1320,0.5,"square",0.14);noise(0.4,0.08,0.05)},
 bomb:function(){noise(0.9,0.25);tone(90,0.8,"sine",0.30,0,40)},
 tick:function(){tone(1200,0.04,"square",0.05)},
 flip:function(){noise(0.15,0.10);tone(440,0.12,"triangle",0.08,0.03,660)},
 dice:function(){for(let i=0;i<5;i++)noise(0.05,0.12,i*0.09);tone(784,0.2,"triangle",0.14,0.5)},
 vote:function(){tone(587,0.15,"triangle",0.14);tone(880,0.22,"triangle",0.14,0.1)},
 story:function(){[392,523,659].forEach(function(f,i){tone(f,0.35,"sine",0.12,i*0.16)})},
 fanfare:function(){[392,523,659,784].forEach(function(f,i){tone(f,0.4,"sawtooth",0.07,i*0.15)})}
};
window.BloodSounds=S;
window.BloodSoundMuted=function(){return muted};
function button(){try{
 const b=document.createElement("button");b.id="bloodSoundBtn";
 b.textContent=muted?"🔇 الصوت: مكتوم":"🔊 الصوت: يعمل";
 b.style.cssText="position:fixed;bottom:10px;inset-inline-end:10px;z-index:99999;padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.45);background:rgba(0,77,64,.9);color:#fff;font:700 13px Cairo,Tahoma,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35)";
 b.onclick=function(ev){ev.stopPropagation();muted=!muted;
  try{localStorage.setItem("blood_sound_muted",muted?"1":"0")}catch(e){}
  b.textContent=muted?"🔇 الصوت: مكتوم":"🔊 الصوت: يعمل";if(!muted)S.click()};
 (document.body||document.documentElement).appendChild(b);}catch(e){}}
document.addEventListener("click",function(ev){
 const el=ev.target&&ev.target.closest?ev.target.closest("button,a,[onclick]"):null;
 if(!el||el.id==="bloodSoundBtn")return;
 const txt=(el.textContent||"")+" "+(el.className||"");
 if(/قرعة|اختر|عشوائي|draw|random/i.test(txt))S.draw();
 else if(/نرد|dice/i.test(txt))S.dice();
 else if(/صوّت|تصويت|vote/i.test(txt))S.vote();
 else if(/قصة|story/i.test(txt))S.story();
 else S.click();
},true);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",button);else button();
})();
