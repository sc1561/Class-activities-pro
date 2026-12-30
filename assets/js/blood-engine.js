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
 const st=document.createElement("style");st.id="bloodTheme2026";
 st.textContent="\n:root{--blood:#e11d48;--gold:#f5c451;--violet:#7c3aed;--cyan:#22d3ee}\nhtml{background:#070b1e!important}\nbody{background:linear-gradient(160deg,#070b1e 0%,#141038 45%,#3b0a2a 100%)!important;background-attachment:fixed!important;color:#f4f6ff!important;font-family:Cairo,Tahoma,sans-serif!important}\nbody::before{content:'';position:fixed;inset:-20%;z-index:-2;pointer-events:none;background:radial-gradient(45% 35% at 15% 10%,rgba(124,58,237,.55),transparent 65%),radial-gradient(40% 32% at 85% 15%,rgba(225,29,72,.45),transparent 65%),radial-gradient(50% 40% at 50% 105%,rgba(34,211,238,.35),transparent 65%);animation:bloodAurora 12s ease-in-out infinite alternate}\nbody::after{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background-image:radial-gradient(rgba(255,255,255,.55) 1px,transparent 1.6px),radial-gradient(rgba(245,196,81,.5) 1px,transparent 1.6px);background-size:90px 90px,140px 140px;background-position:0 0,45px 70px;animation:bloodStars 22s linear infinite;opacity:.5}\n@keyframes bloodAurora{from{transform:translate(0,0) rotate(0) scale(1)}to{transform:translate(4%,3%) rotate(4deg) scale(1.12)}}\n@keyframes bloodStars{from{background-position:0 0,45px 70px}to{background-position:0 -360px,0 -420px}}\n@keyframes bloodIn{from{opacity:0;transform:translateY(22px) scale(.98)}to{opacity:1;transform:none}}\n@keyframes bloodShine{from{background-position:0% 50%}to{background-position:200% 50%}}\nh1,h2,h3{color:#fff!important;text-shadow:0 3px 18px rgba(124,58,237,.65)}\nh1{background:linear-gradient(90deg,#fff,#f5c451,#fb7185,#a78bfa,#fff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:bloodShine 6s linear infinite}\np,li,span,label,td,th,div{color:inherit}\n[class*=card],[class*=Card],[class*=activity],[class*=Activity],[class*=panel],[class*=box],[class*=container] section,section,article,.glass{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.22)!important;border-radius:22px!important;box-shadow:0 18px 45px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.25)!important;backdrop-filter:blur(14px) saturate(150%);-webkit-backdrop-filter:blur(14px) saturate(150%);color:#f4f6ff!important;animation:bloodIn .7s ease both}\nbutton,.btn,a[class*=btn],input[type=button],input[type=submit]{background:linear-gradient(135deg,#e11d48,#7c3aed)!important;color:#fff!important;border:1px solid rgba(255,255,255,.35)!important;border-radius:16px!important;box-shadow:0 10px 26px rgba(225,29,72,.45)!important;font-family:Cairo,Tahoma,sans-serif!important;font-weight:800!important;transition:transform .18s ease,box-shadow .18s ease,filter .18s ease!important}\nbutton:hover,.btn:hover,a[class*=btn]:hover{transform:translateY(-3px) scale(1.03)!important;filter:brightness(1.18);box-shadow:0 16px 36px rgba(124,58,237,.6)!important}\nbutton:active{transform:scale(.96)!important}\na{color:#fda4af!important}\ninput,select,textarea{background:rgba(10,14,40,.85)!important;color:#fff!important;border:1.5px solid rgba(167,139,250,.65)!important;border-radius:14px!important;font-family:Cairo,Tahoma,sans-serif!important}\ninput:focus,select:focus,textarea:focus{outline:2px solid #f5c451!important;box-shadow:0 0 0 5px rgba(245,196,81,.25)!important}\ntable{background:rgba(255,255,255,.07)!important;color:#fff!important;border-radius:16px;overflow:hidden}\nth{background:linear-gradient(135deg,#7c3aed,#e11d48)!important;color:#fff!important}\ntd{border-color:rgba(255,255,255,.18)!important;color:#f4f6ff!important}\nimg[src*='school-logo']{filter:drop-shadow(0 10px 24px rgba(245,196,81,.55));animation:bloodIn .8s ease both}\n::-webkit-scrollbar{width:10px}::-webkit-scrollbar-thumb{background:linear-gradient(#e11d48,#7c3aed);border-radius:99px}::-webkit-scrollbar-track{background:#0b1029}\n#bloodHero{position:relative;z-index:5;width:min(1100px,96vw);margin:14px auto 22px;padding:26px 20px;text-align:center;border-radius:30px;background:linear-gradient(135deg,rgba(225,29,72,.28),rgba(124,58,237,.30),rgba(34,211,238,.20));border:1.5px solid rgba(245,196,81,.65);box-shadow:0 24px 60px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.4);backdrop-filter:blur(16px);animation:bloodIn .8s ease both;overflow:hidden}\n#bloodHero img{width:104px;height:104px;object-fit:contain;border-radius:24px;background:rgba(255,255,255,.92);padding:8px;box-shadow:0 14px 34px rgba(0,0,0,.5)}\n#bloodHero .bh-title{font-size:clamp(28px,6vw,52px);font-weight:900;line-height:1.25;margin:12px 0 4px;background:linear-gradient(90deg,#fff,#f5c451,#fb7185,#a78bfa,#fff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:bloodShine 6s linear infinite}\n#bloodHero .bh-sub{font-size:clamp(15px,3vw,20px);color:#ffe9a8;font-weight:700}\n#bloodHero .bh-badges{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:16px}\n#bloodHero .bh-badges span{background:rgba(7,11,30,.65);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:8px 16px;font-weight:800;color:#fff;box-shadow:0 8px 20px rgba(0,0,0,.35)}\n#bloodRibbon{position:sticky;top:0;z-index:9998;text-align:center;padding:8px 12px;font:800 14px Cairo,Tahoma,sans-serif;color:#fff;background:linear-gradient(90deg,#e11d48,#7c3aed,#0891b2,#e11d48);background-size:200% auto;animation:bloodShine 8s linear infinite;box-shadow:0 8px 24px rgba(0,0,0,.45)}\n@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}\n";
 (document.head||document.documentElement).appendChild(st);
 const path=location.pathname;
 const inSub=/\/(activities|smart-cards|new)\//.test(path);
 const logo=(inSub?"../":"")+"assets/media/images/school-logo.svg";
 const isHome=/(^|\/)(index\.html|main\.html)?$/.test(path);
 if(document.body&&!document.getElementById("bloodRibbon")){
  const r=document.createElement("div");r.id="bloodRibbon";
  r.textContent="🩸 النسخة المطوّرة بمحرك Blood — نفس الأنشطة والأسماء، هوية وصوت جديدان ✨";
  document.body.insertBefore(r,document.body.firstChild);}
 if(isHome&&document.body&&!document.getElementById("bloodHero")){
  const h=document.createElement("div");h.id="bloodHero";
  h.innerHTML='<img src="'+logo+'" alt="شعار المدرسة"><div class="bh-title">برنامج الأنشطة الصفية التفاعلية</div><div class="bh-sub">مدرسة أبو القاسم الزهراوي للتعليم الأساسي (5-9)</div><div class="bh-badges"><span>🎯 23 نشاطًا</span><span>👥 842 طالبًا • 22 شعبة</span><span>🩸 محرك Blood WebAssembly</span><span>🔊 مؤثرات صوتية</span></div>';
  const rib=document.getElementById("bloodRibbon");
  if(rib&&rib.nextSibling)document.body.insertBefore(h,rib.nextSibling);else document.body.appendChild(h);}
}catch(e){}}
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
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.22,t+0.02);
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
 click:function(){tone(660,0.10,"triangle",0.22,0,990);tone(1320,0.08,"sine",0.10,0.03)},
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
document.addEventListener("pointerdown",function(){ac()},{once:true});
document.addEventListener("click",function(ev){
 const el=ev.target&&ev.target.closest?ev.target.closest("button,a,[onclick]"):null;
 if(!el||el.id==="bloodSoundBtn")return;
 const txt=(el.textContent||"")+" "+(el.className||"");
 if(/صحيح|أحسنت|correct/i.test(txt))S.correct();
 else if(/خطأ|wrong/i.test(txt))S.wrong();
 else if(/فائز|الفائز|win/i.test(txt))S.win();
 else if(/قنبلة|bomb/i.test(txt))S.bomb();
 else if(/مؤقت|ابدأ العد|timer|countdown/i.test(txt))S.countdown();
 else if(/اقلب|بطاقة|flip/i.test(txt))S.flip();
 else if(/قرعة|اختر|عشوائي|draw|random/i.test(txt))S.draw();
 else if(/نرد|dice/i.test(txt))S.dice();
 else if(/صوّت|تصويت|vote/i.test(txt))S.vote();
 else if(/قصة|story/i.test(txt))S.story();
 else S.click();
},true);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",button);else button();
})();
