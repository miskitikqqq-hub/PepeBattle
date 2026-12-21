// ==========================================
// PEPE BATTLE 0.5.0
// JACKPOT ONLINE
// PART 1/4
// ==========================================

(function(){

"use strict";

if(window.pbJackpotLoaded)return;

if(typeof pb==="undefined"){
 console.error("JACKPOT: Supabase not ready");
 return;
}

window.pbJackpotLoaded=true;

const db=pb;

const VERSION="0.5.0";

const trainingJackpot=window.jackpot;

const el=id=>document.getElementById(id);

const fmt=n=>Number(n??0).toLocaleString("uk-UA");

const pc=n=>fmt(n)+" PC";

const colors=[
 "#65f69b",
 "#c498ff",
 "#ffac65",
 "#62dfff",
 "#ffdc65",
 "#ff749d",
 "#7c94ff",
 "#49ead2",
 "#f296ff",
 "#b4fc62",
 "#ff826b",
 "#73b7ff",
 "#d9a0ff",
 "#ffc36b",
 "#55fbb5",
 "#ff8bcb",
 "#99efff",
 "#e8ed77",
 "#ac9eff",
 "#70ffcd",
 "#ff9364",
 "#5bcbff",
 "#df83ff",
 "#b9ff83",
 "#ff7392",
 "#86aaff",
 "#fbd67a",
 "#77e2ca",
 "#e589bc",
 "#8af3ff"
];

let state=null;
let active=false;
let loading=false;
let sending=false;
let generation=0;
let operation=0;
let serverOffset=0;
let lastSync=0;
let pollTimer=null;
let clockTimer=null;
let renderedRound=null;
let lastPlayers="";
let lastHistory="";
let spinKey=null;
let spinAnimation=null;
let announcedRound=null;
let openedUser=null;
let openedGeneration=0;
let previousHistory=null;
let audioContext=null;
let soundOn=true;
let networkError=false;
let pendingBet=null;

try{
 soundOn=localStorage.getItem(
  "pbJackpotSound"
 )!=="off";
}catch(e){}

const css=document.createElement("style");

css.textContent=`

#pjRoot{
 padding:2px;
 color:#eff7ff;
 animation:pjOpen .3s ease;
}

@keyframes pjOpen{
 from{
  opacity:0;
  transform:translateY(12px);
 }
 to{
  opacity:1;
  transform:translateY(0);
 }
}

.pj-title{
 display:flex;
 align-items:center;
 justify-content:space-between;
 gap:8px;
 margin:10px 0;
 padding-right:38px;
}

.pj-title h2{
 color:#effff5;
 font-size:19px;
 font-weight:900;
}

.pj-title h2 span{
 color:#65f69b;
}

.pj-sound{
 background:#263a46;
 width:38px;
 height:35px;
 border-radius:11px;
 font-size:16px;
}

.pj-tabs{
 display:flex;
 gap:6px;
 background:#09141d;
 padding:5px;
 border-radius:14px;
 margin:15px 0;
}

.pj-tabs button{
 flex:1;
 font-size:12px;
 font-weight:800;
 padding:12px 5px;
 border-radius:10px;
 color:#92a9bd;
 background:transparent;
}

.pj-tabs button.active{
 color:#8bffb1;
 background:#185039;
 box-shadow:0 0 14px #65f69b15;
}

.pj-status{
 display:flex;
 align-items:center;
 justify-content:space-between;
 color:#9cb0c2;
 font-size:12px;
 margin:13px 0;
 gap:5px;
}

.pj-online{
 display:flex;
 align-items:center;
 gap:6px;
 color:#78ffac;
 font-size:11px;
 font-weight:800;
}

.pj-dot{
 width:7px;
 height:7px;
 background:#65f69b;
 border-radius:50%;
 box-shadow:0 0 9px #65f69b;
}

.pj-timer-box{
 background:linear-gradient(
  145deg,#132f29,#101f27
 );
 border:1px solid #65f69b30;
 padding:14px;
 border-radius:17px;
 text-align:center;
 margin-bottom:12px;
}

.pj-timer{
 color:#85ffad;
 font-size:34px;
 font-weight:900;
 font-variant-numeric:tabular-nums;
 letter-spacing:1px;
 text-shadow:0 0 20px #65f69b35;
}

.pj-timer-text{
 font-size:12px;
 color:#9eb8b6;
 margin:4px 0 12px;
}

.pj-track{
 width:100%;
 height:6px;
 background:#071a1d;
 overflow:hidden;
 border-radius:20px;
}

.pj-progress{
 height:100%;
 width:0%;
 border-radius:20px;
 background:linear-gradient(
  90deg,#35dc7f,#a1ffb8
 );
 transition:width .15s linear;
}

.pj-danger{
 color:#ff8b82!important;
 text-shadow:0 0 15px #ff67403b;
}

.pj-window{
 position:relative;
 height:117px;
 overflow:hidden;
 margin:13px 0;
 border-radius:17px;
 background:linear-gradient(
  180deg,#09111b,#101d2a
 );
 border:1px solid #364b60;
 box-shadow:inset 0 0 30px #0006;
}

.pj-window::before{
 content:"";
 position:absolute;
 inset:0;
 pointer-events:none;
 background:linear-gradient(
  90deg,
  #07111bd9,
  transparent 25%,
  transparent 75%,
  #07111bd9
 );
 z-index:3;
}

.pj-pointer{
 position:absolute;
 top:0;
 bottom:0;
 left:50%;
 width:3px;
 transform:translateX(-50%);
 background:#a5ffb6;
 box-shadow:0 0 14px #65ff99;
 z-index:5;
 pointer-events:none;
}

.pj-pointer::before,
.pj-pointer::after{
 content:"";
 position:absolute;
 left:50%;
 transform:translateX(-50%);
 border-left:8px solid transparent;
 border-right:8px solid transparent;
}

.pj-pointer::before{
 top:0;
 border-top:10px solid #a5ffb6;
}

.pj-pointer::after{
 bottom:0;
 border-bottom:10px solid #a5ffb6;
}

.pj-strip{
 position:absolute;
 top:16px;
 left:50%;
 display:flex;
 width:max-content;
 will-change:transform;
}

.pj-avatar{
 flex:0 0 70px;
 width:70px;
 height:82px;
 margin:0 4px;
 border:2px solid var(--pj-color);
 background:#1a2b39;
 color:var(--pj-color);
 border-radius:13px;
 display:flex;
 flex-direction:column;
 align-items:center;
 justify-content:center;
 overflow:hidden;
 gap:5px;
}

.pj-avatar svg,
.pj-avatar img{
 width:42px;
 height:42px;
 object-fit:cover;
 border-radius:50%;
}

.pj-avatar-name{
 width:61px;
 text-align:center;
 overflow:hidden;
 white-space:nowrap;
 text-overflow:ellipsis;
 font-size:10px;
 font-weight:800;
}

.pj-avatar-winner{
 box-shadow:0 0 20px var(--pj-color);
 background:#204434;
}

.pj-bank{
 padding:17px 12px;
 text-align:center;
 border-radius:18px;
 background:linear-gradient(
  140deg,#174a34,#102d25
 );
 border:1px solid #65f69b40;
 margin:12px 0;
}

.pj-bank-label{
 font-size:11px;
 color:#a4d5bb;
 font-weight:800;
 letter-spacing:1.5px;
}

.pj-bank-value{
 font-size:29px;
 font-weight:900;
 color:#8affb0;
 margin-top:5px;
 overflow-wrap:anywhere;
}

.pj-info{
 padding:12px 14px;
 border-radius:15px;
 background:#0b1722;
 border:1px solid #ffffff09;
}

.pj-row{
 display:flex;
 align-items:center;
 justify-content:space-between;
 gap:10px;
 padding:7px 0;
 font-size:12px;
 color:#9db2c5;
}

.pj-row b{
 color:#f1f8ff;
 text-align:right;
 overflow-wrap:anywhere;
}

.pj-green{
 color:#75ffaa!important;
}

.pj-gold{
 color:#ffda72!important;
}

.pj-bet{
 padding:14px;
 margin:13px 0;
 background:#101f2b;
 border:1px solid #344653;
 border-radius:17px;
}

.pj-bet input{
 width:100%;
 background:#08131d;
 border:1px solid #354d60;
 outline:none;
 padding:15px 12px;
 border-radius:12px;
 font-size:18px;
 color:white;
 font-weight:800;
 margin-top:8px;
}

.pj-bet input:focus{
 border-color:#65f69b;
 box-shadow:0 0 12px #65f69b15;
}

.pj-quick{
 display:grid;
 grid-template-columns:repeat(5,minmax(0,1fr));
 gap:5px;
 margin:9px 0;
}

.pj-quick button{
 background:#24394a;
 color:#e1eeff;
 padding:11px 2px;
 border-radius:10px;
 font-size:12px;
 font-weight:800;
}

.pj-submit{
 width:100%;
 background:linear-gradient(
  135deg,#9affb4,#39df7e
 );
 color:#082a17;
 border-radius:14px;
 padding:16px 8px;
 font-weight:900;
 font-size:14px;
 box-shadow:0 5px 22px #4aff8525;
}

.pj-submit:disabled{
 opacity:.45;
 box-shadow:none;
}

.pj-message{
 min-height:20px;
 text-align:center;
 font-size:12px;
 line-height:1.5;
 color:#83ffae;
 overflow-wrap:anywhere;
 margin-top:10px;
}

.pj-error{
 color:#ff8d93!important;
}

.pj-section{
 font-size:15px;
 font-weight:900;
 margin:20px 0 10px;
}

.pj-player{
 background:#101e2a;
 border:1px solid #ffffff0a;
 border-left:3px solid var(--pj-color);
 border-radius:13px;
 margin-bottom:7px;
 padding:11px;
}

.pj-player-me{
 background:#16382d;
 border-color:#65f69b45;
}

.pj-player-main{
 display:flex;
 align-items:center;
 gap:9px;
}

.pj-player-image{
 width:40px;
 height:40px;
 flex-shrink:0;
 border-radius:12px;
 overflow:hidden;
 background:#223443;
 display:grid;
 place-items:center;
}

.pj-player-image svg,
.pj-player-image img{
 width:37px;
 height:37px;
 object-fit:cover;
}

.pj-player-name{
 min-width:0;
 flex:1;
 font-size:13px;
 font-weight:800;
 overflow-wrap:anywhere;
}

.pj-player-amount{
 text-align:right;
 font-size:12px;
 font-weight:800;
 font-variant-numeric:tabular-nums;
}

.pj-small{
 color:#91a8bc;
 font-size:11px;
 margin-top:4px;
 line-height:1.5;
}

.pj-player-track{
 margin-top:9px;
 height:4px;
 background:#263b49;
 border-radius:20px;
 overflow:hidden;
}

.pj-player-fill{
 height:100%;
 background:var(--pj-color);
 border-radius:20px;
 transition:width .35s ease;
}

.pj-history{
 background:#0d1b27;
 border:1px solid #ffffff09;
 border-radius:13px;
 padding:12px;
 margin-bottom:7px;
}

.pj-history-top{
 display:flex;
 justify-content:space-between;
 align-items:center;
 gap:8px;
 font-size:12px;
 font-weight:800;
 overflow-wrap:anywhere;
}

.pj-winner{
 background:linear-gradient(
  135deg,#49391b,#1c291d
 );
 border:1px solid #ffdc6560;
 box-shadow:0 0 20px #ffc94515;
 border-radius:18px;
 color:#ffdf81;
 padding:18px 12px;
 text-align:center;
 margin:12px 0;
 animation:pjOpen .4s ease;
 overflow-wrap:anywhere;
}

.pj-winner strong{
 display:block;
 font-size:21px;
 margin:8px 0;
}

.pj-winner[hidden]{
 display:none!important;
}

.pj-empty{
 color:#8ca4ba;
 text-align:center;
 padding:18px 8px;
 border:1px dashed #344758;
 border-radius:13px;
 font-size:12px;
}

.pj-footer{
 font-size:10px;
 color:#7890a5;
 text-align:center;
 margin:18px 0 5px;
}

.pj-warning{
 border-radius:13px;
 padding:12px;
 margin:10px 0;
 font-size:12px;
 text-align:center;
 color:#ffde84;
 background:#ffce4410;
 border:1px solid #ffce4430;
}

@media(max-width:380px){

 .pj-bank-value{
  font-size:24px;
 }

 .pj-title h2{
  font-size:16px;
 }

 .pj-quick button{
  font-size:11px;
 }

 .pj-player-name{
  font-size:12px;
 }

 .pj-bet{
  padding:10px;
 }

 .pj-info{
  padding:10px;
 }

}

`;

document.head.appendChild(css);

// ==========================================
// HELPERS
// ==========================================

function node(tag,cls,text){

 const element=document.createElement(tag);

 if(cls)element.className=cls;

 if(text!==undefined){

  element.textContent=String(text);

 }

 return element;

}

function text(id,value){

 const target=el(id);

 if(target && target.textContent!==String(value)){

  target.textContent=String(value);

 }

}

function message(value,error=false){

 const box=el("pjMessage");

 if(!box)return;

 box.className="pj-message"+(
  error?" pj-error":""
 );

 box.textContent=String(value||"");

}

function playerColor(player){

 const index=Number(player?.color_index);

 if(!Number.isInteger(index)||index<0){

  return colors[0];

 }

 return colors[index%colors.length];

}

function playerName(player){

 const name=String(
  player?.username||"Player"
 );

 const icon=player?.role==="OWNER"
  ?"👑 "
  :player?.role==="VIP"
  ?"💎 "
  :"";

 return icon+name;

}

function chance(value){

 const n=Number(value);

 if(!Number.isFinite(n))return "0.00%";

 return Math.max(
  0,
  Math.min(100,n)
 ).toFixed(2)+"%";

}

function serverNow(){

 return Date.now()+serverOffset;

}

function validTime(value){

 if(!value)return null;

 const time=Date.parse(value);

 return Number.isFinite(time)?time:null;

}

// ==========================================
// AVATARS
// ==========================================

function frogAvatar(player){

 const svg=document.createElementNS(
  "http://www.w3.org/2000/svg",
  "svg"
 );

 svg.setAttribute("viewBox","0 0 120 120");

 const use=document.createElementNS(
  "http://www.w3.org/2000/svg",
  "use"
 );

 use.setAttribute("href","#frog");

 svg.appendChild(use);

 const index=Number(player?.color_index)||0;

 svg.style.filter=
 "hue-rotate("+(index*67)+"deg)";

 return svg;

}

function playerImage(player){

 const value=String(player?.avatar||"").trim();

 if(value){

  try{

   const url=new URL(value,location.href);

   const allowed=
    url.origin===location.origin||
    url.origin===new URL(SUPABASE_URL).origin;

   if(url.protocol==="https:"&&allowed){

    const img=document.createElement("img");

    img.alt="";

    img.referrerPolicy="no-referrer";

    img.decoding="async";

    img.onerror=()=>{

     img.replaceWith(frogAvatar(player));

    };

    img.src=url.href;

    return img;

   }

  }catch(e){}

 }

 return frogAvatar(player);

}

function avatarCard(player){

 const card=node("div","pj-avatar");

 card.style.setProperty(
  "--pj-color",
  playerColor(player)
 );

 card.append(

  playerImage(player),

  node(
   "div",
   "pj-avatar-name",
   playerName(player)
  )

 );

 return card;

}

// ==========================================
// SOUND EFFECTS
// ==========================================

function prepareAudio(){

 if(!soundOn)return;

 try{

  const Audio=
  window.AudioContext||
  window.webkitAudioContext;

  if(!Audio)return;

  if(!audioContext){

   audioContext=new Audio();

  }

  if(audioContext.state==="suspended"){

   audioContext.resume().catch(()=>{});

  }

 }catch(e){}

}

function tone(
 frequency=500,
 duration=.07,
 volume=.035,
 delay=0
){

 if(
  !soundOn||
  !audioContext||
  audioContext.state!=="running"
 )return;

 try{

  const oscillator=
  audioContext.createOscillator();

  const gain=audioContext.createGain();

  const start=audioContext.currentTime+delay;

  oscillator.type="sine";

  oscillator.frequency.value=frequency;

  gain.gain.setValueAtTime(volume,start);

  gain.gain.exponentialRampToValueAtTime(
   .0001,
   start+duration
  );

  oscillator.connect(gain);

  gain.connect(audioContext.destination);

  oscillator.start(start);

  oscillator.stop(start+duration);

 }catch(e){}

}

function winSound(){

 tone(523,.25,.05,0);

 tone(659,.25,.05,.12);

 tone(784,.28,.05,.24);

 tone(1046,.5,.055,.38);

}

function toggleSound(){

 soundOn=!soundOn;

 try{

  localStorage.setItem(
   "pbJackpotSound",
   soundOn?"on":"off"
  );

 }catch(e){}

 text("pjSound",soundOn?"🔊":"🔇");

 if(soundOn){

  prepareAudio();

  tone(720,.15);

 }

}

// END JACKPOT PART 1/4
  // ==========================================
// JACKPOT ONLINE 0.5.0
// PART 2/4
// INTERFACE + PLAYERS + HISTORY
// ==========================================

function openJackpot(){

 if(typeof busy!=="undefined"&&busy)return;

 if(active&&el("pjRoot"))return;

 stopJackpot();

 prepareAudio();

 active=true;

 generation++;

 state=null;

 renderedRound=null;

 lastPlayers="";

 lastHistory="";

 spinKey=null;

 announcedRound=null;

 previousHistory=null;

 networkError=false;

 lastSync=0;

 openedUser=pbCurrentUser?.id||null;

 openedGeneration=pbUserGeneration;

 show(`

 <div id="pjRoot">

  <div class="pj-title">

   <h2>🏆 JACKPOT <span>ONLINE</span></h2>

   <button
    type="button"
    class="pj-sound"
    id="pjSound"
    aria-label="Звук">
    ${soundOn?"🔊":"🔇"}
   </button>

  </div>

  <div class="pj-tabs">

   <button
    type="button"
    class="active"
    id="pjOnline">
    🟢 ONLINE
   </button>

   <button
    type="button"
    id="pjTraining">
    🤖 ТРЕНУВАННЯ
   </button>

  </div>

  <div class="pj-online">

   <span class="pj-dot"
    id="pjDot"></span>

   <span id="pjConnection">
    Підключення до сервера...
   </span>

  </div>

  <div class="pj-status">

   <span id="pjRound">
    Раунд №—
   </span>

   <span id="pjCount">
    👥 0 / 30
   </span>

  </div>

  <div class="pj-timer-box">

   <div class="pj-timer"
    id="pjTimer">
    --:--
   </div>

   <div class="pj-timer-text"
    id="pjTimerText">
    Отримання стану гри...
   </div>

   <div class="pj-track">

    <div
     class="pj-progress"
     id="pjProgress">
    </div>

   </div>

  </div>

  <div class="pj-window"
   id="pjWindow">

   <div class="pj-strip"
    id="pjStrip">
   </div>

   <div class="pj-pointer"></div>

  </div>

  <div
   id="pjWinner"
   class="pj-winner"
   role="status"
   hidden>
  </div>

  <div class="pj-bank">

   <div class="pj-bank-label">
    ЗАГАЛЬНИЙ БАНК
   </div>

   <div class="pj-bank-value"
    id="pjBank">
    — PC
   </div>

  </div>

  <div class="pj-info">

   <div class="pj-row">

    <span>🎟️ Твоя ставка</span>

    <b id="pjMyBet">—</b>

   </div>

   <div class="pj-row">

    <span>🎯 Твій шанс</span>

    <b class="pj-green"
     id="pjChance">—</b>

   </div>

   <div class="pj-row">

    <span id="pjFeeLabel">
     🐸 PEPE FUND · 5%
    </span>

    <b class="pj-gold"
     id="pjFee">—</b>

   </div>

   <div class="pj-row">

    <span>🏆 Виграш із банку</span>

    <b class="pj-green"
     id="pjPayout">—</b>

   </div>

  </div>

  <div class="pj-bet">

   <div class="pj-row">

    <span>💰 Твій баланс</span>

    <b class="pj-green"
     id="pjBalance">—</b>

   </div>

   <input
    type="text"
    inputmode="numeric"
    autocomplete="off"
    maxlength="7"
    id="pjAmount"
    value="1000"
    placeholder="Сума ставки"
    aria-label="Сума ставки PC">

   <div class="pj-quick">

    <button type="button"
     data-pj-action="100">
     +100
    </button>

    <button type="button"
     data-pj-action="1000">
     +1K
    </button>

    <button type="button"
     data-pj-action="half">
     ½
    </button>

    <button type="button"
     data-pj-action="double">
     ×2
    </button>

    <button type="button"
     data-pj-action="max">
     MAX
    </button>

   </div>

   <div class="pj-row">

    <span>Ліміт додаткової ставки</span>

    <b id="pjLimit">—</b>

   </div>

   <div class="pj-row">

    <span>Шанс після ставки</span>

    <b class="pj-green"
     id="pjPreviewChance">—</b>

   </div>

   <button
    type="button"
    id="pjSubmit"
    class="pj-submit"
    disabled>
    ЗАВАНТАЖЕННЯ...
   </button>

   <div class="pj-message"
    id="pjMessage"
    role="status"
    aria-live="polite">
   </div>

   <div
    class="pj-small"
    style="text-align:center">
    Мінімум 100 PC · До 1 000 000 PC
    на раунд
   </div>

  </div>

  <div
   class="pj-warning"
   id="pjWarning"
   hidden>
  </div>

  <div class="pj-section"
   id="pjPlayersTitle">
   👥 УЧАСНИКИ
  </div>

  <div id="pjPlayers">

   <div class="pj-empty">
    Завантаження гравців...
   </div>

  </div>

  <div class="pj-section">
   📜 ОСТАННІ РАУНДИ
  </div>

  <div id="pjHistory">

   <div class="pj-empty">
    Завантаження історії...
   </div>

  </div>

  <div class="pj-footer">
   PEPE BATTLE • ${VERSION}
   <br><br>
   Pepe Coin — віртуальні монети
   без грошової цінності.
  </div>

 </div>

 `);

 el("pjSound").onclick=toggleSound;

 el("pjOnline").onclick=()=>{

  if(!loading){

   syncJackpot();

  }

 };

 el("pjTraining").onclick=openTraining;

 el("pjAmount").addEventListener(
  "input",
  updateBetPreview
 );

 el("pjAmount").addEventListener(
  "keydown",
  e=>{

   if(e.key==="Enter"){

    e.preventDefault();

    el("pjSubmit")?.click();

   }

  }
 );

 document.querySelectorAll(
  "#pjRoot [data-pj-action]"
 ).forEach(button=>{

  button.onclick=()=>{

   quickBet(button.dataset.pjAction);

  };

 });

 el("pjSubmit").onclick=submitJackpotBet;

 drawWaitingStrip([]);

 startJackpot();

}

// ==========================================
// TRAINING
// ==========================================

function openTraining(){

 if(sending){

  message(
   "Зачекай завершення запиту.",
   true
  );

  return;

 }

 if(typeof trainingJackpot!=="function"){

  message(
   "Тренувальний режим недоступний.",
   true
  );

  return;

 }

 stopJackpot();

 trainingJackpot();

 const content=el("content");

 if(!content)return;

 const tabs=node("div","pj-tabs");

 const online=node(
  "button",
  "",
  "🟢 ONLINE"
 );

 const training=node(
  "button",
  "active",
  "🤖 ТРЕНУВАННЯ"
 );

 online.type="button";

 training.type="button";

 online.onclick=()=>{

  if(typeof busy!=="undefined"&&busy)return;

  openJackpot();

 };

 tabs.append(online,training);

 const title=content.querySelector("h2");

 if(title){

  title.after(tabs);

 }else{

  content.prepend(tabs);

 }

}

// ==========================================
// BET INPUT
// ==========================================

function getAmount(){

 const field=el("pjAmount");

 if(!field)return 0;

 const value=field.value.trim();

 if(!/^[0-9]{1,7}$/.test(value)){

  return 0;

 }

 const amount=Number(value);

 return Number.isSafeInteger(amount)
  ?amount:0;

}

function maxAvailable(){

 if(!state)return 0;

 if(pbServerBalance===null)return 0;

 const limit=Number(
  state.max_additional_bet??0
 );

 const balance=Number(pbServerBalance);

 if(
  !Number.isSafeInteger(limit)||
  !Number.isSafeInteger(balance)
 )return 0;

 return Math.max(
  0,
  Math.min(limit,balance,1000000)
 );

}

function quickBet(action){

 if(sending||pendingBet)return;

 const input=el("pjAmount");

 if(!input||input.disabled)return;

 let amount=getAmount();

 const max=maxAvailable();

 if(max<100)return;

 switch(action){

  case "100":

   amount+=100;

   break;

  case "1000":

   amount+=1000;

   break;

  case "half":

   amount=Math.floor(amount/2);

   break;

  case "double":

   amount*=2;

   break;

  case "max":

   amount=max;

   break;

  default:

   return;

 }

 input.value=String(
  Math.max(
   100,
   Math.min(max,amount)
  )
 );

 updateBetPreview();

 tone(440,.045,.018);

}

function updateBetPreview(){

 const submit=el("pjSubmit");

 const input=el("pjAmount");

 if(!submit||!input)return;

 const amount=getAmount();

 const max=maxAvailable();

 const min=Number(
  state?.settings?.min_bet??100
 );

 const bank=Number(state?.total_bank??0);

 const myBet=Number(state?.my_bet??0);

 const valid=
  Number.isSafeInteger(amount)&&
  amount>=min&&
  amount<=max;

 text(
  "pjBalance",
  pbServerBalance===null
   ?"—":pc(pbServerBalance)
 );

 text(
  "pjLimit",
  state?pc(max):"—"
 );

 text(
  "pjPreviewChance",
  valid&&state?.can_bet===true
   ?chance(
     (myBet+amount)/
     (bank+amount)*100
    )
   :"—"
 );

 const deadline=validTime(state?.deadline);

 const expired=
  deadline!==null&&
  serverNow()>=deadline;

 const stale=
  !lastSync||
  Date.now()-lastSync>8000;

 const loggedIn=
  Boolean(pbCurrentUser)&&
  pbSessionReady;

 const locked=
  sending||
  Boolean(pendingBet);

 input.disabled=locked||!loggedIn||pbBlocked;

 document.querySelectorAll(
  "#pjRoot [data-pj-action]"
 ).forEach(button=>{

  button.disabled=
   locked||
   !loggedIn||
   pbBlocked||
   !state||
   max<min;

 });

 submit.disabled=true;

 if(sending){

  submit.textContent="⏳ ОБРОБКА СТАВКИ...";

  return;

 }

 if(!pbSessionReady){

  submit.textContent="ПЕРЕВІРКА АКАУНТА...";

  return;

 }

 if(!loggedIn){

  submit.disabled=false;

  submit.textContent="УВІЙТИ В АКАУНТ";

  return;

 }

 if(pbBlocked){

  submit.textContent="АКАУНТ ЗАБЛОКОВАНО";

  return;

 }

 if(!navigator.onLine){

  submit.textContent="НЕМАЄ ІНТЕРНЕТУ";

  return;

 }

 if(pendingBet){

  submit.disabled=false;

  submit.textContent="↻ ПЕРЕВІРИТИ СТАВКУ";

  return;

 }

 if(!state||networkError||stale){

  submit.textContent="СИНХРОНІЗАЦІЯ...";

  return;

 }

 if(state.status==="PREPARING"){

  submit.textContent="ПІДГОТОВКА РАУНДУ";

  return;

 }

 if(state.status==="SPINNING"){

  submit.textContent="🎰 РУЛЕТКА ОБЕРТАЄТЬСЯ";

  return;

 }

 if(expired){

  submit.textContent="ЧАС ЗАВЕРШЕНО";

  return;

 }

 if(pbServerBalance===null){

  submit.textContent="ОНОВЛЕННЯ БАЛАНСУ";

  return;

 }

 if(Number(state.my_bet)>=1000000){

  submit.textContent="ЛІМІТ ДОСЯГНУТО";

  return;

 }

 if(state.can_bet!==true){

  submit.textContent="СТАВКИ НЕДОСТУПНІ";

  return;

 }

 if(max<min){

  submit.textContent=
   pbServerBalance<min
    ?"НЕДОСТАТНЬО PC"
    :"ЛІМІТ СТАВКИ";

  return;

 }

 if(!valid){

  submit.textContent=
   amount<min
    ?"МІНІМУМ "+pc(min)
    :"МАКСИМУМ "+pc(max);

  return;

 }

 submit.disabled=false;

 submit.textContent=
  myBet>0
   ?"ДОДАТИ "+pc(amount)
   :"СТАВКА "+pc(amount);

}

// ==========================================
// PARTICIPANTS
// ==========================================

function renderPlayers(players){

 const box=el("pjPlayers");

 if(!box)return;

 const list=Array.isArray(players)
  ?players:[];

 const signature=JSON.stringify(list);

 if(signature===lastPlayers)return;

 lastPlayers=signature;

 box.replaceChildren();

 text(
  "pjPlayersTitle",
  "👥 УЧАСНИКИ · "+list.length
 );

 if(!list.length){

  box.append(

   node(
    "div",
    "pj-empty",
    "🐸 Поки що немає учасників. "+
    "Стань першим!"
   )

  );

  return;

 }

 const fragment=document.createDocumentFragment();

 list.forEach(player=>{

  const card=node(

   "div",

   "pj-player"+(
    player.is_me?" pj-player-me":""
   )

  );

  const color=playerColor(player);

  card.style.setProperty(
   "--pj-color",color
  );

  const main=node(
   "div",
   "pj-player-main"
  );

  const image=node(
   "div",
   "pj-player-image"
  );

  image.appendChild(playerImage(player));

  const name=node(
   "div",
   "pj-player-name"
  );

  const username=node(
   "div",
   "",
   playerName(player)+(
    player.is_me?" · ТИ":""
   )
  );

  username.style.color=color;

  let role="";

  if(player.role==="OWNER"){

   role="OWNER • ";

  }else if(player.role==="VIP"){

   role="VIP • ";

  }

  const info=node(
   "div",
   "pj-small",
   role+"LVL "+Number(player.level||1)
  );

  name.append(username,info);

  const amount=node(
   "div",
   "pj-player-amount"
  );

  const coins=node(
   "div",
   "",
   pc(player.amount)
  );

  const percent=node(
   "div",
   "pj-small",
   chance(player.chance)
  );

  percent.style.color=color;

  amount.append(coins,percent);

  main.append(image,name,amount);

  const track=node(
   "div",
   "pj-player-track"
  );

  const fill=node(
   "div",
   "pj-player-fill"
  );

  fill.style.width=
   Math.min(
    100,
    Math.max(
     0,
     Number(player.chance)||0
    )
   )+"%";

  track.appendChild(fill);

  const tickets=node(
   "div",
   "pj-small",
   "🎟️ Квитки: "+
   fmt(player.ticket_from)+
   " — "+
   fmt(player.ticket_to)
  );

  card.append(main,track,tickets);

  fragment.appendChild(card);

 });

 box.appendChild(fragment);

}

// ==========================================
// HISTORY
// ==========================================

function renderHistory(history){

 const box=el("pjHistory");

 if(!box)return;

 const list=Array.isArray(history)
  ?history.slice(0,10):[];

 const signature=JSON.stringify(list);

 if(signature===lastHistory)return;

 lastHistory=signature;

 box.replaceChildren();

 if(!list.length){

  box.append(

   node(
    "div",
    "pj-empty",
    "Історія завершених раундів порожня"
   )

  );

  return;

 }

 const fragment=document.createDocumentFragment();

 list.forEach(round=>{

  const card=node(
   "div",
   "pj-history"
  );

  const top=node(
   "div",
   "pj-history-top"
  );

  const name=node(
   "div",
   "",
   "#"+round.round_number+
   " 🏆 "+
   playerName(round)+
   (round.is_me?" · ТИ":"")
  );

  const payout=node(
   "div",
   "pj-green",
   pc(round.payout)
  );

  top.append(name,payout);

  const info=node(
   "div",
   "pj-small",
   "Банк: "+pc(round.total_bank)+
   " • Шанс: "+chance(round.chance)+
   " • 👥 "+round.players_count
  );

  const ticket=node(
   "div",
   "pj-small",
   "🎟️ Квиток №"+
   fmt(round.winning_ticket)
  );

  card.append(top,info,ticket);

  const time=validTime(round.finished_at);

  if(time!==null){

   card.append(

    node(
     "div",
     "pj-small",
     new Date(time).toLocaleString("uk-UA")
    )

   );

  }

  if(round.is_me){

   card.style.borderColor="#65f69b65";

   card.style.background="#16392d";

  }

  fragment.appendChild(card);

 });

 box.appendChild(fragment);

}

// ==========================================
// WINNER PRESENTATION
// ==========================================

function announceWinner(
 winner,
 roundNumber,
 paid=false
){

 const box=el("pjWinner");

 if(!box||!winner)return;

 const key=String(roundNumber);

 const firstAnnouncement=
  announcedRound!==key;

 announcedRound=key;

 box.replaceChildren();

 box.hidden=false;

 const title=node(
  "div",
  "",
  winner.is_me
   ?"🎉 ТИ ПЕРЕМІГ!"
   :"🏆 ПЕРЕМОЖЕЦЬ РАУНДУ"
 );

 const name=node(
  "strong",
  "",
  playerName(winner)
 );

 const payout=node(
  "div",
  "pj-green",
  pc(winner.payout)
 );

 payout.style.fontSize="23px";

 payout.style.fontWeight="900";

 const info=node(
  "div",
  "pj-small",
  "Раунд №"+roundNumber+
  " • Шанс "+chance(winner.chance)
 );

 const ticket=node(
  "div",
  "pj-small",
  "🎟️ Виграшний квиток №"+
  fmt(winner.winning_ticket)
 );

 const payment=node(
  "div",
  "pj-small",
  paid
   ?"✅ Виплату підтверджено сервером"
   :"⏳ Очікуємо підтвердження виплати"
 );

 box.append(
  title,
  name,
  payout,
  info,
  ticket,
  payment
 );

 if(firstAnnouncement){

  if(winner.is_me){

   winSound();

  }else{

   tone(620,.2,.035);

   tone(780,.25,.035,.15);

  }

 }

}

function hideWinner(){

 const box=el("pjWinner");

 if(!box)return;

 box.hidden=true;

 box.replaceChildren();

}

// ==========================================
// CONNECTION STATUS
// ==========================================

function connectionStatus(
 label,
 connected=true
){

 const dot=el("pjDot");

 const connection=el("pjConnection");

 if(connection){

  connection.textContent=label;

  connection.style.color=
   connected?"#78ffac":"#ff9898";

 }

 if(dot){

  dot.style.background=
   connected?"#65f69b":"#ff7171";

  dot.style.boxShadow=
   connected
    ?"0 0 9px #65f69b"
    :"0 0 9px #ff7171";

 }

}

function warning(value=""){

 const box=el("pjWarning");

 if(!box)return;

 box.hidden=!value;

 box.textContent=value;

}

// ==========================================
// GENERAL SERVER STATE DISPLAY
// ==========================================

function renderRoundInfo(data){

 if(!data||!el("pjRoot"))return;

 if(data.status==="PREPARING"){

  text("pjRound","Підготовка раунду");

  text("pjCount","👥 —");

  text("pjBank","— PC");

  text("pjMyBet","—");

  text("pjChance","—");

  text("pjFee","—");

  text("pjPayout","—");

  updateBetPreview();

  return;

 }

 const bank=Number(data.total_bank||0);

 const mine=Number(data.my_bet||0);

 const myChance=
  bank>0?mine/bank*100:0;

 text(
  "pjRound",
  "Раунд №"+data.round_number
 );

 text(
  "pjCount",
  "👥 "+
  data.players_count+
  " / "+
  (data.settings?.max_players||30)
 );

 text("pjBank",pc(bank));

 text("pjMyBet",pc(mine));

 text("pjChance",chance(myChance));

 text(
  "pjFeeLabel",
  "🐸 PEPE FUND · "+
  data.fee_percent+"%"
 );

 text(
  "pjFee",
  pc(data.fee_amount)
 );

 text(
  "pjPayout",
  pc(data.payout)
 );

 renderPlayers(data.players);

 renderHistory(data.history);

 updateBetPreview();

}

// END JACKPOT PART 2/4
  // ==========================================
// JACKPOT ONLINE — PART 3/4
// SERVER SYNC / TIMER / ROULETTE
// ==========================================

let syncSerial=0;
let stripSignature="";
let lastTickIndex=-1;
let lastWalletRound=null;
let syncController=null;

function sameJackpotUser(){
  return (
    openedUser===(pbCurrentUser?.id||null)&&
    openedGeneration===pbUserGeneration
  );
}

function jackpotVisible(){
  return !!(
    active&&
    el("pjRoot")&&
    el("modal")?.open
  );
}

function refreshJackpotWallet(){
  if(!pbCurrentUser||pbBlocked)return;

  if(typeof pbRefreshWallet!=="function")return;

  const currentGeneration=generation;

  Promise.resolve(pbRefreshWallet())
    .then(()=>{
      if(
        active&&
        currentGeneration===generation&&
        sameJackpotUser()&&
        el("pjRoot")
      ){
        updateBetPreview();
      }
    })
    .catch(()=>{});
}

function cancelJackpotAnimation(){
  if(spinAnimation){
    try{
      spinAnimation.cancel();
    }catch(e){}
  }

  spinAnimation=null;
  spinKey=null;
  lastTickIndex=-1;
}

function drawWaitingStrip(players){
  const strip=el("pjStrip");

  if(!strip)return;

  const list=Array.isArray(players)?players:[];

  const signature=JSON.stringify(
    list.map(p=>[
      p.username,
      p.avatar,
      p.role,
      p.amount,
      p.color_index
    ])
  );

  if(
    stripSignature===signature&&
    strip.children.length&&
    !spinKey
  )return;

  cancelJackpotAnimation();

  stripSignature=signature;

  strip.replaceChildren();
  strip.style.transition="none";
  strip.style.transform="translateX(-663px)";

  const fragment=document.createDocumentFragment();

  for(let i=0;i<17;i++){
    if(list.length){
      const player=list[i%list.length];

      fragment.appendChild(
        avatarCard(player)
      );
    }else{
      const card=node("div","pj-avatar");

      card.style.opacity=".38";

      const placeholder={
        username:"???",
        color_index:i%colors.length,
        avatar:null,
        role:""
      };

      card.appendChild(
        frogAvatar(placeholder)
      );

      card.appendChild(
        node("small","","???")
      );

      fragment.appendChild(card);
    }
  }

  strip.appendChild(fragment);
}

function findServerWinner(data){
  if(!data?.winner)return null;

  const ticket=Number(
    data.winner.winning_ticket
  );

  if(!Number.isSafeInteger(ticket))return null;

  return data.players.find(player=>
    ticket>=Number(player.ticket_from)&&
    ticket<=Number(player.ticket_to)
  )||null;
}

// Decorative cards only.
// The winning card always comes from the server.

function decorativePlayer(players,index,round){
  if(players.length===1)return players[0];

  let seed=(
    Math.imul(index+71,1664525)+
    Math.imul(Number(round)||1,1013904223)
  )>>>0;

  seed^=seed>>>16;
  seed=Math.imul(seed,2246822507)>>>0;
  seed^=seed>>>13;

  const total=players.reduce(
    (sum,p)=>sum+Number(p.amount||0),0
  );

  if(total<=0){
    return players[index%players.length];
  }

  let value=((seed>>>0)/4294967296)*total;

  for(const player of players){
    value-=Number(player.amount||0);

    if(value<0)return player;
  }

  return players[players.length-1];
}

function startServerSpin(data){
  const strip=el("pjStrip");

  if(!strip)return;

  const start=validTime(data.spin_started_at);
  const end=validTime(data.spin_ends_at);

  const winner=findServerWinner(data);

  if(
    start===null||
    end===null||
    end<=start||
    !winner||
    !data.players.length
  ){
    warning(
      "Очікуємо повні дані результату від сервера."
    );
    return;
  }

  const key=String(data.round_id);

  const duration=end-start;

  const elapsed=Math.max(
    0,
    Math.min(duration,serverNow()-start)
  );

  // Do not restart the same round on every poll.

  if(spinKey===key){
    if(spinAnimation){
      try{
        const current=Number(
          spinAnimation.currentTime||0
        );

        if(Math.abs(current-elapsed)>350){
          spinAnimation.currentTime=elapsed;
        }
      }catch(e){}
    }

    if(elapsed>=duration){
      finishServerSpin(data);
    }

    return;
  }

  cancelJackpotAnimation();

  spinKey=key;
  stripSignature="";

  hideWinner();

  strip.replaceChildren();

  const fragment=document.createDocumentFragment();

  const target=70;
  const cards=79;

  for(let i=0;i<cards;i++){
    const player=i===target
      ?winner
      :decorativePlayer(
        data.players,
        i,
        data.round_number
      );

    const card=avatarCard(player);

    if(i===target){
      card.dataset.winner="1";
    }

    fragment.appendChild(card);
  }

  strip.appendChild(fragment);

  const from=-(8*78+39);
  const to=-(target*78+39);

  strip.style.transition="none";
  strip.style.transform=
    "translateX("+from+"px)";

  const reduced=window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if(elapsed>=duration){
    finishServerSpin(data);
    return;
  }

  if(
    !reduced&&
    typeof strip.animate==="function"
  ){
    spinAnimation=strip.animate(
      [
        {
          transform:"translateX("+from+"px)"
        },
        {
          transform:"translateX("+to+"px)"
        }
      ],
      {
        duration:duration,
        easing:"cubic-bezier(.12,.69,.13,1)",
        fill:"both"
      }
    );

    spinAnimation.currentTime=elapsed;

    spinAnimation.onfinish=()=>{
      if(
        active&&
        spinKey===key&&
        state?.round_id===data.round_id&&
        serverNow()>=end
      ){
        finishServerSpin(data);
      }
    };
  }

  if(elapsed<700){
    tone(380,.12,.04);
  }
}

function finishServerSpin(data){
  if(!active||!data?.winner)return;

  if(spinKey!==String(data.round_id))return;

  const strip=el("pjStrip");

  if(!strip)return;

  const end=validTime(data.spin_ends_at);

  if(end===null||serverNow()<end)return;

  if(spinAnimation){
    try{
      spinAnimation.onfinish=null;
      spinAnimation.cancel();
    }catch(e){}

    spinAnimation=null;
  }

  strip.style.transform=
    "translateX("+(-(70*78+39))+"px)";

  const winnerCard=strip.querySelector(
    '[data-winner="1"]'
  );

  if(winnerCard){
    winnerCard.classList.add(
      "pj-avatar-winner"
    );
  }

  if(announcedRound!==String(data.round_number)){
    announceWinner(
      data.winner,
      data.round_number,
      false
    );
  }
}

function updateSpinSound(data){
  if(
    !soundOn||
    document.hidden||
    !spinAnimation||
    !data
  )return;

  try{
    const progress=
      spinAnimation.effect
        .getComputedTiming().progress;

    if(progress===null)return;

    const index=Math.floor(
      8+62*progress
    );

    if(
      index!==lastTickIndex&&
      index<70
    ){
      lastTickIndex=index;

      tone(
        410+index*3,
        .027,
        .012
      );
    }
  }catch(e){}
}

function setJackpotTimer(
  value,
  label,
  progress=0,
  danger=false
){
  text("pjTimer",value);
  text("pjTimerText",label);

  const timer=el("pjTimer");
  const bar=el("pjProgress");

  if(timer){
    timer.classList.toggle(
      "pj-danger",
      danger
    );
  }

  if(bar){
    bar.style.width=
      Math.max(0,Math.min(100,progress))+"%";
  }
}

function formatJackpotTime(seconds){
  const value=Math.max(
    0,
    Math.ceil(seconds)
  );

  const minutes=Math.floor(value/60);
  const rest=value%60;

  return (
    String(minutes).padStart(2,"0")+
    ":"+
    String(rest).padStart(2,"0")
  );
}

function updateJackpotClock(){
  if(!active)return;

  if(!jackpotVisible()){
    stopJackpot();
    return;
  }

  if(!sameJackpotUser()){
    stopJackpot();

    if(el("modal")?.open&&el("pjRoot")){
      openJackpot();
    }

    return;
  }

  if(document.hidden)return;

  if(!state){
    setJackpotTimer(
      "--:--",
      "Синхронізація із сервером",
      0
    );

    updateBetPreview();
    return;
  }

  const data=state;
  const now=serverNow();

  const deadline=validTime(data.deadline);

  const remaining=deadline===null
    ?0
    :Math.max(0,(deadline-now)/1000);

  if(data.status==="PREPARING"){
    setJackpotTimer(
      "--:--",
      "Підготовка нового раунду",
      0
    );
  }

  else if(data.status==="WAITING"){
    if(
      Number(data.players_count||0)===0||
      deadline===null
    ){
      setJackpotTimer(
        "--:--",
        "Очікуємо першу ставку",
        100
      );
    }else{
      const duration=Number(
        data.settings?.waiting_seconds||120
      );

      setJackpotTimer(
        formatJackpotTime(remaining),
        remaining>0
          ?"Очікуємо другого гравця"
          :"Очікуємо повернення ставки",
        remaining/duration*100,
        remaining<=10
      );
    }
  }

  else if(data.status==="BETTING"){
    const duration=Number(
      data.settings?.betting_seconds||30
    );

    setJackpotTimer(
      formatJackpotTime(remaining),
      remaining>0
        ?"До початку рулетки"
        :"Сервер визначає переможця",
      remaining/duration*100,
      remaining<=5
    );
  }

  else if(data.status==="SPINNING"){
    const duration=Number(
      data.settings?.spin_seconds||8
    );

    setJackpotTimer(
      formatJackpotTime(remaining),
      remaining>0
        ?"Крутиться рулетка"
        :"Очікуємо виплату від сервера",
      remaining/duration*100,
      false
    );

    if(remaining>0){
      updateSpinSound(data);
    }else{
      finishServerSpin(data);
    }
  }

  if(
    lastSync&&
    Date.now()-lastSync>8000
  ){
    connectionStatus(
      "Синхронізація…",
      false
    );
  }

  updateBetPreview();
}

function processRoundHistory(data){
  if(data.status==="PREPARING")return;

  const history=Array.isArray(data.history)
    ?data.history:[];
  
  const latest=history[0]||null;

  const latestNumber=latest
    ?String(latest.round_number)
    :"";

  if(previousHistory===null){
    previousHistory=latestNumber;
    return;
  }

  if(
    latest&&
    latestNumber!==previousHistory
  ){
    previousHistory=latestNumber;

    if(data.status!=="SPINNING"){
      announceWinner(
        latest,
        latest.round_number,
        true
      );
    }

    refreshJackpotWallet();
  }
}

function applyJackpotState(data){
  if(!active||!el("pjRoot"))return;

  const oldState=state;

  const newRound=data.round_id
    ?String(data.round_id)
    :null;

  const changed=(
    newRound!==null&&
    renderedRound!==null&&
    renderedRound!==newRound
  );

  state=data;

  if(changed){
    cancelJackpotAnimation();

    stripSignature="";
    lastPlayers="";

    if(lastWalletRound!==newRound){
      lastWalletRound=newRound;
      refreshJackpotWallet();
    }

    if(
      oldState?.status==="WAITING"&&
      Number(oldState.my_bet||0)>0&&
      !pendingBet&&
      !sending
    ){
      message(
        "Раунд завершено. Оновлюємо баланс…"
      );
    }
  }

  if(newRound!==null){
    renderedRound=newRound;
  }

  if(data.status==="PREPARING"){
    cancelJackpotAnimation();

    stripSignature="";

    drawWaitingStrip([]);
    renderPlayers([]);

    renderRoundInfo(data);
    updateJackpotClock();

    return;
  }

  processRoundHistory(data);

  renderRoundInfo(data);

  if(data.status==="SPINNING"){
    startServerSpin(data);
  }else{
    drawWaitingStrip(data.players);
  }

  updateJackpotClock();
}

function validJackpotState(data){
  if(!data||data.ok!==true)return false;

  if(validTime(data.server_time)===null){
    return false;
  }

  if(data.status==="PREPARING"){
    return true;
  }

  if(
    !["WAITING","BETTING","SPINNING"]
      .includes(data.status)
  )return false;

  if(!data.round_id)return false;

  if(!Array.isArray(data.players))return false;
  if(!Array.isArray(data.history))return false;

  return true;
}

async function syncJackpot(){
  if(!active||loading)return;

  if(!jackpotVisible()){
    stopJackpot();
    return;
  }

  if(document.hidden)return;

  if(!sameJackpotUser()){
    stopJackpot();

    if(el("modal")?.open&&el("pjRoot")){
      openJackpot();
    }

    return;
  }

  if(!navigator.onLine){
    networkError=true;

    connectionStatus("Немає мережі",false);

    warning(
      "Немає інтернету. Очікуємо відновлення зв’язку."
    );

    updateBetPreview();
    return;
  }

  loading=true;

  const currentGeneration=generation;
  const serial=++syncSerial;
  const started=Date.now();

  const controller=new AbortController();

  syncController=controller;

  const timeout=setTimeout(()=>{
    controller.abort();
  },10000);

  try{
    const {data,error}=await db
      .rpc("jackpot_state")
      .abortSignal(controller.signal);

    const received=Date.now();

    if(
      !active||
      currentGeneration!==generation||
      serial!==syncSerial||
      !sameJackpotUser()||
      !jackpotVisible()
    )return;

    if(error)throw error;

    if(!validJackpotState(data)){
      throw new Error("Invalid jackpot state");
    }

    const serverTime=validTime(
      data.server_time
    );

    const midpoint=started+
      (received-started)/2;

    const newOffset=serverTime-midpoint;

    if(
      !lastSync||
      Math.abs(newOffset-serverOffset)>1000
    ){
      serverOffset=newOffset;
    }else{
      serverOffset=
        serverOffset*.7+
        newOffset*.3;
    }

    lastSync=received;

    const restored=networkError;

    networkError=false;

    connectionStatus("ONLINE",true);

    warning("");

    applyJackpotState(data);

    if(restored){
      refreshJackpotWallet();
    }

  }catch(error){
    if(
      !active||
      currentGeneration!==generation||
      serial!==syncSerial||
      !sameJackpotUser()
    )return;

    networkError=true;

    connectionStatus(
      "Перепідключення…",
      false
    );

    warning(
      "Не вдалося оновити раунд. "+
      "Повторюємо підключення автоматично."
    );

    updateBetPreview();

    console.warn(
      "JACKPOT STATE:",
      error?.message||error
    );

  }finally{
    clearTimeout(timeout);

    if(
      currentGeneration===generation&&
      serial===syncSerial
    ){
      loading=false;
      syncController=null;
    }

    if(
      active&&
      currentGeneration===generation&&
      serial===syncSerial
    ){
      scheduleJackpotSync();
    }
  }
}

function scheduleJackpotSync(){
  clearTimeout(pollTimer);

  if(!active)return;
  if(document.hidden)return;

  let delay=1800;

  if(networkError){
    delay=3500;
  }

  else if(!state){
    delay=1500;
  }

  else if(state.status==="PREPARING"){
    delay=1000;
  }

  else if(state.status==="SPINNING"){
    delay=1000;
  }

  else if(state.status==="BETTING"){
    delay=1200;
  }

  else if(
    state.status==="WAITING"&&
    Number(state.players_count)>0
  ){
    delay=1500;
  }

  const deadline=validTime(
    state?.deadline
  );

  if(
    deadline!==null&&
    !networkError&&
    deadline-serverNow()<2500
  ){
    delay=700;
  }

  pollTimer=setTimeout(()=>{
    if(active&&!document.hidden){
      syncJackpot();
    }
  },delay);
}

function forceJackpotSync(){
  if(!active)return;

  clearTimeout(pollTimer);

  if(syncController){
    try{
      syncController.abort();
    }catch(e){}
  }

  syncSerial++;
  loading=false;
  syncController=null;

  syncJackpot();
}

function startJackpot(){
  clearTimeout(pollTimer);
  clearInterval(clockTimer);

  stripSignature="";
  lastTickIndex=-1;
  lastWalletRound=null;

  loading=false;
  sending=false;

  serverOffset=0;

  pendingBet=loadPendingBet();

  connectionStatus(
    "Підключення…",
    false
  );

  if(pendingBet){
    message(
      "Знайдено непідтверджену ставку. "+
      "Натисни «Перевірити ставку».",
      true
    );
  }

  updateBetPreview();

  refreshJackpotWallet();

  syncJackpot();

  clockTimer=setInterval(()=>{
    updateJackpotClock();
  },150);
}

function stopJackpot(){
  active=false;

  generation++;
  syncSerial++;
  operation++;

  clearTimeout(pollTimer);
  clearInterval(clockTimer);

  pollTimer=null;
  clockTimer=null;

  if(syncController){
    try{
      syncController.abort();
    }catch(e){}
  }

  syncController=null;

  cancelJackpotAnimation();

  loading=false;
  sending=false;

  state=null;
  lastSync=0;

  renderedRound=null;
  stripSignature="";

  openedUser=null;
  openedGeneration=0;

  pendingBet=null;

  // An unresolved request is NOT deleted
  // from persistent storage here.
}

// END JACKPOT PART 3/4
  // ==========================================
// JACKPOT ONLINE — PART 4/4
// BETS / SECURITY / CONNECTION / LAUNCH
// ==========================================

const pendingStoragePrefix=
  "pbJackpotPending_v1_";

let pendingStorageError=false;

function pendingStorageKey(userId){
  return pendingStoragePrefix+userId;
}

function validJackpotUUID(value){
  return (
    typeof value==="string"&&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
      .test(value)
  );
}

function validPendingBet(value,userId){
  return !!(
    value&&
    value.user_id===userId&&
    validJackpotUUID(value.round_id)&&
    validJackpotUUID(value.request_id)&&
    Number.isSafeInteger(value.amount)&&
    value.amount>=100&&
    value.amount<=1000000
  );
}

function loadPendingBet(){
  pendingStorageError=false;

  const userId=pbCurrentUser?.id;

  if(!userId)return null;

  try{
    const raw=localStorage.getItem(
      pendingStorageKey(userId)
    );

    if(!raw)return null;

    const value=JSON.parse(raw);

    if(!validPendingBet(value,userId)){
      pendingStorageError=true;
      return null;
    }

    return value;

  }catch(error){
    pendingStorageError=true;
    return null;
  }
}

function savePendingBet(request){
  try{
    const key=pendingStorageKey(
      request.user_id
    );

    const existing=localStorage.getItem(key);

    if(existing){
      const old=JSON.parse(existing);

      if(
        !validPendingBet(old,request.user_id)||
        old.request_id!==request.request_id||
        old.round_id!==request.round_id||
        old.amount!==request.amount
      ){
        return false;
      }
    }

    localStorage.setItem(
      key,
      JSON.stringify(request)
    );

    const check=JSON.parse(
      localStorage.getItem(key)
    );

    return (
      validPendingBet(check,request.user_id)&&
      check.request_id===request.request_id&&
      check.round_id===request.round_id&&
      check.amount===request.amount
    );

  }catch(error){
    pendingStorageError=true;
    return false;
  }
}

function clearPendingBet(request){
  try{
    const key=pendingStorageKey(
      request.user_id
    );

    const raw=localStorage.getItem(key);

    if(!raw)return true;

    const stored=JSON.parse(raw);

    if(
      stored.request_id!==request.request_id||
      stored.round_id!==request.round_id||
      stored.amount!==request.amount
    ){
      return false;
    }

    localStorage.removeItem(key);

    return localStorage.getItem(key)===null;

  }catch(error){
    return false;
  }
}

function createJackpotRequest(amount){
  if(
    !window.crypto||
    typeof window.crypto.randomUUID!=="function"
  ){
    return null;
  }

  return {
    user_id:pbCurrentUser.id,
    round_id:state.round_id,
    round_number:state.round_number,
    amount:amount,
    request_id:window.crypto.randomUUID(),
    created_at:Date.now()
  };
}

function jackpotBetError(error){
  const value=String(
    error?.message||""
  );

  const known=[
    "Jackpot Online скоро відкриється",
    "Увійди в акаунт",
    "Недостатньо Pepe Coin",
    "Акаунт заблоковано",
    "Ставка від",
    "Ліміт на раунд",
    "У кімнаті вже",
    "Час приймання ставок завершено",
    "Час очікування завершено",
    "Приймання ставок завершено",
    "Раунд не знайдено",
    "Раунд завершено",
    "ID ставки вже використано"
  ];

  for(const item of known){
    if(value.includes(item)){
      return value;
    }
  }

  return "Сервер відхилив ставку.";
}

function validateNewJackpotBet(){
  if(!state){
    return "Очікуємо дані раунду.";
  }

  if(
    networkError||
    !lastSync||
    Date.now()-lastSync>8000
  ){
    return "Оновлюємо дані раунду.";
  }

  if(
    state.status!=="WAITING"&&
    state.status!=="BETTING"
  ){
    return "Приймання ставок завершено.";
  }

  const deadline=validTime(state.deadline);

  if(
    deadline!==null&&
    serverNow()>=deadline
  ){
    return "Час приймання ставок завершено.";
  }

  if(!state.can_bet){
    return "Ставки зараз недоступні.";
  }

  const amount=getAmount();

  const minimum=Number(
    state.settings?.min_bet||100
  );

  if(
    !Number.isSafeInteger(amount)||
    amount<minimum
  ){
    return "Мінімальна ставка — "+pc(minimum)+".";
  }

  if(
    amount>Number(state.max_additional_bet)
  ){
    return "Перевищено ліміт ставки на раунд.";
  }

  if(
    pbServerBalance===null||
    !Number.isSafeInteger(
      Number(pbServerBalance)
    )
  ){
    return "Очікуємо оновлення балансу.";
  }

  if(amount>Number(pbServerBalance)){
    return "Недостатньо Pepe Coin.";
  }

  return "";
}

function jackpotRequestIsCurrent(
  request,
  currentGeneration,
  currentOperation
){
  return (
    active&&
    jackpotVisible()&&
    generation===currentGeneration&&
    operation===currentOperation&&
    sameJackpotUser()&&
    pbCurrentUser?.id===request.user_id
  );
}

async function sendJackpotRequest(
  request,
  currentGeneration,
  currentOperation
){
  const controller=new AbortController();

  const timeout=setTimeout(()=>{
    controller.abort();
  },15000);

  try{
    const {data,error}=await db
      .rpc("jackpot_place_bet",{
        p_round_id:request.round_id,
        p_amount:request.amount,
        p_request_id:request.request_id
      })
      .abortSignal(controller.signal);

    const current=()=>jackpotRequestIsCurrent(
      request,
      currentGeneration,
      currentOperation
    );

    if(error){
      // A server business rejection is definitive.
      // Network errors are not definitive.

      if(
        error.code==="P0001"&&
        !String(error.message||"")
          .includes("ID ставки вже використано")
      ){
        const cleared=clearPendingBet(request);

        if(!current())return;

        pendingBet=cleared
          ?null
          :loadPendingBet();

        message(
          jackpotBetError(error),
          true
        );

        tone(190,.15,.035);

        refreshJackpotWallet();
        forceJackpotSync();

        return;
      }

      throw error;
    }

    if(
      !data||
      data.ok!==true||
      data.round_id!==request.round_id||
      Number(data.amount)!==request.amount||
      !data.bet_id
    ){
      throw new Error(
        "Unconfirmed jackpot response"
      );
    }

    // A duplicate is a confirmation of the
    // same request, never a second debit.

    const cleared=clearPendingBet(request);

    if(!current())return;

    pendingBet=cleared
      ?null
      :loadPendingBet();

    if(data.duplicate===true){
      message(
        "✅ Ставку "+pc(request.amount)+
        " вже підтверджено. "+
        "Повторного списання немає."
      );
    }else{
      message(
        "✅ Ставку "+pc(request.amount)+
        " прийнято сервером!"
      );

      tone(560,.08,.035);
      tone(790,.11,.035,.09);
    }

    // Never calculate or apply wallet changes
    // directly in the browser.

    refreshJackpotWallet();

    lastSync=0;

    forceJackpotSync();

  }catch(error){
    if(
      !jackpotRequestIsCurrent(
        request,
        currentGeneration,
        currentOperation
      )
    )return;

    pendingBet=loadPendingBet()||request;

    message(
      "⚠️ Відповідь сервера не підтверджена. "+
      "Натисни «Перевірити ставку». "+
      "Буде використано той самий ID.",
      true
    );

    console.warn(
      "JACKPOT BET:",
      error?.message||error
    );

    refreshJackpotWallet();

    if(navigator.onLine){
      forceJackpotSync();
    }

  }finally{
    clearTimeout(timeout);
  }
}

async function submitJackpotBet(){
  if(!active||sending)return;

  if(!jackpotVisible())return;

  if(!pbSessionReady){
    message(
      "Очікуємо авторизацію.",
      true
    );
    return;
  }

  if(!pbCurrentUser){
    stopJackpot();

    if(typeof window.openAccount==="function"){
      window.openAccount();
    }

    return;
  }

  if(!sameJackpotUser()){
    stopJackpot();
    openJackpot();
    return;
  }

  if(pbBlocked){
    message(
      "Акаунт заблоковано.",
      true
    );
    return;
  }

  if(!navigator.onLine){
    message(
      "Немає інтернету.",
      true
    );
    return;
  }

  const currentGeneration=generation;
  const currentOperation=++operation;
  const accountId=pbCurrentUser.id;

  const intendedPending=pendingBet;

  sending=true;

  updateBetPreview();

  const perform=async()=>{
    if(
      !active||
      !jackpotVisible()||
      !sameJackpotUser()||
      generation!==currentGeneration||
      operation!==currentOperation||
      pbCurrentUser?.id!==accountId
    )return;

    const stored=loadPendingBet();

    if(pendingStorageError){
      message(
        "Не вдалося прочитати збережену ставку. "+
        "Нові ставки тимчасово заблоковані.",
        true
      );
      return;
    }

    let request=null;

    if(intendedPending){
      if(!stored){
        pendingBet=null;

        message(
          "Ставку вже оброблено в іншій вкладці. "+
          "Оновлюємо дані."
        );

        refreshJackpotWallet();
        forceJackpotSync();

        return;
      }

      if(
        stored.request_id!==
          intendedPending.request_id||
        stored.round_id!==
          intendedPending.round_id||
        stored.amount!==intendedPending.amount
      ){
        pendingBet=stored;

        message(
          "Знайдено іншу незавершену ставку. "+
          "Перевір її перед продовженням.",
          true
        );

        return;
      }

      request=stored;

    }else if(stored){
      pendingBet=stored;

      message(
        "Знайдено непідтверджену ставку "+
        pc(stored.amount)+". "+
        "Спочатку перевір її.",
        true
      );

      return;

    }else{
      const validation=validateNewJackpotBet();

      if(validation){
        message(validation,true);
        forceJackpotSync();
        return;
      }

      request=createJackpotRequest(
        getAmount()
      );

      if(!request){
        message(
          "Браузер не підтримує безпечне "+
          "створення ID ставки.",
          true
        );
        return;
      }

      if(!savePendingBet(request)){
        pendingBet=loadPendingBet();

        message(
          "Не вдалося зберегти запит ставки. "+
          "Ставку не відправлено.",
          true
        );

        return;
      }
    }

    pendingBet=request;

    message(
      intendedPending
        ?"Перевіряємо ставку "+pc(request.amount)+"…"
        :"Відправляємо ставку "+pc(request.amount)+"…"
    );

    updateBetPreview();

    await sendJackpotRequest(
      request,
      currentGeneration,
      currentOperation
    );
  };

  try{
    if(
      navigator.locks&&
      typeof navigator.locks.request==="function"
    ){
      await navigator.locks.request(
        "pb-jackpot-bet-"+accountId,
        {ifAvailable:true},
        async lock=>{
          if(!lock){
            if(
              active&&
              generation===currentGeneration&&
              operation===currentOperation
            ){
              message(
                "Ставка обробляється в іншій вкладці.",
                true
              );
            }
            return;
          }

          await perform();
        }
      );
    }else{
      await perform();
    }

  }catch(error){
    if(
      active&&
      generation===currentGeneration&&
      operation===currentOperation
    ){
      pendingBet=loadPendingBet();

      message(
        "Не вдалося завершити запит. "+
        "Перевір стан ставки.",
        true
      );
    }

  }finally{
    if(
      active&&
      generation===currentGeneration&&
      operation===currentOperation
    ){
      sending=false;

      updateBetPreview();
    }
  }
}

// ==========================================
// CONNECTION RESTORATION
// ==========================================

window.addEventListener("offline",()=>{
  if(!active)return;

  networkError=true;

  clearTimeout(pollTimer);

  connectionStatus(
    "Немає мережі",
    false
  );

  warning(
    "З’єднання втрачено. "+
    "Стан раунду оновиться після підключення."
  );

  updateBetPreview();
});

window.addEventListener("online",()=>{
  if(!active)return;

  connectionStatus(
    "Відновлення зв’язку…",
    false
  );

  lastSync=0;

  refreshJackpotWallet();

  forceJackpotSync();
});

document.addEventListener(
  "visibilitychange",
  ()=>{
    if(!active)return;

    if(document.hidden){
      clearTimeout(pollTimer);

      if(spinAnimation){
        try{
          spinAnimation.pause();
        }catch(e){}
      }

      return;
    }

    if(!jackpotVisible()){
      stopJackpot();
      return;
    }

    if(!sameJackpotUser()){
      stopJackpot();
      openJackpot();
      return;
    }

    lastSync=0;

    if(spinAnimation&&state?.status==="SPINNING"){
      const start=validTime(
        state.spin_started_at
      );

      const end=validTime(
        state.spin_ends_at
      );

      if(start!==null&&end!==null){
        try{
          spinAnimation.currentTime=Math.max(
            0,
            Math.min(
              end-start,
              serverNow()-start
            )
          );

          spinAnimation.play();

        }catch(e){}
      }
    }

    if(!sending){
      pendingBet=loadPendingBet();
    }

    updateBetPreview();

    refreshJackpotWallet();

    forceJackpotSync();
  }
);

window.addEventListener("pageshow",()=>{
  if(!active||!jackpotVisible())return;

  lastSync=0;

  refreshJackpotWallet();
  forceJackpotSync();
});

// ==========================================
// MULTIPLE BROWSER TABS
// ==========================================

window.addEventListener("storage",event=>{
  if(event.key==="pbJackpotSound"){
    soundOn=event.newValue!=="off";

    if(active&&el("pjSound")){
      text(
        "pjSound",
        soundOn?"🔊":"🔇"
      );
    }

    return;
  }

  if(!active||!pbCurrentUser||sending)return;

  if(
    event.key!==pendingStorageKey(
      pbCurrentUser.id
    )
  )return;

  pendingBet=loadPendingBet();

  if(pendingBet){
    message(
      "Є непідтверджена ставка "+
      pc(pendingBet.amount)+".",
      true
    );
  }else{
    message(
      "Стан ставки оновлено."
    );
  }

  updateBetPreview();

  refreshJackpotWallet();
  forceJackpotSync();
});

// ==========================================
// MODAL CLEANUP
// ==========================================

const jackpotModal=el("modal");

if(jackpotModal){
  jackpotModal.addEventListener("close",()=>{
    if(active&&!jackpotModal.open){
      stopJackpot();
    }
  });
}

const jackpotContent=el("content");

if(jackpotContent){
  const jackpotObserver=new MutationObserver(()=>{
    if(active&&!el("pjRoot")){
      stopJackpot();
    }
  });

  jackpotObserver.observe(
    jackpotContent,
    {childList:true}
  );
}

// ==========================================
// SITE INTEGRATION
// ==========================================

function updateJackpotLabels(){
  const heroTag=document.querySelector(
    ".hero .tag"
  );

  if(heroTag){
    heroTag.textContent=
      "PEPE BATTLE • ONLINE";
  }

  const game=document.querySelector(
    "#games .game"
  );

  if(game){
    const badge=Array.from(
      game.querySelectorAll(
        "span,b,strong,div"
      )
    ).find(item=>
      item.children.length===0&&
      ["ДЕМО","DEMO"].includes(
        item.textContent.trim().toUpperCase()
      )
    );

    if(badge){
      badge.textContent="ONLINE";
    }

    const small=game.querySelector("small");

    if(
      small&&
      /jackpot|джекпот/i.test(
        game.textContent
      )
    ){
      small.textContent="Грати";
    }
  }

  const footer=document.querySelector("footer");

  if(footer){
    const walker=document.createTreeWalker(
      footer,
      NodeFilter.SHOW_TEXT
    );

    let current;

    while((current=walker.nextNode())){
      if(
        /0\.3\.2|0\.4\.0/.test(
          current.nodeValue
        )
      ){
        current.nodeValue=
          current.nodeValue.replace(
            /0\.3\.2|0\.4\.0/g,
            VERSION
          );
      }
    }
  }
}

function markTrainingStats(){
  ["rounds","wins"].forEach(id=>{
    const item=el(id);

    if(!item)return;

    item.title=
      "Статистика локального тренування";

    const parent=item.parentElement;

    if(!parent)return;

    const labels=parent.querySelectorAll(
      "small,span,label"
    );

    labels.forEach(label=>{
      if(
        label===item||
        label.contains(item)||
        label.children.length
      )return;

      const value=label.textContent.trim();

      if(
        /^(раунди|раундів|перемоги|перемог)$/i
          .test(value)
      ){
        label.textContent=value+" • ДЕМО";
      }
    });
  });
}

function setupJackpotIntegration(){
  // Keep original local training separately.
  // All standard Jackpot buttons open Online.

  window.jackpot=openJackpot;

  updateJackpotLabels();
  markTrainingStats();

  const games=el("games");

  if(games){
    const gamesObserver=new MutationObserver(()=>{
      const firstGame=games.querySelector(
        ".game"
      );

      if(
        firstGame&&
        /jackpot|джекпот/i.test(
          firstGame.textContent
        )
      ){
        updateJackpotLabels();
      }
    });

    gamesObserver.observe(games,{
      childList:true
    });
  }

  const footer=document.querySelector("footer");

  if(footer){
    const footerObserver=new MutationObserver(()=>{
      updateJackpotLabels();
    });

    footerObserver.observe(footer,{
      childList:true,
      subtree:true,
      characterData:true
    });
  }

  console.log(
    "🐸 PEPE BATTLE "+VERSION+
    " — JACKPOT ONLINE LOADED"
  );
}

if(document.readyState==="loading"){
  document.addEventListener(
    "DOMContentLoaded",
    setupJackpotIntegration,
    {once:true}
  );
}else{
  setupJackpotIntegration();
}

// END JACKPOT PART 4/4

})();
  
