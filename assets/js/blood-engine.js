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
  s=w>3.141592653589793?w-6.283185307179586:w;return s-s*s*s/6+s*s*s*s*s/120},
 ca_team(seed,i,teams){return teams===0?0:FB.ca_shuffle_key(seed,i)%teams},
 ca_pair_offset(seed,n){return n<=1?0:rng32(seed)%(n-1)+1},
 ca_mastery(score,max){const p=FB.ca_grade_permille(score,max);return p>=900?4:p>=750?3:p>=550?2:p>=350?1:0},
 ca_estimate_score(g,a){if(a===0)return g===0?100:0;const rel=Math.abs(g-a)*1000/a;return rel===0?100:rel<=50?90:rel<=100?75:rel<=250?50:rel<=500?25:0},
 ca_challenge_code(seed,d){return rng32((seed^(d*40503+7))>>>0)%1000},
 ca_xp(score,streak,mastery){return score+FB.ca_streak_bonus(streak)+mastery*25},
 ca_badge(score,streak){return score>=900&&streak>=5?4:score>=700?3:score>=450?2:score>=200?1:0},
 ca_rotation(seed,round,n){return n===0?0:(FB.ca_pick(seed,n)+round)%n},
 ca_particle(seed,i,t){return FB.ca_wave(hash32((seed^i)>>>0)/4294967295*6.283185307179586,t)},
 ca_confetti_angle(seed,i){return hash32((seed^(i*97+13))>>>0)%360}};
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
 st.textContent="\n:root{--blood:#e11d48;--gold:#f5c451;--violet:#7c3aed;--cyan:#22d3ee}\nhtml{background:#070b1e!important}\nbody{background:linear-gradient(160deg,#070b1e 0%,#141038 45%,#3b0a2a 100%)!important;background-attachment:fixed!important;color:#f4f6ff!important;font-family:Cairo,Tahoma,sans-serif!important}\nbody::before{content:'';position:fixed;inset:-20%;z-index:-2;pointer-events:none;background:radial-gradient(45% 35% at 15% 10%,rgba(124,58,237,.55),transparent 65%),radial-gradient(40% 32% at 85% 15%,rgba(225,29,72,.45),transparent 65%),radial-gradient(50% 40% at 50% 105%,rgba(34,211,238,.35),transparent 65%);animation:bloodAurora 12s ease-in-out infinite alternate}\nbody::after{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background-image:radial-gradient(rgba(255,255,255,.55) 1px,transparent 1.6px),radial-gradient(rgba(245,196,81,.5) 1px,transparent 1.6px);background-size:90px 90px,140px 140px;background-position:0 0,45px 70px;animation:bloodStars 22s linear infinite;opacity:.5}\n@keyframes bloodAurora{from{transform:translate(0,0) rotate(0) scale(1)}to{transform:translate(4%,3%) rotate(4deg) scale(1.12)}}\n@keyframes bloodStars{from{background-position:0 0,45px 70px}to{background-position:0 -360px,0 -420px}}\n@keyframes bloodIn{from{opacity:0;transform:translateY(22px) scale(.98)}to{opacity:1;transform:none}}\n@keyframes bloodShine{from{background-position:0% 50%}to{background-position:200% 50%}}\nh1,h2,h3{color:#fff!important;text-shadow:0 3px 18px rgba(124,58,237,.65)}\nh1{background:linear-gradient(90deg,#fff,#f5c451,#fb7185,#a78bfa,#fff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:bloodShine 6s linear infinite}\np,li,span,label,td,th,div{color:inherit}\n[class*=card],[class*=Card],[class*=activity],[class*=Activity],[class*=panel],[class*=box],[class*=container] section,section,article,.glass{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.22)!important;border-radius:22px!important;box-shadow:0 18px 45px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.25)!important;backdrop-filter:blur(14px) saturate(150%);-webkit-backdrop-filter:blur(14px) saturate(150%);color:#f4f6ff!important;animation:bloodIn .7s ease both}\nbutton,.btn,a[class*=btn],input[type=button],input[type=submit]{background:linear-gradient(135deg,#e11d48,#7c3aed)!important;color:#fff!important;border:1px solid rgba(255,255,255,.35)!important;border-radius:16px!important;box-shadow:0 10px 26px rgba(225,29,72,.45)!important;font-family:Cairo,Tahoma,sans-serif!important;font-weight:800!important;transition:transform .18s ease,box-shadow .18s ease,filter .18s ease!important}\nbutton:hover,.btn:hover,a[class*=btn]:hover{transform:translateY(-3px) scale(1.03)!important;filter:brightness(1.18);box-shadow:0 16px 36px rgba(124,58,237,.6)!important}\nbutton:active{transform:scale(.96)!important}\na{color:#fda4af!important}\ninput,select,textarea{background:rgba(10,14,40,.85)!important;color:#fff!important;border:1.5px solid rgba(167,139,250,.65)!important;border-radius:14px!important;font-family:Cairo,Tahoma,sans-serif!important}\ninput:focus,select:focus,textarea:focus{outline:2px solid #f5c451!important;box-shadow:0 0 0 5px rgba(245,196,81,.25)!important}\ntable{background:rgba(255,255,255,.07)!important;color:#fff!important;border-radius:16px;overflow:hidden}\nth{background:linear-gradient(135deg,#7c3aed,#e11d48)!important;color:#fff!important}\ntd{border-color:rgba(255,255,255,.18)!important;color:#f4f6ff!important}\nimg[src*='school-logo']{filter:drop-shadow(0 10px 24px rgba(245,196,81,.55));animation:bloodIn .8s ease both}\n::-webkit-scrollbar{width:10px}::-webkit-scrollbar-thumb{background:linear-gradient(#e11d48,#7c3aed);border-radius:99px}::-webkit-scrollbar-track{background:#0b1029}\n#bloodHero{position:relative;z-index:5;width:min(1100px,96vw);margin:14px auto 22px;padding:26px 20px;text-align:center;border-radius:30px;background:linear-gradient(135deg,rgba(225,29,72,.28),rgba(124,58,237,.30),rgba(34,211,238,.20));border:1.5px solid rgba(245,196,81,.65);box-shadow:0 24px 60px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.4);backdrop-filter:blur(16px);animation:bloodIn .8s ease both;overflow:hidden}\n#bloodHero img{width:104px;height:104px;object-fit:contain;border-radius:24px;background:rgba(255,255,255,.92);padding:8px;box-shadow:0 14px 34px rgba(0,0,0,.5)}\n#bloodHero .bh-title{font-size:clamp(28px,6vw,52px);font-weight:900;line-height:1.25;margin:12px 0 4px;background:linear-gradient(90deg,#fff,#f5c451,#fb7185,#a78bfa,#fff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:bloodShine 6s linear infinite}\n#bloodHero .bh-sub{font-size:clamp(15px,3vw,20px);color:#ffe9a8;font-weight:700}\n#bloodHero .bh-badges{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:16px}\n#bloodHero .bh-badges span{background:rgba(7,11,30,.65);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:8px 16px;font-weight:800;color:#fff;box-shadow:0 8px 20px rgba(0,0,0,.35)}\n#bloodRibbon{position:sticky;top:0;z-index:9998;text-align:center;padding:8px 12px;font:800 14px Cairo,Tahoma,sans-serif;color:#fff;background:linear-gradient(90deg,#e11d48,#7c3aed,#0891b2,#e11d48);background-size:200% auto;animation:bloodShine 8s linear infinite;box-shadow:0 8px 24px rgba(0,0,0,.45)}\nbutton,.btn{min-height:48px}button:focus-visible,a:focus-visible{outline:3px solid #f5c451!important;outline-offset:2px}[class*=card]:hover{transform:translateY(-4px)}@media(max-width:640px){#bloodHero{padding:18px 12px}#bloodHero img{width:76px;height:76px}button,.btn{min-height:52px;font-size:17px}}\n@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}\n";
 (document.head||document.documentElement).appendChild(st);
 const path=location.pathname;
 const inSub=/\/(activities|smart-cards|new)\//.test(path);
 const logo=(inSub?"../":"")+"assets/media/images/school-logo.svg";
 const isHome=/(^|\/)(index\.html|main\.html)?$/.test(path)&&!document.getElementById("bloodHomeV2");
 if(document.body&&!document.getElementById("bloodRibbon")){
  const r=document.createElement("div");r.id="bloodRibbon";
  r.textContent="🩸 برنامج الأنشطة الصفية التفاعلية — محرك Blood سريع • صوت واحد نظيف بلا تداخل 🔊";
  document.body.insertBefore(r,document.body.firstChild);}
 if(isHome&&document.body&&!document.getElementById("bloodHero")){
  const h=document.createElement("div");h.id="bloodHero";
  h.innerHTML='<img src="'+logo+'" alt="شعار المدرسة"><div class="bh-title">برنامج الأنشطة الصفية التفاعلية</div><div class="bh-sub">مدرسة أبو القاسم الزهراوي للتعليم الأساسي (5-9)</div><div class="bh-badges"><span>🎯 23 نشاطًا</span><span>👥 842 طالبًا • 22 شعبة</span><span>🩸 محرك Blood WebAssembly</span><span>🔊 مؤثرات صوتية</span></div>';
  const rib=document.getElementById("bloodRibbon");
  if(rib&&rib.nextSibling)document.body.insertBefore(h,rib.nextSibling);else document.body.appendChild(h);}

 if(isHome&&document.body&&!document.getElementById("bloodNew")){
  const n=document.createElement("div");n.id="bloodNew";
  n.style.cssText="width:min(1100px,96vw);margin:0 auto 20px;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;position:relative;z-index:5";
  n.innerHTML='<a href="activities/innovative.html" style="text-decoration:none;padding:22px;border-radius:24px;background:linear-gradient(135deg,rgba(245,196,81,.35),rgba(225,29,72,.35));border:1.5px solid rgba(245,196,81,.8);color:#fff!important;box-shadow:0 18px 44px rgba(0,0,0,.5)"><div style="font-size:34px">🧠✨</div><div style="font-size:22px;font-weight:900">أنشطة مبتكرة جديدة</div><div>بطاقة خروج • فكّر-زاوج-شارك • صيّاد الأخطاء • الزوايا الأربع • تقدير ذكي • فرق عادلة</div></a>'
   +'<div style="padding:22px;border-radius:24px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.25);color:#fff"><div style="font-size:34px">🩸</div><div style="font-size:22px;font-weight:900">محرك Blood الموسّع</div><div>23 دالة: عشوائية، إتقان، تقدير، فرق، جسيمات وكونفيتي — تعمل في كل نشاط</div></div>';
  const hero=document.getElementById("bloodHero");
  if(hero&&hero.nextSibling)document.body.insertBefore(n,hero.nextSibling);else document.body.appendChild(n);
  // إخفاء المكرر تربويًا من الواجهة (يبقى في المستودع): اسم عشوائي/برج = قرعة، تحديات قصوى = تحديات
  document.querySelectorAll('a[href*="activities/random.html"],a[href*="activities/tower-game.html"],a[href*="activities/challenges-ultimate.html"]').forEach(function(a){
   const card=a.closest('div,section,article,li')||a;card.style.display='none';a.style.display='none';});
 }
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
    const need=["ca_rng","ca_pick","ca_shuffle_key","ca_score","ca_timer_permille","ca_timer_level","ca_vote_permille","ca_dice","ca_move","ca_grade_permille","ca_hash","ca_wave","ca_team","ca_mastery","ca_estimate_score","ca_particle","ca_confetti_angle"];
    if(need.some(function(k){return typeof ex[k]!=="function"}))throw new Error("دوال Blood ناقصة في المحرك");
    if(ex.ca_score(1,10,0)!==150||ex.ca_dice(7)<1||ex.ca_dice(7)>6)throw new Error("فشل اختبار محرك Blood");
    B=ex;badge("🩸 المحرك العامل: Blood (WebAssembly)",false);return}
   catch(e){lastErr=e}}
  throw lastErr||new Error("تعذر تحميل Blood");
 }catch(e){B=FB;badge("⚙️ المحرك العامل: احتياطي JS — كل الأنشطة تعمل كاملة",true)}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){beautify();loadBlood()});
else{beautify();loadBlood()}
})();
/* مدير الصوت الواحد — إصلاح جذري لتداخل الأصوات
   قاعدة واحدة: صوت واحد فقط في أي لحظة، في كل الأنشطة.
   - يعترض كل Audio وHowl قبل التشغيل: يوقف السابق فورًا.
   - أولويات: فوز/نهاية(3) > صحيح/خطأ/تصفيق(2) > نقر/اختيار(1)،
     فلا يقطع نقرٌ صوتَ فوزٍ يعمل، والأعلى يقطع الأدنى.
   - لا مؤثرات مولّدة عند كل نقرة (كانت سبب التداخل مع أصوات المكتبة).
   - زر كتم واحد يحفظ اختياره ويوقف كل شيء فورًا. */
(function(){
"use strict";
var BASE="https://sc1561.github.io/Class-activities-/assets/media/sounds/";
var LIB={click:"Click.mp3",select:"select.mp3",correct:"clap.mp3",wrong:"wrong_answer.mp3",
 win:"win.mp3",fanfare:"win.mp3",countdown:"countdown-beep.mp3",countdownEnd:"end-timer.mp3",
 draw:"name-start.mp3",drawStop:"name-stop.mp3",timerStart:"start-timer.mp3",
 notify:"Notification.mp3",flip:"select.mp3",dice:"Click.mp3",vote:"select.mp3",
 story:"Notification.mp3",bomb:"end-timer.mp3",tick:"countdown-beep.mp3",hover:null};
var muted=false;try{muted=localStorage.getItem("blood_sound_muted")==="1"}catch(e){}
var current=null,currentPrio=0,currentAt=0,lastKey="",lastAt=0;
function priorityOf(src){var u=String(src||"").toLowerCase();
 if(/win|victory|explosion|perfect|end-timer|fanfare|epic|crown/.test(u))return 3;
 if(/clap|wrong|correct|bomb|achievement|bonus|horn|bell|name-stop/.test(u))return 2;
 return 1}
function stopEl(el){try{el.pause();el.currentTime=0}catch(e){}}
function stopAll(){if(current&&current.el)stopEl(current.el);
 if(window.Howler&&Howler.stop)try{Howler.stop()}catch(e){}
 current=null;currentPrio=0}
function gate(src){
 if(muted)return false;
 var now=Date.now(),key=String(src||"");
 if(key===lastKey&&now-lastAt<150)return false; /* منع التكرار المزدوج */
 var prio=priorityOf(src);
 var playing=current&&current.el&&!current.el.paused&&!current.el.ended;
 if(playing&&currentPrio>prio&&now-currentAt<4000)return false; /* الأدنى لا يقطع الأعلى */
 stopAll();lastKey=key;lastAt=now;currentPrio=prio;currentAt=now;return true}
if(typeof HTMLAudioElement!=="undefined"&&HTMLAudioElement.prototype){
 var nativePlay=HTMLAudioElement.prototype.play;
 HTMLAudioElement.prototype.play=function(){
  if(!gate(this.currentSrc||this.src))return Promise.resolve();
  try{this.volume=Math.min(this.volume||1,0.9)}catch(e){}
  current={el:this};
  var r=nativePlay.apply(this,arguments);
  return r&&r.catch?r.catch(function(){}):Promise.resolve()};}
function wrapHowl(){if(!window.Howl||window.Howl.__caWrapped)return;
 window.Howl.__caWrapped=true;
 var hp=window.Howl.prototype.play;
 window.Howl.prototype.play=function(){
  var src=(this._src&&(this._src[0]||this._src))||"";
  if(!gate(src))return -1;
  current={el:null};return hp.apply(this,arguments)}}
wrapHowl();var tries=0;var iv=setInterval(function(){wrapHowl();if(window.Howl||++tries>20)clearInterval(iv)},500);
function play(name){var f=LIB[name];if(!f||muted)return false;
 var a=new Audio(BASE+f);a.play();return true}
var S={};Object.keys(LIB).forEach(function(k){S[k]=function(){return play(k)}});
window.BloodSounds=S;
window.SoundManager={play:play,stopAll:stopAll,priorityOf:priorityOf,
 isMuted:function(){return muted},
 setMuted:function(v){muted=!!v;try{localStorage.setItem("blood_sound_muted",muted?"1":"0")}catch(e){}
  if(muted)stopAll();paint();return muted},
 toggle:function(){return window.SoundManager.setMuted(!muted)},
 _state:function(){return{muted:muted,prio:currentPrio,playing:!!(current&&current.el&&!current.el.paused)}}};
window.BloodSoundMuted=function(){return muted};
document.addEventListener("visibilitychange",function(){if(document.hidden)stopAll()});
window.addEventListener("pagehide",stopAll);
function paint(){var b=document.getElementById("bloodSoundBtn");
 if(b)b.textContent=muted?"🔇 الصوت: مكتوم":"🔊 الصوت: يعمل"}
function button(){try{
 if(document.getElementById("bloodSoundBtn"))return;
 var b=document.createElement("button");b.id="bloodSoundBtn";paint0(b);
 b.style.cssText="position:fixed;bottom:10px;inset-inline-end:10px;z-index:99999;padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.45);background:rgba(0,77,64,.92);color:#fff;font:700 13px Cairo,Tahoma,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35);min-height:40px";
 b.onclick=function(ev){ev.stopPropagation();window.SoundManager.toggle();paint0(b);
  if(!muted)play("select")};
 (document.body||document.documentElement).appendChild(b);}catch(e){}}
function paint0(b){b.textContent=muted?"🔇 الصوت: مكتوم":"🔊 الصوت: يعمل"}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",button);else button();
})();
