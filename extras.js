// PEPE BATTLE 0.4.0
// OWNER CONTROL + PROMO + NEWS

(function(){

"use strict";

if(window.pbExtrasLoaded)return;

if(typeof pb==="undefined"){
 console.error("PEPE EXTRAS: AUTH NOT READY");
 return;
}

window.pbExtrasLoaded=true;

const db=pb;
const el=id=>document.getElementById(id);
const fmt=n=>Number(n??0).toLocaleString("uk-UA");

let currentOwner=null;
let currentAnnouncement=null;
let sessionVersion=0;
let checkingOwner=false;
let loadingNews=false;

const style=document.createElement("style");

style.textContent=`

.pbx-panel{
 background:linear-gradient(145deg,#162737,#0d1823);
 border:1px solid #31485b;
 padding:15px;
 border-radius:18px;
 margin:15px 0;
 text-align:left;
}

.pbx-title{
 font-size:17px;
 font-weight:900;
 color:#81ffad;
 margin-bottom:12px;
 text-align:center;
}

.pbx-owner{
 background:linear-gradient(145deg,#302719,#121b24);
 border-color:#ffce4650;
 box-shadow:0 0 20px #ffcc0010;
}

.pbx-owner .pbx-title{
 color:#ffda75;
}

.pbx-input{
 width:100%;
 box-sizing:border-box;
 background:#09131c;
 border:1px solid #34495e;
 border-radius:12px;
 color:white;
 padding:13px;
 margin:6px 0;
 outline:none;
 font-size:16px;
}

.pbx-input:focus{
 border-color:#65f69b;
 box-shadow:0 0 13px #65f69b20;
}

.pbx-btn{
 border:0;
 border-radius:12px;
 font-size:12px;
 font-weight:800;
 padding:12px 9px;
 background:#263b4e;
 color:#d8edff;
 cursor:pointer;
 transition:.2s;
 overflow-wrap:anywhere;
}

.pbx-btn:active{
 transform:scale(.96);
}

.pbx-btn:disabled{
 opacity:.45;
}

.pbx-green{
 background:linear-gradient(135deg,#93ffaf,#42df85);
 color:#082e19;
}

.pbx-red{
 background:#ff536220;
 color:#ff8794;
 border:1px solid #ff536240;
}

.pbx-gold{
 background:#ffc94220;
 color:#ffda75;
 border:1px solid #ffc94240;
}

.pbx-purple{
 background:#a158ff25;
 color:#d7acff;
 border:1px solid #b173ff40;
}

.pbx-full{
 width:100%;
 margin-top:8px;
}

.pbx-grid{
 display:grid;
 grid-template-columns:repeat(2,minmax(0,1fr));
 gap:7px;
 margin-top:10px;
}

.pbx-card{
 padding:13px;
 border:1px solid #ffffff15;
 border-radius:15px;
 background:#09141ed9;
 margin-top:12px;
 overflow-wrap:anywhere;
}

.pbx-name{
 color:#fff;
 font-weight:800;
 font-size:15px;
 margin-bottom:6px;
}

.pbx-small{
 font-size:11px;
 line-height:1.7;
 color:#91a9bd;
 overflow-wrap:anywhere;
 white-space:pre-wrap;
}

.pbx-coins{
 color:#75ffaa;
 font-size:16px;
 font-weight:800;
 margin:7px 0;
}

.pbx-result{
 color:#82ffac;
 font-size:13px;
 text-align:center;
 margin-top:10px;
 line-height:1.5;
 overflow-wrap:anywhere;
}

.pbx-error{
 color:#ff8794;
}

.pbx-log{
 padding:12px;
 margin:8px 0;
 border-radius:12px;
 background:#07111a;
 border-left:3px solid #65f69b;
}

.pbx-log-title{
 font-weight:800;
 color:#ffda75;
 font-size:13px;
 margin-bottom:5px;
}

.pbx-news{
 position:relative;
 padding:15px 40px 15px 15px;
 margin:12px;
 border-radius:16px;
 background:linear-gradient(135deg,#18482f,#122b24);
 border:1px solid #65f69b55;
 box-shadow:0 0 20px #65f69b10;
 color:#ecfff3;
 overflow-wrap:anywhere;
 white-space:pre-wrap;
}

.pbx-news-title{
 font-weight:900;
 color:#83ffac;
 margin-bottom:6px;
 font-size:15px;
}

.pbx-news-text{
 font-size:13px;
 line-height:1.5;
}

.pbx-news-close{
 position:absolute;
 right:9px;
 top:10px;
 border-radius:9px;
 background:#ffffff15;
 color:white;
 padding:6px 10px;
}

.pbx-scroll{
 max-height:390px;
 overflow:auto;
 margin-top:10px;
}

.pbx-version{
 color:#778fa3;
 font-size:10px;
 text-align:center;
 margin-top:14px;
}

`;

document.head.appendChild(style);

// =====================================
// ELEMENTS
// =====================================

function node(tag,cls,text){

 const n=document.createElement(tag);

 if(cls)n.className=cls;

 if(text!==undefined){
  n.textContent=String(text);
 }

 return n;

}

function button(text,action,cls=""){

 const b=node("button","pbx-btn "+cls,text);

 b.type="button";

 b.onclick=async()=>{

  if(b.disabled)return;

  b.disabled=true;

  try{

   await action();

  }catch(e){

   alert("❌ "+(e.message||"Помилка"));

  }finally{

   b.disabled=false;

  }

 };

 return b;

}

function input(placeholder){

 const i=node("input","pbx-input");

 i.placeholder=placeholder;

 i.autocomplete="off";

 return i;

}

function small(text){

 return node("div","pbx-small",text);

}

function message(box,text,error=false){

 box.className=
 "pbx-result"+(error?" pbx-error":"");

 box.textContent=text;

}

function date(value){

 if(!value)return "Безстроково";

 return new Date(value).toLocaleString("uk-UA");

}

async function rpc(name,args={}){

 const result=await db.rpc(name,args);

 if(result.error)throw result.error;

 return result.data;

}

function ownerReady(){

 if(!currentOwner){

  throw new Error("Потрібні права OWNER");

 }

}

function askReason(action){

 const value=prompt(
  action+"\nВкажи причину:",
  ""
 );

 if(value===null)return null;

 const text=value.trim();

 if(text.length<3||text.length>200){

  alert("Причина: від 3 до 200 символів.");

  return null;

 }

 return text;

}

// =====================================
// PROMO FOR PLAYERS
// =====================================

function addPromo(){

 const anchor=el("pbRefreshWalletButton");

 if(!anchor||el("pbxPromo"))return;

 const box=node("div","pbx-panel");

 box.id="pbxPromo";

 const title=node(
  "div",
  "pbx-title",
  "🎁 ПРОМОКОД"
 );

 const code=input("Введи промокод");

 code.maxLength=24;

 code.autocapitalize="characters";

 const msg=node("div","pbx-result");

 const activate=button(
  "🎁 Активувати промокод",
  async()=>{

   const value=code.value.trim().toUpperCase();

   if(!/^[A-Z0-9_-]{4,24}$/.test(value)){

    message(msg,"Введи правильний промокод",true);

    return;

   }

   message(msg,"⏳ Перевіряємо промокод...");

   try{

    const result=await rpc(
     "redeem_promo",
     {p_code:value}
    );

    message(
     msg,
     "🎉 Отримано +"+fmt(result.amount)+" PC"
    );

    code.value="";

    if(typeof window.pbRefreshWallet==="function"){

     await window.pbRefreshWallet();

    }

   }catch(e){

    message(
     msg,
     "❌ "+(e.message||"Помилка"),
     true
    );

   }

  },
  "pbx-green pbx-full"
 );

 box.append(
  title,
  code,
  activate,
  msg
 );

 anchor.after(box);

 checkOwner();

}

// =====================================
// OWNER CHECK
// =====================================

async function checkOwner(){

 if(checkingOwner||el("pbxOwner"))return;

 const box=el("pbxPromo");

 if(!box)return;

 checkingOwner=true;

 const version=sessionVersion;

 try{

  const result=await db.auth.getUser();

  const user=result.data.user;

  if(!user||result.error)return;

  const role=await db
  .from("user_roles")
  .select("role,is_banned")
  .eq("user_id",user.id)
  .single();

  if(version!==sessionVersion)return;

  if(!box.isConnected)return;

  if(role.error)return;

  if(
   role.data.role!=="OWNER"||
   role.data.is_banned
  )return;

  currentOwner=user.id;

  buildOwner(box);

 }catch(e){

  console.warn("Owner panel:",e.message);

 }finally{

  checkingOwner=false;

 }

}

// =====================================
// OWNER CONTROL
// =====================================

function buildOwner(anchor){

 if(el("pbxOwner"))return;

 const box=node(
  "div",
  "pbx-panel pbx-owner"
 );

 box.id="pbxOwner";

 const title=node(
  "div",
  "pbx-title",
  "👑 OWNER CONTROL"
 );

 const search=input("Нік або ID гравця");

 search.id="pbxSearch";

 const find=button(
  "🔍 Знайти гравця",
  searchPlayers,
  "pbx-green pbx-full"
 );

 search.onkeydown=e=>{

  if(e.key==="Enter"){

   e.preventDefault();

   find.click();

  }

 };

 const grid=node("div","pbx-grid");

 grid.append(

  button(
   "🎁 Створити промо",
   createPromo,
   "pbx-purple"
  ),

  button(
   "🎟️ Промокоди",
   listPromos,
   "pbx-purple"
  ),

  button(
   "📢 Оголошення",
   createNews,
   "pbx-gold"
  ),

  button(
   "🗑️ Прибрати анонс",
   removeNews,
   "pbx-red"
  ),

  button(
   "📜 Логи адміна",
   ()=>showLogs(),
   "pbx-gold"
  ),

  button(
   "👥 Гравці",
   ()=>{

    search.value="";

    return searchPlayers();

   }
  )

 );

 const results=node("div","pbx-scroll");

 results.id="pbxResults";

 box.append(
  title,
  search,
  find,
  grid,
  results,
  node(
   "div",
   "pbx-version",
   "PEPE CONTROL • 0.4.0"
  )
 );

 anchor.after(box);

}

// =====================================
// SEARCH PLAYERS
// =====================================

let searchRequest=0;

async function searchPlayers(){

 ownerReady();

 const box=el("pbxResults");

 const field=el("pbxSearch");

 if(!box||!field)return;

 const request=++searchRequest;

 box.textContent="⏳ Пошук гравців...";

 const players=await rpc(
  "owner_players",
  {
   search_text:field.value.trim(),
   page_number:0
  }
 );

 if(request!==searchRequest)return;

 if(!box.isConnected)return;

 box.replaceChildren();

 if(!players||!players.length){

  box.append(small("Гравців не знайдено"));

  return;

 }

 players.forEach(p=>{

  const card=node("div","pbx-card");

  const name=node(
   "div",
   "pbx-name",
   (p.player_role==="OWNER"?"👑 ":"👤 ")+
   p.player_name
  );

  const info=small(
   p.player_role+
   " • LVL "+p.player_level+
   (p.banned?" • ⛔ BAN":"")
  );

  const balance=node(
   "div",
   "pbx-coins",
   fmt(p.player_balance)+" PC"
  );

  const grid=node("div","pbx-grid");

  if(
   p.player_role!=="OWNER"&&
   p.player_id!==currentOwner
  ){

   if(
    p.player_role==="USER"||
    p.player_role==="VIP"
   ){

    grid.append(
     button(
      p.player_role==="VIP"?
      "💎 Зняти VIP":
      "💎 Видати VIP",
      ()=>changeVip(p),
      "pbx-purple"
     )
    );

   }

   grid.append(

    button(
     p.banned?
     "✅ Розбан":
     "⛔ Бан",
     ()=>changeBan(p),
     p.banned?"pbx-green":"pbx-red"
    ),

    button(
     "🔇 Мут",
     ()=>changeMute(p,true),
     "pbx-red"
    ),

    button(
     "🔊 Зняти мут",
     ()=>changeMute(p,false)
    ),

    button(
     "✏️ Змінити нік",
     ()=>changeNick(p),
     "pbx-gold"
    )

   );

  }

  grid.append(

   button(
    "📜 Історія",
    ()=>showLogs(p.player_id)
   )

  );

  card.append(
   name,
   info,
   balance,
   small("ID: "+p.player_id),
   grid
  );

  box.append(card);

 });

 box.append(
  small("Показано гравців: "+players.length)
 );

}

// =====================================
// VIP
// =====================================

async function changeVip(p){

 ownerReady();

 const role=p.player_role==="VIP"?
 "USER":"VIP";

 const reason=askReason(
  "Гравець: "+p.player_name+
  "\nНова роль: "+role
 );

 if(reason===null)return;

 if(!confirm(
  "Змінити роль "+p.player_name+
  " на "+role+"?"
 ))return;

 await rpc(
  "owner_set_role",
  {
   p_target:p.player_id,
   p_role:role,
   p_reason:reason
  }
 );

 alert("✅ Роль змінено: "+role);

 await searchPlayers();

}

// =====================================
// BAN / UNBAN
// =====================================

async function changeBan(p){

 ownerReady();

 const banned=!p.banned;

 const action=banned?
 "Забанити":"Розбанити";

 const reason=askReason(
  action+" "+p.player_name
 );

 if(reason===null)return;

 if(!confirm(
  action+" "+p.player_name+
  "?\nПричина: "+reason
 ))return;

 await rpc(
  "owner_set_ban",
  {
   p_target:p.player_id,
   p_banned:banned,
   p_reason:reason
  }
 );

 alert(
  banned?
  "⛔ Гравця заблоковано":
  "✅ Гравця розблоковано"
 );

 await searchPlayers();

}

// =====================================
// MUTE / UNMUTE
// =====================================

async function changeMute(p,muted){

 ownerReady();

 const action=muted?
 "Видати мут":"Зняти мут";

 const reason=askReason(
  action+": "+p.player_name
 );

 if(reason===null)return;

 if(!confirm(
  action+" для "+p.player_name+"?"
 ))return;

 await rpc(
  "owner_set_mute",
  {
   p_target:p.player_id,
   p_muted:muted,
   p_reason:reason
  }
 );

 alert(
  muted?
  "🔇 Мут збережено":
  "🔊 Мут знято"
 );

}

// =====================================
// USERNAME
// =====================================

async function changeNick(p){

 ownerReady();

 const entered=prompt(
  "Новий нік для "+p.player_name,
  p.player_name
 );

 if(entered===null)return;

 const name=entered.trim();

 if(!/^[\p{L}\p{N}_.-]{3,20}$/u.test(name)){

  alert(
   "Нік: 3–20 символів.\n"+
   "Літери, цифри, крапка, _ або -"
  );

  return;

 }

 const reason=askReason("Зміна нікнейму");

 if(reason===null)return;

 if(!confirm(
  p.player_name+" → "+name+"?"
 ))return;

 await rpc(
  "owner_set_username",
  {
   p_target:p.player_id,
   p_username:name,
   p_reason:reason
  }
 );

 alert("✅ Новий нік: "+name);

 await searchPlayers();

}

// =====================================
// CREATE PROMO
// =====================================

async function createPromo(){

 ownerReady();

 const entered=prompt(
  "Назва промокоду\nНаприклад: PEPE2026"
 );

 if(entered===null)return;

 const code=entered.trim().toUpperCase();

 if(!/^[A-Z0-9_-]{4,24}$/.test(code)){

  alert("Код: 4–24 символи A-Z, 0-9, _ або -");

  return;

 }

 const a=prompt(
  "Нагорода PC (100–10 000 000)",
  "1000"
 );

 if(a===null)return;

 const m=prompt(
  "Кількість активацій",
  "100"
 );

 if(m===null)return;

 const d=prompt(
  "Термін дії у днях\n0 — безстроково",
  "30"
 );

 if(d===null)return;

 const amount=Number(a);
 const max=Number(m);
 const days=Number(d);

 if(
  !Number.isInteger(amount)||
  amount<100||
  amount>10000000||
  !Number.isInteger(max)||
  max<1||
  max>100000||
  !d.trim()||
  !Number.isInteger(days)||
  days<0||
  days>3650
 ){

  alert("Перевір введені значення");

  return;

 }

 if(!confirm(
  "🎁 "+code+
  "\nНагорода: "+fmt(amount)+" PC"+
  "\nАктивацій: "+max+
  "\nТермін: "+
  (days?days+" днів":"безстроково")+
  "\n\nСтворити?"
 ))return;

 await rpc(
  "owner_create_promo",
  {
   p_code:code,
   p_amount:amount,
   p_max_uses:max,
   p_expires_days:days
  }
 );

 alert("🎉 Промокод "+code+" створено!");

 await listPromos();

}

// =====================================
// PROMO LIST
// =====================================

async function listPromos(){

 ownerReady();

 const box=el("pbxResults");

 if(!box)return;

 const request=++searchRequest;

 box.textContent="⏳ Завантаження...";

 const list=await rpc("owner_promos");

 if(request!==searchRequest)return;

 box.replaceChildren();

 if(!list||!list.length){

  box.append(small("Промокодів ще немає"));

  return;

 }

 list.forEach(p=>{

  const card=node("div","pbx-card");

  const expired=p.expires_at&&
  new Date(p.expires_at)<new Date();

  const exhausted=p.used_count>=p.max_uses;

  let status="🟢 Активний";

  if(!p.is_active)status="🔴 Вимкнено";
  else if(expired)status="⌛ Прострочено";
  else if(exhausted)status="⚫ Вичерпано";

  card.append(

   node(
    "div",
    "pbx-name",
    "🎁 "+p.code
   ),

   node(
    "div",
    "pbx-coins",
    "+"+fmt(p.amount)+" PC"
   ),

   small(
    "Використано: "+
    p.used_count+" / "+p.max_uses
   ),

   small(
    "Діє до: "+date(p.expires_at)
   ),

   small(status),

   button(
    p.is_active?
    "Вимкнути":"Увімкнути",
    async()=>{

     ownerReady();

     if(!confirm(
      "Змінити статус "+p.code+"?"
     ))return;

     await rpc(
      "owner_toggle_promo",
      {
       p_code:p.code,
       p_active:!p.is_active
      }
     );

     await listPromos();

    },
    (p.is_active?"pbx-red":"pbx-green")+
    " pbx-full"
   )

  );

  box.append(card);

 });

}

// =====================================
// ADMIN LOGS
// =====================================

async function showLogs(target=null){

 ownerReady();

 const box=el("pbxResults");

 if(!box)return;

 const request=++searchRequest;

 box.textContent="⏳ Завантаження історії...";

 const logs=target?

 await rpc(
  "owner_player_history",
  {
   p_target:target,
   p_limit:30
  }
 ):

 await rpc(
  "owner_admin_logs",
  {
   p_limit:50,
   p_offset:0
  }
 );

 if(request!==searchRequest)return;

 box.replaceChildren();

 box.append(
  node(
   "div",
   "pbx-title",
   "📜 Історія дій"
  )
 );

 if(!logs||!logs.length){

  box.append(small("Історія порожня"));

  return;

 }

 const labels={

  ADMIN_CREDIT:"💰 Видача PC",
  ADMIN_DEBIT:"💸 Списання PC",
  ROLE_VIP:"💎 Видача VIP",
  ROLE_USER:"Зняття VIP",
  BAN:"⛔ Бан",
  UNBAN:"✅ Розбан",
  MUTE:"🔇 Мут",
  UNMUTE:"🔊 Зняття муту",
  NICK:"✏️ Зміна ніка",
  PROMO_CREATE:"🎁 Створення промо",
  PROMO_TOGGLE:"🎟️ Статус промо",
  ANNOUNCE:"📢 Оголошення",
  ANNOUNCE_CLEAR:"🗑️ Видалення анонсу"

 };

 logs.forEach(log=>{

  const card=node("div","pbx-log");

  const title=node(
   "div",
   "pbx-log-title",
   labels[log.action]||log.action
  );

  card.append(
   title,
   small(date(log.created_at)),
   small("Адмін: "+(log.admin_id||"—"))
  );

  if(log.target_id){

   card.append(
    small("Гравець: "+log.target_id)
   );

  }

  let details=log.details;

  if(typeof details==="string"){

   try{

    details=JSON.parse(details);

   }catch(e){}

  }

  if(details&&typeof details==="object"){

   Object.entries(details).forEach(([key,value])=>{

    card.append(
     small(
      key+": "+
      (typeof value==="object"?
       JSON.stringify(value):
       String(value))
     )
    );

   });

  }else if(details){

   card.append(small(details));

  }

  box.append(card);

 });

}

// =====================================
// CREATE ANNOUNCEMENT
// =====================================

async function createNews(){

 ownerReady();

 const t=prompt(
  "📢 Заголовок оголошення"
 );

 if(t===null)return;

 const x=prompt(
  "Текст оголошення для всіх гравців"
 );

 if(x===null)return;

 const title=t.trim();
 const text=x.trim();

 if(
  title.length<3||
  title.length>80||
  text.length<3||
  text.length>500
 ){

  alert(
   "Заголовок: 3–80 символів\n"+
   "Текст: 3–500 символів"
  );

  return;

 }

 if(!confirm(
  "📢 "+title+
  "\n\n"+text+
  "\n\nОпублікувати для всіх?"
 ))return;

 await rpc(
  "owner_announce",
  {
   p_title:title,
   p_text:text
  }
 );

 alert("✅ Оголошення опубліковано");

 await loadNews();

}

async function removeNews(){

 ownerReady();

 if(!confirm(
  "Прибрати активне оголошення?"
 ))return;

 await rpc("owner_clear_announce");

 removeBanner();

 alert("✅ Оголошення прибрано");

}

// =====================================
// PUBLIC ANNOUNCEMENTS
// =====================================

function removeBanner(){

 const banner=el("pbxNews");

 if(banner)banner.remove();

 currentAnnouncement=null;

}

async function loadNews(){

 if(loadingNews||!navigator.onLine)return;

 loadingNews=true;

 try{

  const rows=await rpc("active_announcement");

  if(!rows||!rows.length){

   removeBanner();

   return;

  }

  const news=rows[0];

  if(
   currentAnnouncement===news.id&&
   el("pbxNews")
  )return;

  removeBanner();

  try{

   if(
    localStorage.getItem(
     "pbNewsClosed_"+news.id
    )
   )return;

  }catch(e){}

  const banner=node("div","pbx-news");

  banner.id="pbxNews";

  const title=node(
   "div",
   "pbx-news-title",
   "📢 "+news.title
  );

  const text=node(
   "div",
   "pbx-news-text",
   news.text
  );

  const close=node(
   "button",
   "pbx-news-close",
   "✕"
  );

  close.type="button";

  close.onclick=()=>{

   try{

    localStorage.setItem(
     "pbNewsClosed_"+news.id,
     "1"
    );

   }catch(e){}

   removeBanner();

  };

  banner.append(title,text,close);

  const header=document.querySelector("header");

  if(header){

   header.after(banner);

  }else{

   document.body.prepend(banner);

  }

  currentAnnouncement=news.id;

 }catch(e){

  console.warn("PEPE NEWS:",e.message);

 }finally{

  loadingNews=false;

 }

}

// =====================================
// PROFILE INTEGRATION
// =====================================

const content=el("content");

if(content){

 const observer=new MutationObserver(()=>{

  if(
   el("pbRefreshWalletButton")&&
   !el("pbxPromo")
  ){

   addPromo();

  }

 });

 observer.observe(
  content,
  {
   childList:true,
   subtree:true
  }
 );

}

addPromo();

// =====================================
// SESSION
// =====================================

db.auth.onAuthStateChange((event)=>{

 if(
  event==="SIGNED_OUT"||
  event==="SIGNED_IN"||
  event==="USER_UPDATED"
 ){

  sessionVersion++;

  searchRequest++;

  currentOwner=null;

  setTimeout(()=>{

   el("pbxOwner")?.remove();

   if(event==="SIGNED_OUT"){

    el("pbxPromo")?.remove();

    return;

   }

   if(el("pbxPromo")){

    checkOwner();

   }

  },0);

 }

});

// =====================================
// NEWS SYNC
// =====================================

setTimeout(loadNews,1500);

setInterval(()=>{

 if(document.visibilityState==="visible"){

  loadNews();

 }

},15000);

document.addEventListener(
 "visibilitychange",
 ()=>{

  if(document.visibilityState==="visible"){

   loadNews();

  }

 }
);

window.addEventListener("online",loadNews);

console.log(
 "PEPE BATTLE 0.4.0 EXTRAS LOADED"
);

})();

// END OF EXTRAS.JS
