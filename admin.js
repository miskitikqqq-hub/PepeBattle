// PEPE BATTLE 0.3 — OWNER PANEL

(() => {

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
 animation:adminAppear .35s ease;
 padding-top:5px;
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
 radial-gradient(circle at 90% 15%,#ffc84d30,transparent 55%),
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
 transition:.25s;
 animation:adminAppear .4s both;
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

`;

document.head.appendChild(adminStyle);

const byId = id=>document.getElementById(id);

const number = n=>
 Number(n??0).toLocaleString("uk-UA");

let adminPage=0;
let adminSearch="";
let adminSession=0;
let listRequest=0;

const adminIcons={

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

function adminCard(title,value,color,icon){

 return `
 <div class="pb-admin-card"
 style="--tone:${color};--glow:${color}25">

 <svg viewBox="0 0 24 24">
 ${adminIcons[icon]}
 </svg>

 <strong>${number(value)}</strong>

 <small>${title}</small>

 </div>`;

}

function removeAdmin(){

 adminSession++;
 listRequest++;

 const button=byId("pbAdminButton");

 if(button)button.remove();

 if(byId("pbAdminRoot")){
   byId("modal").close();
   byId("content").replaceChildren();
 }

}

async function checkOwner(){

 removeAdmin();

 const request=adminSession;

 try{

 const {data:{user},error}=await pb.auth.getUser();

 if(error||!user)return;

 const result=await pb.from("user_roles")
 .select("role,is_banned")
 .eq("user_id",user.id)
 .single();

 if(request!==adminSession)return;

 if(result.error||
 !result.data||
 result.data.role!=="OWNER"||
 result.data.is_banned){
   return;
 }

 const nav=document.querySelector("nav");

 if(!nav||byId("pbAdminButton"))return;

 const button=document.createElement("button");

 button.id="pbAdminButton";

 button.innerHTML=`
 <svg viewBox="0 0 24 24">
 ${adminIcons.crown}
 </svg>
 Адмін
 `;

 button.addEventListener("click",()=>{

 adminPage=0;
 adminSearch="";
 openAdmin();

 });

 nav.insertBefore(button,nav.lastElementChild);

 }catch(error){

 console.warn("Не вдалося перевірити роль адміністратора");

 }

}

async function openAdmin(){

 const request=adminSession;

 show(`
 <div id="pbAdminRoot" class="pb-admin">
 <div class="pb-admin-loading"></div>
 <div class="pb-admin-empty">
 Завантаження статистики...
 </div>
 </div>
 `);

 try{

 const {data,error}=await pb.rpc("owner_statistics");

 if(error)throw error;

 if(request!==adminSession||
 !byId("pbAdminRoot")||
 !byId("modal").open)return;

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

 ${adminCard(
 "Гравців",
 data.total_players,
 "#65f69b",
 "users"
 )}

 ${adminCard(
 "Нових за 24 год",
 data.new_players_24h,
 "#60ceff",
 "newusers"
 )}

 ${adminCard(
 "Участей в іграх",
 data.total_games,
 "#bf92ff",
 "games"
 )}

 ${adminCard(
 "VIP-гравців",
 data.vip_players,
 "#ffdc68",
 "vip"
 )}

 ${adminCard(
 "Заблоковано",
 data.banned_players,
 "#ff788d",
 "banned"
 )}

 ${adminCard(
 "Адміністрація",
 data.admins,
 "#ffad64",
 "crown"
 )}

 </div>

 <div class="pb-admin-section">

 Гравці

 <button class="pb-admin-refresh"
 id="pbRefresh">
 Оновити
 </button>

 </div>

 <form class="pb-admin-search" id="pbSearchForm">

 <input
 id="pbSearchInput"
 maxlength="80"
 placeholder="Нікнейм або ID">

 <button type="submit">Знайти</button>

 </form>

 <div id="pbPlayerList"></div>

 <div class="pb-admin-pages">

 <button id="pbPrevious">
 Назад
 </button>

 <span id="pbPageNumber"></span>

 <button id="pbNext">
 Далі
 </button>

 </div>

 <div class="pb-admin-mini">
 PEPE BATTLE • OWNER PANEL 0.3
 </div>

 </div>
 `);

 byId("pbSearchInput").value=adminSearch;

 byId("pbRefresh").onclick=openAdmin;

 byId("pbSearchForm").onsubmit=e=>{

 e.preventDefault();

 adminSearch=byId("pbSearchInput").value.trim();

 adminPage=0;

 loadPlayers();

 };

 byId("pbPrevious").onclick=()=>{

 if(adminPage>0){
 adminPage--;
 loadPlayers();
 }

 };

 byId("pbNext").onclick=()=>{

 adminPage++;
 loadPlayers();

 };

 await loadPlayers();

 }catch(error){

 if(request!==adminSession)return;

 if(!byId("pbAdminRoot"))return;

 show(`
 <div id="pbAdminRoot" class="pb-admin">

 <div class="pb-admin-title">
 OWNER PANEL
 </div>

 <div class="pb-admin-error">
 Не вдалося завантажити статистику.
 </div>

 <p id="pbAdminErrorCode"></p>

 <button class="pb-admin-back" id="pbRetry">
 Спробувати ще раз
 </button>

 </div>
 `);

 byId("pbAdminErrorCode").textContent=
 "Код помилки: "+(error.code||"NETWORK");

 byId("pbRetry").onclick=openAdmin;

 }

}

async function loadPlayers(){

 const list=byId("pbPlayerList");

 if(!list)return;

 const request=++listRequest;
 const session=adminSession;

 list.innerHTML=`
 <div class="pb-admin-loading"></div>
 `;

 byId("pbNext").disabled=true;

 byId("pbPrevious").disabled=true;

 try{

 const {data,error}=await pb.rpc("owner_players",{

 search_text:adminSearch,

 page_number:adminPage

 });

 if(error)throw error;

 if(request!==listRequest||
 session!==adminSession||
 !list.isConnected)return;

 list.replaceChildren();

 byId("pbPageNumber").textContent=
 "Сторінка "+(adminPage+1);

 byId("pbPrevious").disabled=adminPage===0;

 byId("pbNext").disabled=data.length<30;

 if(!data.length){

 list.innerHTML=`
 <div class="pb-admin-empty">
 Гравців не знайдено
 </div>
 `;

 return;

 }

 for(const player of data){

 const item=document.createElement("div");

 item.className="pb-player";

 item.innerHTML=`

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

 <button class="pb-player-open"
 aria-label="Відкрити картку гравця">
 ›
 </button>

 `;

 const name=item.querySelector(".pb-player-name");

 name.textContent=player.player_name;

 item.querySelector(".pb-player-money")
 .textContent=number(player.player_balance)+" PC";

 const role=item.querySelector(".pb-player-role");

 role.textContent=player.player_role+
 " • LVL "+player.player_level;

 if(player.player_role==="OWNER"){

 name.style.color="#ffdc68";
 role.style.color="#ffdc68";

 }

 if(player.player_role==="VIP"){

 role.style.color="#c898ff";

 }

 if(player.banned){

 role.textContent="ЗАБЛОКОВАНО";
 role.style.color="#ff788d";

 }

 item.querySelector("button").onclick=()=>{
 openPlayer(player);
 };

 list.appendChild(item);

 }

 }catch(error){

 if(request!==listRequest||
 session!==adminSession||
 !list.isConnected)return;

 list.textContent=
 "Помилка завантаження гравців: "+
 (error.code||"NETWORK");

 byId("pbPrevious").disabled=adminPage===0;

 }

}

function openPlayer(player){

 listRequest++;

 show(`
 <div id="pbAdminRoot" class="pb-admin">

 <div class="pb-admin-label">
 PLAYER INFO
 </div>

 <div class="pb-profile">

 ${pbLogo()}

 <div class="pb-name" id="pbSelectedName"></div>

 <div class="pb-role" id="pbSelectedRole"></div>

 <div class="pb-admin-id" id="pbSelectedId"></div>

 <div class="pb-wallet">

 Баланс гравця

 <strong>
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
 player.banned?"#ff788d":"#65f69b"
 }">

 ${player.banned?"Заблоковано":"Активний"}

 </b>

 </div>

 <div class="pb-stat">

 Реєстрація

 <b>
 ${new Date(player.registered)
 .toLocaleDateString("uk-UA")}
 </b>

 </div>

 <button class="pb-admin-back" id="pbBackToList">

 Повернутися до списку

 </button>

 <div class="pb-admin-mini">
 Режим перегляду • OWNER
 </div>

 </div>
 </div>
 `);

 byId("pbSelectedName").textContent=
 player.player_name;

 byId("pbSelectedRole").textContent=
 player.player_role;

 byId("pbSelectedId").textContent=
 "ID: "+player.player_id;

 if(player.player_role==="OWNER"){

 byId("pbSelectedRole").classList.add("pb-owner");

 }

 byId("pbBackToList").onclick=openAdmin;

 byId("modal").scrollTop=0;

}

pb.auth.onAuthStateChange((event)=>{

 if(event==="SIGNED_OUT"){

 removeAdmin();

 }else if(
 event==="SIGNED_IN"||
 event==="INITIAL_SESSION"||
 event==="USER_UPDATED"
 ){

 setTimeout(checkOwner,0);

 }

});

console.log("Pepe Battle Owner Panel 0.3 loaded");

})();
