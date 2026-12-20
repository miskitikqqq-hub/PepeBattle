// PEPE BATTLE 0.3.1
// PEPE CONTROL — OWNER PANEL

(() => {

"use strict";

const $ = id => document.getElementById(id);

const number = value =>
 Number(value ?? 0).toLocaleString("uk-UA");

const version = "0.3.1";

let adminPage = 0;
let adminSearch = "";
let adminSession = 0;
let listRequest = 0;
let screenRequest = 0;
let ownerId = null;

const adminStyle = document.createElement("style");

adminStyle.textContent = `

#pbAdminButton{
 color:#ffdc79;
 position:relative;
}

#pbAdminButton svg{
 stroke:#ffdc79;
 filter:drop-shadow(0 0 6px #ffbd3870);
}

.pb-admin{
 animation:adminAppear .3s ease;
 padding-top:5px;
}

.pb-admin *{
 box-sizing:border-box;
}

.pb-admin button{
 cursor:pointer;
 border:none;
 font-family:inherit;
 transition:.2s;
}

.pb-admin button:active:not(:disabled){
 transform:scale(.96);
}

.pb-admin button:disabled{
 opacity:.45;
 cursor:not-allowed;
}

@keyframes adminAppear{
 from{
  opacity:0;
  transform:translateY(15px);
 }
 to{
  opacity:1;
  transform:translateY(0);
 }
}

.pb-admin-title{
 font-size:22px;
 font-weight:800;
 letter-spacing:-.7px;
 margin:12px 0;
}

.pb-admin-title span{
 color:#ffda70;
}

.pb-admin-label{
 display:inline-flex;
 align-items:center;
 gap:7px;
 background:#ffce4215;
 color:#ffda70;
 border:1px solid #ffcf4140;
 padding:7px 13px;
 border-radius:9px;
 font-size:10px;
 letter-spacing:1.5px;
 font-weight:800;
}

.pb-admin-banner{
 position:relative;
 overflow:hidden;
 padding:19px;
 border-radius:18px;
 background:
 radial-gradient(circle at 90% 15%,
 #ffc84d30,transparent 55%),
 linear-gradient(135deg,#332715,#171e25);
 border:1px solid #ffc95c35;
 margin:16px 0;
}

.pb-admin-banner:after{
 content:"";
 position:absolute;
 inset:-50%;
 pointer-events:none;
 background:linear-gradient(
  110deg,
  transparent 43%,
  #ffffff0b 50%,
  transparent 57%
 );
 animation:adminShine 5s infinite;
}

@keyframes adminShine{
 from{transform:translateX(-60%)}
 to{transform:translateX(60%)}
}

.pb-admin-banner strong{
 display:block;
 color:#ffdf86;
 font-size:22px;
 margin-top:9px;
 overflow-wrap:anywhere;
}

.pb-admin-banner small{
 color:#c6b78d;
 font-size:11px;
}

.pb-admin-grid{
 display:grid;
 grid-template-columns:1fr 1fr;
 gap:10px;
 margin-bottom:20px;
}

.pb-admin-card{
 min-width:0;
 position:relative;
 overflow:hidden;
 background:
 radial-gradient(
 circle at 100% 0%,
 var(--glow),
 transparent 85%
 ),
 #13202b;
 border-radius:15px;
 border:1px solid #ffffff0c;
 padding:15px 12px;
 animation:adminAppear .4s both;
 transition:.25s;
}

.pb-admin-card:hover{
 transform:translateY(-3px);
 border-color:var(--tone);
}

.pb-admin-card svg{
 display:block;
 width:24px;
 height:24px;
 color:var(--tone);
 stroke:currentColor;
 fill:none;
 stroke-width:1.8;
 stroke-linecap:round;
 stroke-linejoin:round;
 margin-bottom:12px;
 filter:drop-shadow(0 0 6px var(--glow));
}

.pb-admin-card strong{
 display:block;
 color:var(--tone);
 font-size:21px;
 font-weight:800;
 overflow-wrap:anywhere;
}

.pb-admin-card small{
 display:block;
 color:#9aafc3;
 font-size:11px;
 margin-top:5px;
}

.pb-admin-section{
 display:flex;
 justify-content:space-between;
 align-items:center;
 margin:20px 0 12px;
 font-size:16px;
 font-weight:800;
}

.pb-admin-refresh{
 background:#65f69b18;
 color:#76ffab;
 padding:8px 11px;
 border-radius:9px;
 font-size:11px;
 font-weight:800;
}

.pb-admin-search{
 display:flex;
 gap:7px;
 margin:12px 0;
}

.pb-admin-search input{
 flex:1;
 min-width:0;
 padding:13px;
 color:white;
 font-size:16px;
 background:#0a131d;
 border:1px solid #334657;
 border-radius:12px;
 outline:none;
}

.pb-admin-search input:focus{
 border-color:#65f69b;
 box-shadow:0 0 15px #65f69b20;
}

.pb-admin-search button{
 padding:12px 15px;
 border-radius:12px;
 background:#65f69b;
 color:#0a2919;
 font-size:13px;
 font-weight:800;
}

.pb-player{
 display:flex;
 gap:11px;
 align-items:center;
 background:#13212d;
 border:1px solid #ffffff0b;
 border-radius:15px;
 padding:13px;
 margin:9px 0;
 transition:.2s;
 animation:adminAppear .28s both;
}

.pb-player:hover{
 border-color:#65f69b50;
 background:#192c37;
}

.pb-player-avatar{
 width:43px;
 height:43px;
 flex-shrink:0;
 background:#233c35;
 border-radius:14px;
 padding:4px;
 border:1px solid #60ef9235;
}

.pb-player-avatar svg{
 width:100%;
 height:100%;
}

.pb-player-info{
 flex:1;
 min-width:0;
}

.pb-player-name{
 font-size:13px;
 font-weight:800;
 white-space:nowrap;
 overflow:hidden;
 text-overflow:ellipsis;
}

.pb-player-money{
 color:#79fca6;
 font-size:12px;
 font-weight:800;
 margin-top:5px;
}

.pb-player-role{
 font-size:9px;
 display:inline-block;
 color:#afbece;
 margin-top:5px;
 font-weight:800;
}

.pb-player-open{
 background:#2b3d4e;
 color:#dbe9f7;
 border-radius:10px;
 font-size:19px;
 width:33px;
 height:33px;
 flex-shrink:0;
}

.pb-admin-pages{
 display:flex;
 justify-content:space-between;
 gap:8px;
 align-items:center;
 margin-top:17px;
}

.pb-admin-pages button{
 background:#243443;
 color:#dbe9f7;
 padding:10px 13px;
 border-radius:10px;
 font-size:12px;
 font-weight:700;
}

.pb-admin-pages span{
 font-size:12px;
 color:#a2b3c8;
}

.pb-admin-empty{
 padding:22px 10px;
 text-align:center;
 color:#8da6bc;
 font-size:13px;
}

.pb-admin-error{
 color:#ff9292;
 text-align:center;
 margin:15px 0;
 font-size:13px;
}

.pb-admin-back{
 width:100%;
 background:#233646;
 color:#cfdfed;
 border-radius:13px;
 padding:13px;
 font-weight:800;
 margin-top:15px;
}

.pb-admin-id{
 font-size:11px;
 overflow-wrap:anywhere;
 color:#95aabd;
 margin-top:12px;
}

.pb-admin-mini{
 font-size:10px;
 text-align:center;
 color:#7f94aa;
 margin-top:20px;
}

.pb-admin-loading{
 width:36px;
 height:36px;
 border:4px solid #243745;
 border-top-color:#ffdc79;
 border-radius:50%;
 margin:30px auto;
 animation:pbAdminSpin .75s linear infinite;
}

@keyframes pbAdminSpin{
 to{transform:rotate(360deg)}
}

/* COIN MANAGEMENT */

.pb-coin-panel{
 margin-top:22px;
 padding:15px;
 background:linear-gradient(
  145deg,#152733,#0d1822
 );
 border:1px solid #ffffff12;
 border-radius:18px;
 text-align:left;
 animation:adminAppear .3s ease;
}

.pb-coin-title{
 font-size:14px;
 font-weight:800;
 color:#ffda70;
 margin-bottom:16px;
 display:flex;
 align-items:center;
 gap:8px;
}

.pb-coin-title svg{
 width:23px;
 height:23px;
 fill:none;
 stroke:currentColor;
 stroke-width:1.8;
 stroke-linecap:round;
 stroke-linejoin:round;
}

.pb-coin-modes{
 display:grid;
 grid-template-columns:1fr 1fr;
 gap:8px;
 margin-bottom:15px;
}

.pb-coin-modes button{
 padding:13px 5px;
 border-radius:12px;
 font-size:13px;
 font-weight:800;
}

#pbCoinAdd{
 background:#65f69b15;
 color:#65f69b;
 border:1px solid #65f69b30;
}

#pbCoinRemove{
 background:#ff788d15;
 color:#ff788d;
 border:1px solid #ff788d30;
}

#pbCoinAdd.active{
 background:#65f69b;
 color:#092918;
 box-shadow:0 0 18px #65f69b25;
}

#pbCoinRemove.active{
 background:#ff788d;
 color:#350b14;
 box-shadow:0 0 18px #ff788d25;
}

.pb-coin-label{
 display:block;
 font-size:12px;
 font-weight:700;
 color:#acbed0;
 margin:13px 0 7px;
}

.pb-coin-input{
 display:block;
 width:100%;
 min-width:0;
 padding:13px;
 border-radius:12px;
 border:1px solid #334657;
 background:#09131d;
 color:#fff;
 font-size:16px;
 outline:none;
 font-family:inherit;
}

.pb-coin-input:focus{
 border-color:#65f69b;
 box-shadow:0 0 13px #65f69b20;
}

textarea.pb-coin-input{
 resize:vertical;
 min-height:75px;
}

.pb-coin-quick{
 display:grid;
 grid-template-columns:repeat(4,1fr);
 gap:6px;
 margin-top:9px;
}

.pb-coin-quick button{
 background:#263b4d;
 color:#d4e9fa;
 border-radius:9px;
 padding:10px 2px;
 font-size:11px;
 font-weight:800;
}

.pb-coin-quick button:hover{
 background:#36536b;
}

.pb-coin-preview{
 background:#0a151f;
 padding:13px;
 border-radius:13px;
 margin-top:15px;
}

.pb-coin-preview div{
 display:flex;
 justify-content:space-between;
 align-items:center;
 gap:8px;
 font-size:12px;
 margin:7px 0;
 color:#97aec4;
}

.pb-coin-preview strong{
 color:#e7f1fb;
 text-align:right;
 overflow-wrap:anywhere;
}

.pb-coin-submit{
 width:100%;
 padding:15px 8px;
 border-radius:13px;
 margin-top:15px;
 background:linear-gradient(
  135deg,#82ffad,#32d77b
 );
 color:#092918;
 font-size:14px;
 font-weight:800;
}

.pb-coin-submit.danger{
 background:linear-gradient(
  135deg,#ff91a0,#ff546c
 );
 color:#350b14;
}

.pb-coin-result{
 font-size:12px;
 margin-top:12px;
 line-height:1.5;
 text-align:center;
 overflow-wrap:anywhere;
 font-weight:700;
}

.pb-coin-result:empty{
 display:none;
}

.pb-coin-result.success{
 color:#65f69b;
}

.pb-coin-result.error{
 color:#ff8598;
}

.pb-coin-result.wait{
 color:#ffda70;
}

.pb-coin-limit{
 color:#7994ac;
 font-size:10px;
 margin-top:7px;
}

`;

document.head.appendChild(adminStyle);

const icons = {

 users:`
 <circle cx="9" cy="7" r="4"/>
 <path d="M2 21v-3a7 7 0 0 1 14 0v3"/>
 <path d="M17 4a4 4 0 0 1 0 7M18 14q4 1 4 7"/>
 `,

 coins:`
 <ellipse cx="12" cy="6" rx="9" ry="4"/>
 <path d="M3 6v6c0 5 18 5 18 0V6"/>
 <path d="M3 12v6c0 5 18 5 18 0v-6"/>
 `,

 games:`
 <path d="M7 6h10q4 0 5 12
 q0 5-6-1H8q-6 6-6 1Q3 6 7 6Z"/>
 <path d="M6 11h6M9 8v6M16 10h.1M18 13h.1"/>
 `,

 vip:`
 <path d="M3 8l4-5h10l4 5-9 13Z"/>
 <path d="M3 8h18M7 3l5 18 5-18"/>
 `,

 banned:`
 <circle cx="12" cy="12" r="9"/>
 <path d="M5.5 5.5l13 13"/>
 `,

 newusers:`
 <circle cx="9" cy="7" r="4"/>
 <path d="M2 21q0-7 7-7t7 7M19 7v8M15 11h8"/>
 `,

 crown:`
 <path d="M3 6l5 5 4-8 4 8 5-5-2 13H5Z"/>
 <path d="M5 22h14"/>
 `

};

function card(title,value,color,icon){

 return `
 <div class="pb-admin-card"
 style="--tone:${color};--glow:${color}25">

 <svg viewBox="0 0 24 24">
 ${icons[icon]}
 </svg>

 <strong>${number(value)}</strong>
 <small>${title}</small>

 </div>`;

}

function removeAdmin(){

 adminSession++;
 listRequest++;
 screenRequest++;

 ownerId = null;

 $("pbAdminButton")?.remove();

 if($("pbAdminRoot")){
  $("modal").close();
  $("content").replaceChildren();
 }

}

async function checkOwner(){

 removeAdmin();

 const request = adminSession;

 try{

  const {data:{user},error} =
  await pb.auth.getUser();

  if(error || !user)return;

  const result = await pb.from("user_roles")
  .select("role,is_banned")
  .eq("user_id",user.id)
  .single();

  if(request !== adminSession)return;

  if(
   result.error ||
   !result.data ||
   result.data.role !== "OWNER" ||
   result.data.is_banned
  ){
   return;
  }

  ownerId = user.id;

  const nav = document.querySelector("nav");

  if(!nav || $("pbAdminButton"))return;

  const button = document.createElement("button");

  button.id = "pbAdminButton";
  button.type = "button";

  button.innerHTML = `
   <svg viewBox="0 0 24 24">
   ${icons.crown}
   </svg>
   Адмін
  `;

  button.onclick = ()=>{

   adminPage = 0;
   adminSearch = "";

   openAdmin();

  };

  nav.insertBefore(button,nav.lastElementChild);

 }catch(error){

  console.warn(
   "Не вдалося перевірити роль власника"
  );

 }

}

async function openAdmin(){

 if(!ownerId)return;

 const request = ++screenRequest;
 const session = adminSession;

 listRequest++;

 show(`
  <div id="pbAdminRoot" class="pb-admin">

   <div class="pb-admin-loading"></div>

   <div class="pb-admin-empty">
   Завантаження статистики...
   </div>

  </div>
 `);

 try{

  const {data,error} =
  await pb.rpc("owner_statistics");

  if(error)throw error;

  if(
   request !== screenRequest ||
   session !== adminSession ||
   !$("pbAdminRoot") ||
   !$("modal").open
  )return;

  show(`

   <div id="pbAdminRoot" class="pb-admin">

    <div class="pb-admin-label">
    OWNER ACCESS
    </div>

    <div class="pb-admin-title">
    PEPE <span>CONTROL</span>
    </div>

    <div class="pb-admin-banner">

     <small>Загальна кількість Pepe Coin</small>

     <strong>
     ${number(data.total_coins)} PC
     </strong>

    </div>

    <div class="pb-admin-grid">

     ${card(
      "Гравців",
      data.total_players,
      "#65f69b",
      "users"
     )}

     ${card(
      "Нових за 24 год",
      data.new_players_24h,
      "#60ceff",
      "newusers"
     )}

     ${card(
      "Участей в іграх",
      data.total_games,
      "#bf92ff",
      "games"
     )}

     ${card(
      "VIP-гравців",
      data.vip_players,
      "#ffdc68",
      "vip"
     )}

     ${card(
      "Заблоковано",
      data.banned_players,
      "#ff788d",
      "banned"
     )}

     ${card(
      "Адміністрація",
      data.admins,
      "#ffad64",
      "crown"
     )}

    </div>

    <div class="pb-admin-section">

     Гравці

     <button
      type="button"
      class="pb-admin-refresh"
      id="pbRefresh">
      Оновити
     </button>

    </div>

    <form class="pb-admin-search"
     id="pbSearchForm">

     <input
      id="pbSearchInput"
      maxlength="80"
      placeholder="Нікнейм або ID">

     <button type="submit">
      Знайти
     </button>

    </form>

    <div id="pbPlayerList"></div>

    <div class="pb-admin-pages">

     <button type="button" id="pbPrevious">
      Назад
     </button>

     <span id="pbPageNumber"></span>

     <button type="button" id="pbNext">
      Далі
     </button>

    </div>

    <div class="pb-admin-mini">
     PEPE BATTLE • OWNER PANEL ${version}
    </div>

   </div>

  `);

  $("pbSearchInput").value = adminSearch;

  $("pbRefresh").onclick = openAdmin;

  $("pbSearchForm").onsubmit = event=>{

   event.preventDefault();

   adminSearch = $("pbSearchInput").value.trim();

   adminPage = 0;

   loadPlayers();

  };

  $("pbPrevious").onclick = ()=>{

   if(adminPage > 0){

    adminPage--;

    loadPlayers();

   }

  };

  $("pbNext").onclick = ()=>{

   adminPage++;

   loadPlayers();

  };

  $("modal").scrollTop = 0;

  await loadPlayers();

 }catch(error){

  if(
   request !== screenRequest ||
   session !== adminSession ||
   !$("pbAdminRoot") ||
   !$("modal").open
  )return;

  show(`

   <div id="pbAdminRoot" class="pb-admin">

    <div class="pb-admin-title">
     OWNER PANEL
    </div>

    <div class="pb-admin-error">
     Не вдалося завантажити статистику.
    </div>

    <p id="pbAdminErrorCode"></p>

    <button type="button"
     class="pb-admin-back"
     id="pbRetry">
     Спробувати ще раз
    </button>

   </div>

  `);

  $("pbAdminErrorCode").textContent =
  "Код помилки: " + (error.code || "NETWORK");

  $("pbRetry").onclick = openAdmin;

 }

}

async function loadPlayers(){

 const list = $("pbPlayerList");

 if(!list)return;

 const request = ++listRequest;
 const session = adminSession;

 list.innerHTML = `
  <div class="pb-admin-loading"></div>
 `;

 $("pbNext").disabled = true;
 $("pbPrevious").disabled = true;

 try{

  const {data,error} =
  await pb.rpc("owner_players",{

   search_text:adminSearch,
   page_number:adminPage

  });

  if(error)throw error;

  if(
   request !== listRequest ||
   session !== adminSession ||
   !list.isConnected
  )return;

  list.replaceChildren();

  $("pbPageNumber").textContent =
  "Сторінка " + (adminPage + 1);

  $("pbPrevious").disabled = adminPage === 0;

  $("pbNext").disabled = data.length < 30;

  if(!data.length){

   list.innerHTML = `
    <div class="pb-admin-empty">
     Гравців не знайдено
    </div>
   `;

   return;

  }

  for(const player of data){

   const item = document.createElement("div");

   item.className = "pb-player";

   item.innerHTML = `

    <div class="pb-player-avatar">

     <svg viewBox="0 0 120 120">
      <use href="#frog"></use>
     </svg>

    </div>

    <div class="pb-player-info">

     <div class="pb-player-name"></div>
     <div class="pb-player-money"></div>
     <div class="pb-player-role"></div>

    </div>

    <button type="button"
     class="pb-player-open"
     aria-label="Керування гравцем">
     ›
    </button>

   `;

   const name =
   item.querySelector(".pb-player-name");

   name.textContent = player.player_name;

   item.querySelector(".pb-player-money")
   .textContent =
   number(player.player_balance) + " PC";

   const role =
   item.querySelector(".pb-player-role");

   role.textContent =
   player.player_role +
   " • LVL " +
   player.player_level;

   if(player.player_role === "OWNER"){

    name.style.color = "#ffdc68";
    role.style.color = "#ffdc68";

   }

   if(player.player_role === "VIP"){

    role.style.color = "#c898ff";

   }

   if(player.banned){

    role.textContent = "ЗАБЛОКОВАНО";
    role.style.color = "#ff788d";

   }

   item.querySelector("button").onclick = ()=>{
    openPlayer(player);
   };

   list.appendChild(item);

  }

 }catch(error){

  if(
   request !== listRequest ||
   session !== adminSession ||
   !list.isConnected
  )return;

  list.textContent =
  "Помилка завантаження гравців: " +
  (error.code || "NETWORK");

  $("pbPrevious").disabled = adminPage === 0;

 }

}

// PLAYER CONTROL

function openPlayer(player){

 if(!ownerId)return;

 listRequest++;
 screenRequest++;

 show(`

  <div id="pbAdminRoot" class="pb-admin">

   <div class="pb-admin-label">
    PLAYER CONTROL
   </div>

   <div class="pb-profile">

    ${pbLogo()}

    <div class="pb-name"
     id="pbSelectedName"></div>

    <div class="pb-role"
     id="pbSelectedRole"></div>

    <div class="pb-admin-id"
     id="pbSelectedId"></div>

    <div class="pb-wallet">

     Баланс гравця

     <strong id="pbPlayerWallet">
      ${number(player.player_balance)} PC
     </strong>

    </div>

    <div class="pb-stat">

     Рівень

     <b>${number(player.player_level)}</b>

    </div>

    <div class="pb-stat">

     Досвід

     <b>${number(player.player_xp)} XP</b>

    </div>

    <div class="pb-stat">

     Зіграно раундів

     <b>${number(player.games)}</b>

    </div>

    <div class="pb-stat">

     Перемоги

     <b>${number(player.victories)}</b>

    </div>

    <div class="pb-stat">

     Поразки

     <b>${number(player.defeats)}</b>

    </div>

    <div class="pb-stat">

     Статус

     <b style="color:${
      player.banned ? "#ff788d" : "#65f69b"
     }">

     ${player.banned ? "Заблоковано" : "Активний"}

     </b>

    </div>

    <div class="pb-stat">

     Реєстрація

     <b id="pbRegistration"></b>

    </div>

    <div class="pb-coin-panel"
     id="pbCoinPanel">

     <div class="pb-coin-title">

      <svg viewBox="0 0 24 24">
       ${icons.coins}
      </svg>

      Керування балансом

     </div>

     <div class="pb-coin-modes">

      <button type="button"
       id="pbCoinAdd"
       class="active">
       + Видати
      </button>

      <button type="button"
       id="pbCoinRemove">
       − Забрати
      </button>

     </div>

     <label class="pb-coin-label"
      for="pbCoinAmount">
      Сума Pepe Coin
     </label>

     <input
      type="text"
      inputmode="numeric"
      id="pbCoinAmount"
      class="pb-coin-input"
      maxlength="10"
      autocomplete="off"
      placeholder="Введіть суму">

     <div class="pb-coin-quick">

      <button type="button"
       data-coins="1000">1K</button>

      <button type="button"
       data-coins="10000">10K</button>

      <button type="button"
       data-coins="100000">100K</button>

      <button type="button"
       data-coins="1000000">1M</button>

     </div>

     <div class="pb-coin-limit">
      Ліміт: 1 000 000 000 PC за операцію
     </div>

     <label class="pb-coin-label"
      for="pbCoinReason">
      Причина операції
     </label>

     <textarea
      id="pbCoinReason"
      class="pb-coin-input"
      maxlength="200"
      placeholder="Наприклад: нагорода за турнір"
     ></textarea>

     <div class="pb-coin-preview">

      <div>
       Поточний баланс
       <strong id="pbCoinCurrent"></strong>
      </div>

      <div>
       Новий баланс ≈
       <strong id="pbCoinNew"></strong>
      </div>

     </div>

     <button type="button"
      class="pb-coin-submit"
      id="pbCoinConfirm">
      Видати Pepe Coin
     </button>

     <div class="pb-coin-result"
      id="pbCoinResult"
      role="status"
      aria-live="polite"></div>

    </div>

    <button type="button"
     class="pb-admin-back"
     id="pbBackToList">
     Повернутися до списку
    </button>

    <div class="pb-admin-mini">
     PEPE CONTROL ${version} • OWNER
    </div>

   </div>

  </div>

 `);

 $("pbSelectedName").textContent =
 player.player_name;

 $("pbSelectedRole").textContent =
 player.player_role;

 $("pbSelectedId").textContent =
 "ID: " + player.player_id;

 $("pbRegistration").textContent =
 new Date(player.registered)
 .toLocaleDateString("uk-UA");

 if(player.player_role === "OWNER"){

  $("pbSelectedRole")
  .classList.add("pb-owner");

 }

 $("pbBackToList").onclick = openAdmin;

 setupCoins(player);

 $("modal").scrollTop = 0;

}

// COIN MANAGEMENT

function setupCoins(player){

 const session = adminSession;
 const screen = screenRequest;
 const target = player.player_id;

 const panel = $("pbCoinPanel");

 const addButton = $("pbCoinAdd");
 const removeButton = $("pbCoinRemove");

 const amountInput = $("pbCoinAmount");
 const reasonInput = $("pbCoinReason");

 const submitButton = $("pbCoinConfirm");
 const resultBox = $("pbCoinResult");

 const currentBox = $("pbCoinCurrent");
 const newBox = $("pbCoinNew");

 const backButton = $("pbBackToList");

 const quickButtons =
 panel.querySelectorAll("[data-coins]");

 const storageKey =
 "pb_coin_pending_" + ownerId + "_" + target;

 let balance = Number(player.player_balance);

 let mode = 1;
 let busy = false;
 let finished = false;
 let pending = null;

 function isOpen(){

  return panel.isConnected &&
  session === adminSession &&
  screen === screenRequest &&
  $("modal").open;

 }

 function message(text,type){

  resultBox.textContent = text;

  resultBox.className =
  "pb-coin-result " + type;

 }

 function amount(){

  const value = amountInput.value.trim();

  if(!/^[0-9]+$/.test(value)){
   return null;
  }

  const sum = Number(value);

  if(
   !Number.isSafeInteger(sum) ||
   sum < 1 ||
   sum > 1000000000
  ){
   return null;
  }

  return sum;

 }

 function lockFields(locked){

  addButton.disabled = locked;
  removeButton.disabled = locked;

  amountInput.disabled = locked;
  reasonInput.disabled = locked;

  quickButtons.forEach(button=>{
   button.disabled = locked;
  });

 }

 function preview(){

  const sum = amount() || 0;

  const nextBalance = balance + mode * sum;

  currentBox.textContent =
  number(balance) + " PC";

  newBox.textContent =
  number(nextBalance) + " PC";

  newBox.style.color =
  mode === -1 ? "#ff788d" : "#65f69b";

  addButton.classList.toggle(
   "active",mode === 1
  );

  removeButton.classList.toggle(
   "active",mode === -1
  );

  submitButton.classList.toggle(
   "danger",mode === -1
  );

  if(!busy && !finished){

   submitButton.textContent =
   pending
   ? "Повторити запит"
   : mode === 1
   ? "Видати Pepe Coin"
   : "Забрати Pepe Coin";

  }

 }

 addButton.onclick = ()=>{

  if(busy || finished || pending)return;

  mode = 1;

  message("","");

  preview();

 };

 removeButton.onclick = ()=>{

  if(busy || finished || pending)return;

  mode = -1;

  message("","");

  preview();

 };

 amountInput.oninput = ()=>{

  message("","");

  preview();

 };

 quickButtons.forEach(button=>{

  button.onclick = ()=>{

   if(busy || finished || pending)return;

   amountInput.value = button.dataset.coins;

   message("","");

   preview();

  };

 });

 try{

  const saved =
  sessionStorage.getItem(storageKey);

  if(saved){

   const request = JSON.parse(saved);

   if(
    request.p_target !== target ||
    !Number.isSafeInteger(request.p_amount) ||
    request.p_amount === 0 ||
    Math.abs(request.p_amount) > 1000000000 ||
    typeof request.p_reason !== "string" ||
    typeof request.p_request_id !== "string"
   ){
    throw new Error("Invalid request");
   }

   pending = request;

   mode = request.p_amount > 0 ? 1 : -1;

   amountInput.value =
   String(Math.abs(request.p_amount));

   reasonInput.value = request.p_reason;

   lockFields(true);

   message(
    "Є незавершена операція. Повтори запит із тим самим ID.",
    "wait"
   );

  }

 }catch(error){

  lockFields(true);

  submitButton.disabled = true;

  message(
   "Не вдалося перевірити незавершені операції.",
   "error"
  );

 }

 preview();

 submitButton.onclick = async ()=>{

  if(busy || finished || !isOpen())return;

  const sum = amount();

  const reason = reasonInput.value.trim();

  if(!pending){

   if(!sum){

    message(
     "Введи цілу суму від 1 до 1 000 000 000 PC.",
     "error"
    );

    return;

   }

   if(reason.length < 3 || reason.length > 200){

    message(
     "Причина повинна містити від 3 до 200 символів.",
     "error"
    );

    return;

   }

   if(
    !Number.isSafeInteger(balance) ||
    balance < 0 ||
    !target
   ){

    message(
     "Онови список гравців і спробуй ще раз.",
     "error"
    );

    return;

   }

   if(mode === -1 && sum > balance){

    message(
     "У гравця недостатньо Pepe Coin.",
     "error"
    );

    return;

   }

   if(!Number.isSafeInteger(balance + sum * mode)){

    message(
     "Перевищено максимальний баланс.",
     "error"
    );

    return;

   }

  }

  const accepted = window.confirm(

   (pending
    ? "Повторити незавершений запит?"
    : "Підтвердити операцію?") +

   "\n\nГравець: " + player.player_name +

   "\nДія: " +
   (mode === 1 ? "Видати" : "Забрати") +

   "\nСума: " + number(sum) + " PC" +

   "\nПричина: " + reason

  );

  if(!accepted)return;

  busy = true;

  lockFields(true);

  submitButton.disabled = true;
  backButton.disabled = true;

  submitButton.textContent = "Обробка...";

  message(
   "Очікуємо відповідь сервера...",
   "wait"
  );

  try{

   if(!pending){

    const request = {

     p_target:target,

     p_amount:sum * mode,

     p_reason:reason,

     p_request_id:crypto.randomUUID()

    };

    sessionStorage.setItem(
     storageKey,
     JSON.stringify(request)
    );

    pending = request;

   }

   const {data,error} = await pb.rpc(
    "owner_change_coins",
    pending
   );

   if(error){

    const messages = {

     "Access denied":
     "Недостатньо прав для операції.",

     "Player not found":
     "Гравця або гаманець не знайдено.",

     "Insufficient balance":
     "Недостатньо PC на серверному балансі.",

     "Invalid amount":
     "Некоректна сума.",

     "Invalid reason":
     "Некоректна причина.",

     "Balance limit exceeded":
     "Перевищено максимальний баланс.",

     "Invalid request":
     "Некоректний запит.",

     "Invalid wallet balance":
     "Некоректний баланс гаманця.",

     "Multiple wallets found":
     "Знайдено декілька гаманців."

    };

    if(
     Object.prototype.hasOwnProperty.call(
      messages,error.message
     )
    ){

     sessionStorage.removeItem(storageKey);

     pending = null;

     if(isOpen()){

      message(
       messages[error.message],
       "error"
      );

     }

     return;

    }

    throw error;

   }

   if(
    !data ||
    data.success !== true ||
    data.balance == null ||
    !Number.isSafeInteger(Number(data.balance))
   ){
    throw new Error("Invalid response");
   }

   sessionStorage.removeItem(storageKey);

   pending = null;

   finished = true;

   if(!isOpen())return;

   if(data.duplicate){

    message(
     "Операцію вже виконано раніше. Повторного нарахування немає. Онови список гравців.",
     "success"
    );

   }else{

    balance = Number(data.balance);

    player.player_balance = balance;

    $("pbPlayerWallet").textContent =
    number(balance) + " PC";

    currentBox.textContent =
    number(balance) + " PC";

    newBox.textContent =
    number(balance) + " PC";

    newBox.style.color = "#65f69b";

    message(

     "✓ " +

     (mode === 1 ? "Видано " : "Списано ") +

     number(sum) +

     " PC. Баланс після операції: " +

     number(balance) +

     " PC.",

     "success"

    );

   }

   submitButton.textContent =
   "Операцію виконано ✓";

   backButton.textContent =
   "Повернутися та оновити список";

  }catch(error){

   if(!isOpen())return;

   const code = error.code || "NETWORK";

   message(

    pending

    ? "Результат не підтверджено. Код: " +
      code +
      ". Повтори цей самий запит."

    : "Не вдалося підготувати операцію.",

    "error"

   );

  }finally{

   busy = false;

   if(isOpen()){

    backButton.disabled = false;

    if(!finished){

     lockFields(Boolean(pending));

     submitButton.disabled = false;

     preview();

    }

   }

  }

 };

}

// AUTHORIZATION

pb.auth.onAuthStateChange((event,session)=>{

 if(event === "SIGNED_OUT"){

  removeAdmin();

 }else if(
  event === "SIGNED_IN" ||
  event === "INITIAL_SESSION" ||
  event === "USER_UPDATED"
 ){

  if(
   event === "SIGNED_IN" &&
   ownerId &&
   session?.user?.id === ownerId &&
   $("pbAdminButton")
  ){
   return;
  }

  setTimeout(checkOwner,0);

 }

});

console.log(
 "PEPE BATTLE — OWNER PANEL " +
 version +
 " loaded"
);

})();
