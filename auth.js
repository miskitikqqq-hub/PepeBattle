// PEPE BATTLE 0.3.2
// SERVER WALLET + AUTH + PROFILE

const SUPABASE_URL =
"https://unqrotjadmaehlvfdsfe.supabase.co";

const SUPABASE_KEY =
"sb_publishable_H3n3jHzhKNPlXfbVR5YIXQ_uQ8cMV4J";

const pb = window.supabase.createClient(
 SUPABASE_URL,
 SUPABASE_KEY
);

// Зберігаємо локальний демопрофіль

const demoProfile = window.profile;

const pbAuthVersion = "0.3.2";

// Стан акаунта

let pbCurrentUser = null;
let pbCurrentName = "";
let pbCurrentRole = "";
let pbServerBalance = null;
let pbWalletChannel = null;
let pbWalletRequest = 0;
let pbAccountRequest = 0;
let pbUserGeneration = 0;
let pbBlocked = false;
let pbSessionReady = false;

const pbFmt = value =>
 Number(value ?? 0).toLocaleString("uk-UA");

const pbEl = id =>
 document.getElementById(id);

// ==========================================
// STYLES
// ==========================================

const authCSS = document.createElement("style");

authCSS.textContent = `

.pb-auth{
 animation:authOpen .35s ease;
 padding:8px;
}

@keyframes authOpen{
 from{
  opacity:0;
  transform:translateY(20px) scale(.95);
 }
 to{
  opacity:1;
  transform:translateY(0) scale(1);
 }
}

.pb-logo{
 width:95px;
 height:95px;
 display:block;
 margin:12px auto;
 filter:drop-shadow(0 0 22px #53ff8b55);
 animation:float 4s ease-in-out infinite;
}

.pb-title{
 text-align:center;
 font-weight:800;
 font-size:25px;
 margin:10px 0;
}

.pb-title span{
 color:#65f69b;
}

.pb-tabs{
 display:flex;
 background:#0b131c;
 padding:5px;
 border-radius:15px;
 gap:5px;
 margin:20px 0;
}

.pb-tabs button{
 flex:1;
 padding:12px 5px;
 border-radius:11px;
 background:transparent;
 color:#859bad;
 font-size:13px;
 font-weight:800;
}

.pb-tabs .active{
 background:#1b4935;
 color:#80ffac;
 box-shadow:0 0 18px #65f69b15;
}

.pb-input{
 width:100%;
 color:white;
 padding:15px;
 background:#0b141e;
 border:1px solid #304353;
 border-radius:13px;
 margin:8px 0 15px;
 outline:none;
 font-size:16px;
 transition:.25s;
}

.pb-input:focus{
 border-color:#65f69b;
 box-shadow:0 0 15px #65f69b25;
}

.pb-label{
 color:#adbed0;
 font-size:13px;
 font-weight:700;
}

.pb-submit{
 width:100%;
 padding:15px;
 background:linear-gradient(
  135deg,#9affb4,#36dc80
 );
 color:#072b18;
 border-radius:14px;
 font-weight:800;
 margin-top:10px;
 box-shadow:0 6px 25px #39ec7525;
}

.pb-message{
 font-size:13px;
 line-height:1.6;
 text-align:center;
 color:#ff9393;
 padding:12px 0;
 overflow-wrap:anywhere;
}

.pb-profile{
 text-align:center;
}

.pb-name{
 font-size:19px;
 font-weight:800;
 overflow-wrap:anywhere;
}

.pb-role{
 display:inline-block;
 padding:6px 17px;
 background:#65f69b20;
 color:#65f69b;
 border-radius:30px;
 margin:12px;
 font-size:12px;
 font-weight:800;
}

.pb-owner{
 color:#ffe082;
 background:#ffc40020;
 border:1px solid #ffcd4560;
 box-shadow:0 0 20px #ffbc3230;
 animation:ownerGlow 2s infinite alternate;
}

.pb-vip{
 color:#d8aeff;
 background:#a158ff20;
 border:1px solid #bb76ff50;
}

@keyframes ownerGlow{
 from{
  box-shadow:0 0 8px #ffbc3225;
 }
 to{
  box-shadow:0 0 24px #ffbc3265;
 }
}

.pb-wallet{
 padding:22px;
 border-radius:18px;
 margin:15px 0;
 background:linear-gradient(
  135deg,#174731,#112b22
 );
 border:1px solid #63f99b40;
}

.pb-wallet strong{
 display:block;
 color:#83ffac;
 font-size:27px;
 margin-top:8px;
 overflow-wrap:anywhere;
}

.pb-stat{
 display:flex;
 justify-content:space-between;
 gap:10px;
 padding:14px 0;
 color:#a3b5c7;
 border-bottom:1px solid #ffffff10;
 font-size:14px;
}

.pb-stat b{
 color:white;
}

.pb-logout{
 background:#ff52651a;
 color:#ff8595;
 padding:14px;
 border-radius:13px;
 width:100%;
 margin-top:20px;
 font-weight:800;
}

.pb-note{
 color:#8597a9;
 text-align:center;
 font-size:11px;
 line-height:1.6;
 margin-top:15px;
}

.pb-secondary{
 width:100%;
 padding:12px;
 border-radius:12px;
 background:#243443;
 margin-top:10px;
 font-weight:700;
}

.pb-id{
 font-size:11px;
 color:#91a3b8;
 overflow-wrap:anywhere;
 margin:8px 0;
}

.pb-loader{
 width:40px;
 height:40px;
 margin:25px auto;
 border:4px solid #283946;
 border-top-color:#65f69b;
 border-radius:50%;
 animation:pbSpin .8s linear infinite;
}

@keyframes pbSpin{
 to{
  transform:rotate(360deg);
 }
}

/* SERVER WALLET */

.header{
 gap:7px;
}

.header .brand{
 flex-shrink:0;
}

.header .wallet{
 position:relative;
 min-width:0;
 gap:6px;
 padding:8px 10px;
}

.header .wallet .coin{
 flex-shrink:0;
}

#pbServerWallet{
 font-size:13px;
 font-weight:800;
 overflow-wrap:anywhere;
 font-variant-numeric:tabular-nums;
 line-height:1.25;
}

#pbServerWallet[hidden]{
 display:none!important;
}

#wallet[hidden]{
 display:none!important;
}

.pb-server-mode{
 border-color:#65f69b50!important;
 box-shadow:0 0 16px #65f69b12;
}

.pb-wallet-content{
 display:flex;
 flex-direction:column;
 justify-content:center;
 min-width:0;
 gap:2px;
}

#pbWalletMode{
 font-size:8px;
 line-height:1.2;
 color:#89a0b5;
 letter-spacing:.65px;
 font-weight:800;
}

#pbWalletMode.live{
 color:#65f69b;
}

#pbWalletMode.waiting{
 color:#ffda70;
}

#pbWalletMode.error{
 color:#ff8595;
}

#pbHeaderAccount{
 min-width:0;
 max-width:110px;
 white-space:nowrap;
 overflow:hidden;
 text-overflow:ellipsis;
}

.pb-wallet-flash{
 animation:pbWalletFlash .65s ease;
}

@keyframes pbWalletFlash{
 0%{
  transform:scale(1);
 }
 35%{
  transform:scale(1.08);
  color:#65f69b;
 }
 100%{
  transform:scale(1);
 }
}

.pb-sync{
 display:flex;
 gap:7px;
 justify-content:center;
 align-items:center;
 margin:10px auto 0;
 color:#82f9a8;
 font-size:11px;
 font-weight:700;
}

.pb-sync-dot{
 width:7px;
 height:7px;
 border-radius:50%;
 background:#65f69b;
 box-shadow:0 0 10px #65f69b;
}

.pb-profile-refresh{
 width:100%;
 background:#65f69b18;
 color:#75ffaa;
 padding:13px;
 border-radius:12px;
 font-size:13px;
 font-weight:800;
 margin:10px 0 6px;
}

.pb-demo-warning{
 padding:12px;
 background:#ffce4210;
 color:#ffdb87;
 border:1px solid #ffce4230;
 border-radius:12px;
 font-size:11px;
 line-height:1.6;
 margin:14px 0;
 text-align:center;
}

@media(max-width:390px){

 .header{
  padding:12px 9px;
  gap:6px;
 }

 .header .brand{
  font-size:15px;
  gap:5px;
 }

 .header .logo{
  width:37px;
  height:37px;
 }

 .header .wallet{
  padding:8px;
  gap:5px;
 }

 .header .coin{
  width:23px;
  height:23px;
  font-size:10px;
 }

 #pbServerWallet{
  font-size:12px;
 }

 #pbHeaderAccount{
  max-width:83px;
  padding:11px 9px!important;
  font-size:12px!important;
 }

}

`;

document.head.appendChild(authCSS);

// ==========================================
// LOGO
// ==========================================

function pbLogo(){

 return `
 <svg class="pb-logo" viewBox="0 0 120 120">
  <use href="#frog"></use>
 </svg>`;

}

// ==========================================
// HEADER
// ==========================================

function pbSetupHeader(){

 const localWallet = pbEl("wallet");

 if(!localWallet)return;

 if(pbEl("pbServerWallet"))return;

 const walletBox = localWallet.parentElement;

 const wrapper = document.createElement("div");

 wrapper.className = "pb-wallet-content";

 const serverWallet = document.createElement("span");

 serverWallet.id = "pbServerWallet";

 serverWallet.textContent = "…";

 serverWallet.hidden = true;

 const mode = document.createElement("span");

 mode.id = "pbWalletMode";

 mode.textContent = "ПЕРЕВІРКА";

 mode.className = "waiting";

 walletBox.insertBefore(wrapper,localWallet);

 wrapper.appendChild(localWallet);

 wrapper.appendChild(serverWallet);

 wrapper.appendChild(mode);

 localWallet.hidden = true;

 const accountButton =
 document.querySelector(".header > button");

 if(accountButton){

  accountButton.id = "pbHeaderAccount";

  accountButton.textContent = "…";

  accountButton.onclick = openAccount;

 }

 const footer = document.querySelector("footer");

 if(footer){

  footer.innerHTML = `
   PEPE BATTLE • Версія ${pbAuthVersion}
   <br><br>
   Pepe Coin — віртуальні монети
   без грошової цінності.
  `;

 }

}

function pbUpdateHeader(){

 const localWallet = pbEl("wallet");

 const serverWallet = pbEl("pbServerWallet");

 const mode = pbEl("pbWalletMode");

 const accountButton = pbEl("pbHeaderAccount");

 const walletBox = document.querySelector(
  ".header .wallet"
 );

 if(!localWallet || !serverWallet || !mode)return;

 if(!pbSessionReady){

  localWallet.hidden = true;

  serverWallet.hidden = false;

  serverWallet.textContent = "…";

  mode.className = "waiting";

  mode.textContent = "ПЕРЕВІРКА";

  return;

 }

 if(!pbCurrentUser){

  localWallet.hidden = false;

  serverWallet.hidden = true;

  mode.className = "";

  mode.textContent = "ДЕМО";

  walletBox?.classList.remove("pb-server-mode");

  if(accountButton){

   accountButton.textContent = "Увійти";

   accountButton.title = "Увійти";

  }

  return;

 }

 localWallet.hidden = true;

 serverWallet.hidden = false;

 walletBox?.classList.add("pb-server-mode");

 if(accountButton){

  accountButton.textContent =
  pbCurrentName || "Профіль";

  accountButton.title =
  pbCurrentName || "Мій профіль";

 }

 if(pbBlocked){

  serverWallet.textContent = "—";

  mode.className = "error";

  mode.textContent = "БЛОК";

  return;

 }

 if(pbServerBalance === null){

  serverWallet.textContent = "…";

  mode.className = "waiting";

  mode.textContent = "СЕРВЕР";

  return;

 }

 serverWallet.textContent =
 pbFmt(pbServerBalance);

 mode.className = "live";

 mode.textContent = "СЕРВЕР";

}

// ==========================================
// SERVER BALANCE
// ==========================================

function pbApplyBalance(value){

 if(value === null || value === undefined){
  return false;
 }

 const balance = Number(value);

 if(
  !Number.isSafeInteger(balance) ||
  balance < 0
 ){
  return false;
 }

 const previous = pbServerBalance;

 pbServerBalance = balance;

 pbUpdateHeader();

 const profileBalance = pbEl("pbCoins");

 if(profileBalance){

  profileBalance.textContent =
  pbFmt(balance) + " PC";

 }

 const status = pbEl("pbSyncText");

 if(status){

  status.textContent =
  "Баланс синхронізовано";

 }

 if(previous !== null && previous !== balance){

  const wallet = pbEl("pbServerWallet");

  if(wallet){

   wallet.classList.remove("pb-wallet-flash");

   void wallet.offsetWidth;

   wallet.classList.add("pb-wallet-flash");

  }

 }

 return true;

}

async function pbRefreshWallet(){

 if(!pbCurrentUser || pbBlocked)return false;

 const userId = pbCurrentUser.id;

 const generation = pbUserGeneration;

 const request = ++pbWalletRequest;

 try{

  const {data,error} = await pb
  .from("wallets")
  .select("balance")
  .eq("user_id",userId)
  .single();

  if(
   generation !== pbUserGeneration ||
   request !== pbWalletRequest ||
   pbCurrentUser?.id !== userId
  ){
   return false;
  }

  if(error)throw error;

  if(!pbApplyBalance(data.balance)){

   throw new Error("Invalid balance");

  }

  return true;

 }catch(error){

  if(
   generation !== pbUserGeneration ||
   request !== pbWalletRequest
  ){
   return false;
  }

  const mode = pbEl("pbWalletMode");

  if(mode){

   mode.className = "error";

   mode.textContent = "НЕ ОНОВЛЕНО";

  }

  if(pbServerBalance === null){

   const value = pbEl("pbServerWallet");

   if(value)value.textContent = "—";

  }

  const status = pbEl("pbSyncText");

  if(status){

   status.textContent =
   "Не вдалося оновити баланс";

  }

  console.warn(
   "Wallet refresh failed:",
   error.code || error.message
  );

  return false;

 }

}

// ==========================================
// SUPABASE REALTIME
// ==========================================

function pbStopRealtime(){

 if(pbWalletChannel){

  const channel = pbWalletChannel;

  pbWalletChannel = null;

  pb.removeChannel(channel).catch(()=>{});

 }

}

function pbStartRealtime(userId){

 pbStopRealtime();

 if(!userId || pbBlocked)return;

 const generation = pbUserGeneration;

 try{

  pbWalletChannel = pb
  .channel(
   "pepe-wallet-" +
   userId +
   "-" +
   generation
  )
  .on(
   "postgres_changes",
   {
    event:"UPDATE",
    schema:"public",
    table:"wallets",
    filter:"user_id=eq." + userId
   },
   ()=>{

    if(
     generation !== pbUserGeneration ||
     pbCurrentUser?.id !== userId
    )return;

    pbRefreshWallet();

   }
  )
  .subscribe(status=>{

   if(generation !== pbUserGeneration)return;

   if(status === "SUBSCRIBED"){

    pbRefreshWallet();

   }

  });

 }catch(error){

  console.warn(
   "Realtime недоступний. Працює резервне оновлення."
  );

 }

}

// ==========================================
// ACCOUNT SESSION
// ==========================================

async function pbLoadIdentity(){

 if(!pbCurrentUser)return;

 const userId = pbCurrentUser.id;

 const generation = pbUserGeneration;

 try{

  const [profileResult,roleResult] =
  await Promise.all([

   pb.from("profiles")
   .select("username")
   .eq("id",userId)
   .single(),

   pb.from("user_roles")
   .select("role,is_banned")
   .eq("user_id",userId)
   .single()

  ]);

  if(
   generation !== pbUserGeneration ||
   pbCurrentUser?.id !== userId
  )return;

  if(!profileResult.error){

   pbCurrentName =
   profileResult.data.username || "Профіль";

  }

  if(!roleResult.error){

   pbCurrentRole =
   roleResult.data.role || "USER";

   pbBlocked =
   roleResult.data.is_banned === true;

  }

  if(pbBlocked){

   pbWalletRequest++;

   pbServerBalance = null;

   pbStopRealtime();

  }

  pbUpdateHeader();

 }catch(error){

  console.warn(
   "Не вдалося завантажити дані акаунта"
  );

 }

}

async function pbSetSession(session){

 const user = session?.user || null;

 if(
  pbSessionReady &&
  user &&
  pbCurrentUser?.id === user.id
 ){

  pbCurrentUser = user;

  await pbRefreshWallet();

  return;

 }

 pbUserGeneration++;

 pbWalletRequest++;

 pbAccountRequest++;

 pbStopRealtime();

 pbCurrentUser = user;

 pbCurrentName = "";

 pbCurrentRole = "";

 pbServerBalance = null;

 pbBlocked = false;

 pbSessionReady = true;

 pbUpdateHeader();

 if(!user)return;

 const generation = pbUserGeneration;

 await pbLoadIdentity();

 if(
  generation !== pbUserGeneration ||
  pbCurrentUser?.id !== user.id ||
  pbBlocked
 )return;

 pbStartRealtime(user.id);

 await pbRefreshWallet();

}

// ==========================================
// LOGIN / REGISTRATION
// ==========================================

function authScreen(mode="login"){

 const register = mode === "register";

 show(`

 <div class="pb-auth">

  ${pbLogo()}

  <div class="pb-title">
   PEPE <span>BATTLE</span>
  </div>

  <div class="pb-tabs">

   <button
    class="${!register ? "active" : ""}"
    onclick="authScreen('login')">
    Вхід
   </button>

   <button
    class="${register ? "active" : ""}"
    onclick="authScreen('register')">
    Реєстрація
   </button>

  </div>

  <form id="pbForm">

   <label class="pb-label" for="pbEmail">
    Електронна пошта
   </label>

   <input
    class="pb-input"
    id="pbEmail"
    type="email"
    autocomplete="email"
    placeholder="example@gmail.com"
    required>

   <label class="pb-label" for="pbPassword">
    Пароль
   </label>

   <input
    class="pb-input"
    id="pbPassword"
    type="password"
    minlength="8"
    autocomplete="${
     register ?
     "new-password" :
     "current-password"
    }"
    placeholder="Мінімум 8 символів"
    required>

   ${register ? `

    <label class="pb-label" for="pbRepeat">
     Повтори пароль
    </label>

    <input
     class="pb-input"
     id="pbRepeat"
     type="password"
     autocomplete="new-password"
     placeholder="Повторний пароль"
     required>

   ` : ""}

   <button
    class="pb-submit"
    type="submit">

    ${register ?
     "Створити акаунт" :
     "Увійти"}

   </button>

   <div class="pb-message"
    role="status"></div>

  </form>

  <div class="pb-note">

   Стартовий баланс 100 000 Pepe Coin

   <br>

   Синхронізація між пристроями

   <br>

   Виключно віртуальні монети

  </div>

  <button class="pb-secondary"
   onclick="demoProfile()">
   Локальний демопрофіль
  </button>

 </div>

 `);

 const form = pbEl("pbForm");

 form.addEventListener("submit",async event=>{

  event.preventDefault();

  const email =
  form.querySelector("#pbEmail").value.trim();

  const password =
  form.querySelector("#pbPassword").value;

  const message =
  form.querySelector(".pb-message");

  const button =
  form.querySelector(".pb-submit");

  message.textContent = "";

  message.style.color = "#ff9393";

  if(register){

   const repeat =
   form.querySelector("#pbRepeat").value;

   if(password !== repeat){

    message.textContent =
    "Паролі не збігаються";

    return;

   }

  }

  button.disabled = true;

  button.textContent = "Зачекай...";

  try{

   let result;

   if(register){

    result = await pb.auth.signUp({

     email,
     password,

     options:{

      emailRedirectTo:
      "https://miskitikqqq-hub.github.io/PepeBattle/"

     }

    });

   }else{

    result =
    await pb.auth.signInWithPassword({

     email,
     password

    });

   }

   if(result.error)throw result.error;

   if(result.data.session){

    await pbSetSession(result.data.session);

    if(form.isConnected && pbEl("modal").open){

     await openAccount();

    }

   }else{

    message.style.color = "#76ffab";

    message.textContent =
    "Перевір пошту та підтвердь реєстрацію.";

   }

  }catch(error){

   const text = error.message || "Помилка";

   if(text.includes("Invalid login")){

    message.textContent =
    "Неправильна пошта або пароль.";

   }else if(
    text.includes("Email not confirmed")
   ){

    message.textContent =
    "Спочатку підтвердь електронну пошту.";

   }else if(text.includes("rate limit")){

    message.textContent =
    "Забагато спроб. Спробуй пізніше.";

   }else if(text.includes("Invalid API key")){

    message.textContent =
    "Помилка підключення до сервера.";

   }else if(text.includes("Failed to fetch")){

    message.textContent =
    "Перевір підключення до інтернету.";

   }else{

    message.textContent = text;

   }

  }finally{

   button.disabled = false;

   button.textContent = register ?
   "Створити акаунт" :
   "Увійти";

  }

 });

}

// ==========================================
// PLAYER PROFILE
// ==========================================

async function openAccount(){

 try{

  const {data,error} =
  await pb.auth.getSession();

  if(error)throw error;

  if(!data.session){

   await pbSetSession(null);

   authScreen();

   return;

  }

  if(
   pbCurrentUser?.id !== data.session.user.id
  ){

   await pbSetSession(data.session);

  }

  const request = ++pbAccountRequest;

  const generation = pbUserGeneration;

  const userId = data.session.user.id;

  show(`

   <div class="pb-auth"
    id="pbProfileLoading">

    ${pbLogo()}

    <div class="pb-loader"></div>

    <p style="text-align:center">
     Завантаження профілю...
    </p>

   </div>

  `);

  const [p,w,r] = await Promise.all([

   pb.from("profiles")
   .select(
    "username,level,xp,wins,losses,total_games"
   )
   .eq("id",userId)
   .single(),

   pb.from("wallets")
   .select("balance")
   .eq("user_id",userId)
   .single(),

   pb.from("user_roles")
   .select("role,is_banned")
   .eq("user_id",userId)
   .single()

  ]);

  if(
   request !== pbAccountRequest ||
   generation !== pbUserGeneration ||
   pbCurrentUser?.id !== userId ||
   !pbEl("pbProfileLoading") ||
   !pbEl("modal").open
  )return;

  if(p.error || w.error || r.error){

   throw new Error(
    "Помилка отримання профілю"
   );

  }

  const player = p.data;

  const role = r.data;

  pbCurrentName = player.username;

  pbCurrentRole = role.role;

  pbBlocked = role.is_banned === true;

  if(pbBlocked){

   pbStopRealtime();

   pbWalletRequest++;

   pbServerBalance = null;

   pbUpdateHeader();

   show(`

    <div class="pb-auth">

     <h2>Акаунт заблоковано</h2>

     <p>Звернися до адміністрації.</p>

     <button class="pb-logout"
      onclick="logoutPlayer()">
      Вийти
     </button>

    </div>

   `);

   return;

  }

  if(!pbWalletChannel){

   pbStartRealtime(userId);

  }

  pbApplyBalance(w.data.balance);

  show(`

   <div class="pb-auth pb-profile">

    ${pbLogo()}

    <div class="pb-name"
     id="pbName"></div>

    <div class="pb-role ${
     role.role === "OWNER"
     ? "pb-owner"
     : role.role === "VIP"
     ? "pb-vip"
     : ""
    }" id="pbRole"></div>

    <div class="pb-id"
     id="pbId"></div>

    <div class="pb-wallet">

     Серверний баланс

     <strong id="pbCoins"></strong>

     <div class="pb-sync">

      <span class="pb-sync-dot"></span>

      <span id="pbSyncText">
       Баланс синхронізовано
      </span>

     </div>

    </div>

    <button
     class="pb-profile-refresh"
     id="pbRefreshWalletButton">

     ↻ Оновити баланс

    </button>

    <div class="pb-stat">

     Рівень

     <b>${pbFmt(player.level)}</b>

    </div>

    <div class="pb-stat">

     Досвід

     <b>${pbFmt(player.xp)} XP</b>

    </div>

    <div class="pb-stat">

     Ігри

     <b>${pbFmt(player.total_games)}</b>

    </div>

    <div class="pb-stat">

     Перемоги

     <b>${pbFmt(player.wins)}</b>

    </div>

    <div class="pb-stat">

     Поразки

     <b>${pbFmt(player.losses)}</b>

    </div>

    <div class="pb-note">

     Баланс акаунта зберігається на сервері.

     <br>

     Доступний після входу з інших пристроїв.

    </div>

    <div class="pb-demo-warning">

     Тренувальний Jackpot використовує
     окремі локальні демомонети.

    </div>

    <button class="pb-secondary"
     onclick="demoProfile()">

     Демопрофіль

    </button>

    <button class="pb-logout"
     onclick="logoutPlayer()">

     Вийти з акаунта

    </button>

    <div class="pb-note">
     PEPE BATTLE • ${pbAuthVersion}
    </div>

   </div>

  `);

  pbEl("pbName").textContent =
  player.username;

  pbEl("pbRole").textContent =
  role.role;
  
  // Завершення профілю

  pbEl("pbId").textContent =
  "ID: " + userId;

  if(role.role === "OWNER"){

   pbEl("pbRole").textContent =
   "👑 OWNER";

  }else if(role.role === "VIP"){

   pbEl("pbRole").textContent =
   "💎 VIP";

  }

  if(!pbApplyBalance(w.data.balance)){

   pbEl("pbCoins").textContent = "—";

   pbEl("pbSyncText").textContent =
   "Не вдалося отримати баланс";

  }

  pbUpdateHeader();

  const refreshButton =
  pbEl("pbRefreshWalletButton");

  refreshButton.onclick = async ()=>{

   refreshButton.disabled = true;

   refreshButton.textContent =
   "⏳ Оновлення...";

   try{

    await pbRefreshWallet();

   }finally{

    refreshButton.disabled = false;

    refreshButton.textContent =
    "↻ Оновити баланс";

   }

  };

 }catch(error){

  console.error(
   "PEPE PROFILE ERROR:",
   error.message
  );

  show(`

   <div class="pb-auth">

    ${pbLogo()}

    <div class="pb-title">
     Помилка профілю
    </div>

    <div class="pb-message">

     Не вдалося завантажити
     дані акаунта.

     <br>

     Перевір підключення
     до інтернету.

    </div>

    <button
     class="pb-submit"
     onclick="openAccount()">

     ↻ Спробувати ще раз

    </button>

    <button
     class="pb-logout"
     onclick="logoutPlayer()">

     Вийти з акаунта

    </button>

   </div>

  `);

 }

}

// ==========================================
// LOGOUT
// ==========================================

async function logoutPlayer(){

 try{

  const {error} =
  await pb.auth.signOut();

  if(error)throw error;

  if(pbCurrentUser){

   await pbSetSession(null);

  }

  authScreen();

 }catch(error){

  console.error(
   "PEPE LOGOUT ERROR:",
   error.message
  );

  alert(
   "Не вдалося вийти з акаунта. " +
   "Перевір інтернет."
  );

 }

}

// ==========================================
// GLOBAL FUNCTIONS
// ==========================================

window.openAccount = openAccount;

window.profile = openAccount;

window.authScreen = authScreen;

window.logoutPlayer = logoutPlayer;

window.pbRefreshWallet = pbRefreshWallet;

window.pbLogo = pbLogo;

// ==========================================
// HEADER INITIALIZATION
// ==========================================

pbSetupHeader();

pbUpdateHeader();

// ==========================================
// DEMO JACKPOT
// ==========================================

if(typeof window.jackpot === "function"){

 const pbOriginalJackpot =
 window.jackpot;

 window.jackpot = function(...args){

  const result =
  pbOriginalJackpot.apply(this,args);

  const content = pbEl("content");

  if(
   content &&
   !pbEl("pbJackpotWarning")
  ){

   const warning =
   document.createElement("div");

   warning.id = "pbJackpotWarning";

   warning.className =
   "pb-demo-warning";

   warning.textContent =
   "🎮 Тренувальний режим. " +
   "Використовуються локальні " +
   "демомонети. Серверний баланс " +
   "не змінюється.";

   const gameWindow =
   content.querySelector(".window");

   if(gameWindow){

    gameWindow.before(warning);

   }else{

    content.prepend(warning);

   }

  }

  return result;

 };

}

// ==========================================
// UPDATE AFTER ADMIN CLOSE
// ==========================================

const pbMainModal = pbEl("modal");

if(pbMainModal){

 pbMainModal.addEventListener(
  "close",
  ()=>{

   pbAccountRequest++;

   if(pbCurrentUser && !pbBlocked){

    pbRefreshWallet();

   }

  }
 );

}

// ==========================================
// UPDATE WHEN RETURNING TO SITE
// ==========================================

document.addEventListener(
 "visibilitychange",
 ()=>{

  if(
   document.visibilityState === "visible" &&
   pbCurrentUser &&
   !pbBlocked
  ){

   pbRefreshWallet();

  }

 }
);

// ==========================================
// INTERNET RESTORED
// ==========================================

window.addEventListener("online",()=>{

 if(pbCurrentUser && !pbBlocked){

  pbRefreshWallet();

 }

});

// ==========================================
// BACKUP WALLET UPDATE
// ==========================================

setInterval(()=>{

 if(
  pbCurrentUser &&
  !pbBlocked &&
  navigator.onLine &&
  document.visibilityState === "visible"
 ){

  pbRefreshWallet();

 }

},10000);

// ==========================================
// AUTH SESSION LISTENER
// ==========================================

let pbSessionEvent = 0;

pb.auth.onAuthStateChange(
 (event,session)=>{

  const eventId = ++pbSessionEvent;

  setTimeout(async ()=>{

   if(eventId !== pbSessionEvent)return;

   try{

    if(event === "SIGNED_OUT"){

     const wasLoggedIn =
     Boolean(pbCurrentUser);

     await pbSetSession(null);

     if(
      wasLoggedIn &&
      pbEl("modal")?.open
     ){

      authScreen();

     }

     return;

    }

    if(
     event === "INITIAL_SESSION" ||
     event === "SIGNED_IN" ||
     event === "TOKEN_REFRESHED" ||
     event === "USER_UPDATED" ||
     event === "PASSWORD_RECOVERY"
    ){

     await pbSetSession(session);

    }

   }catch(error){

    console.error(
     "PEPE SESSION ERROR:",
     error.message
    );

    if(!pbSessionReady){

     pbSessionReady = true;

     pbUpdateHeader();

    }

   }

  },0);

 }
);

// ==========================================
// PEPE BATTLE READY
// ==========================================

console.log(
 "PEPE BATTLE 0.3.2 — SERVER WALLET LOADED"
);

// END OF AUTH.JS
