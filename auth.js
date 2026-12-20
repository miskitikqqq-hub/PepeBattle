// PEPE BATTLE — VERSION 0.2

const SUPABASE_URL =
"https://unqrotjadmaehlvfdsfe.supabase.co";

const SUPABASE_KEY =
"sb_publishable_H3n3jHzhKNPlXfbVR5YIXQ_uQ8cMV4J";

const pb = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const demoProfile = window.profile;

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
 animation:float 4s infinite ease-in-out;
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
 background:linear-gradient(135deg,#9affb4,#36dc80);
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

@keyframes ownerGlow{
 from{box-shadow:0 0 8px #ffbc3225}
 to{box-shadow:0 0 24px #ffbc3265}
}

.pb-wallet{
 padding:22px;
 border-radius:18px;
 margin:15px 0;
 background:linear-gradient(135deg,#174731,#112b22);
 border:1px solid #63f99b40;
}

.pb-wallet strong{
 display:block;
 color:#83ffac;
 font-size:27px;
 margin-top:8px;
}

.pb-stat{
 display:flex;
 justify-content:space-between;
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
 to{transform:rotate(360deg)}
}
`;

document.head.appendChild(authCSS);

function pbLogo(){
 return `
 <svg class="pb-logo" viewBox="0 0 120 120">
 <use href="#frog"></use>
 </svg>`;
}

function authScreen(mode="login"){

 const register = mode==="register";

 show(`
 <div class="pb-auth">

 ${pbLogo()}

 <div class="pb-title">
 PEPE <span>BATTLE</span>
 </div>

 <div class="pb-tabs">

 <button
 class="${!register?"active":""}"
 onclick="authScreen('login')">
 Вхід
 </button>

 <button
 class="${register?"active":""}"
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
 autocomplete="${register?
 "new-password":"current-password"}"
 placeholder="Мінімум 8 символів"
 required>

 ${register?`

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

 `:""}

 <button class="pb-submit" type="submit">
 ${register?"Створити акаунт":"Увійти"}
 </button>

 <div class="pb-message" role="status"></div>

 </form>

 <div class="pb-note">
 Стартовий баланс 100 000 Pepe Coin
 <br>
 Виключно віртуальні монети
 </div>

 <button class="pb-secondary"
 onclick="demoProfile()">
 Локальний демопрофіль
 </button>

 </div>
 `);

 document.getElementById("pbForm")
 .addEventListener("submit",async event=>{

 event.preventDefault();

 const form=event.currentTarget;

 const email=form.querySelector("#pbEmail")
 .value.trim();

 const password=form.querySelector("#pbPassword")
 .value;

 const message=form.querySelector(".pb-message");

 const button=form.querySelector(".pb-submit");

 message.textContent="";
 message.style.color="#ff9393";

 if(register){

 const repeat=form.querySelector("#pbRepeat").value;

 if(password!==repeat){
 message.textContent="Паролі не збігаються";
 return;
 }

 }

 button.disabled=true;
 button.textContent="Зачекай...";

 try{

 if(register){

 const {data,error}=await pb.auth.signUp({
 email,
 password,
 options:{
 emailRedirectTo:
 "https://miskitikqqq-hub.github.io/PepeBattle/"
 }
 });

 if(error)throw error;

 if(data.session){

 await openAccount();

 }else{

 message.style.color="#76ffab";
 message.textContent=
 "Перевір електронну пошту та підтвердь реєстрацію.";

 }

 }else{

 const {error}=await pb.auth.signInWithPassword({
 email,
 password
 });

 if(error)throw error;

 await openAccount();

 }

 }catch(error){

 const text=error.message||"Помилка";

 if(text.includes("Invalid login")){

 message.textContent=
 "Неправильна пошта або пароль.";

 }else if(text.includes("Email not confirmed")){

 message.textContent=
 "Спочатку підтвердь електронну пошту.";

 }else if(text.includes("rate limit")){

 message.textContent=
 "Забагато спроб. Спробуй пізніше.";

 }else if(text.includes("Invalid API key")){

 message.textContent=
 "Помилка підключення до сервера.";

 }else if(text.includes("Failed to fetch")){

 message.textContent=
 "Перевір інтернет або адресу сервера.";

 }else{

 message.textContent=text;

 }

 }finally{

 button.disabled=false;

 button.textContent=register?
 "Створити акаунт":"Увійти";

 }

 });
}

async function openAccount(){

 try{

 const {data:{session},error:sessionError}=
 await pb.auth.getSession();

 if(sessionError)throw sessionError;

 if(!session){
 authScreen();
 return;
 }

 show(`
 <div class="pb-auth">

 ${pbLogo()}

 <div class="pb-loader"></div>

 <p style="text-align:center">
 Завантаження профілю...
 </p>

 </div>
 `);

 const {data:{user},error:authError}=
 await pb.auth.getUser();

 if(authError||!user){

 authScreen();
 return;

 }

 const [p,w,r]=await Promise.all([

 pb.from("profiles")
 .select("username,level,xp,wins,losses,total_games")
 .eq("id",user.id)
 .single(),

 pb.from("wallets")
 .select("balance")
 .eq("user_id",user.id)
 .single(),

 pb.from("user_roles")
 .select("role,is_banned")
 .eq("user_id",user.id)
 .single()

 ]);

 if(p.error||w.error||r.error){

 throw new Error("Помилка отримання профілю");

 }

 const player=p.data;
 const wallet=w.data;
 const role=r.data;

 if(role.is_banned){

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

 show(`
 <div class="pb-auth pb-profile">

 ${pbLogo()}

 <div class="pb-name" id="pbName"></div>

 <div class="pb-role
 ${role.role==="OWNER"?"pb-owner":""}"
 id="pbRole"></div>

 <div class="pb-id" id="pbId"></div>

 <div class="pb-wallet">

 Серверний баланс

 <strong id="pbCoins"></strong>

 </div>

 <div class="pb-stat">
 Рівень
 <b>${Number(player.level)}</b>
 </div>

 <div class="pb-stat">
 Досвід
 <b>${Number(player.xp)} XP</b>
 </div>

 <div class="pb-stat">
 Ігри
 <b>${Number(player.total_games)}</b>
 </div>

 <div class="pb-stat">
 Перемоги
 <b>${Number(player.wins)}</b>
 </div>

 <div class="pb-stat">
 Поразки
 <b>${Number(player.losses)}</b>
 </div>

 <div class="pb-note">
 Серверний баланс поки окремий
 від локального деморежиму.
 </div>

 <button class="pb-secondary"
 onclick="demoProfile()">
 Демопрофіль
 </button>

 <button class="pb-logout"
 onclick="logoutPlayer()">
 Вийти з акаунта
 </button>

 </div>
 `);

 document.getElementById("pbName")
 .textContent=player.username;

 document.getElementById("pbRole")
 .textContent=role.role;

 document.getElementById("pbId")
 .textContent="ID: "+user.id;

 document.getElementById("pbCoins")
 .textContent=
 Number(wallet.balance)
 .toLocaleString("uk-UA")+" PC";

 }catch(error){

 show(`
 <div class="pb-auth">

 <h2>Помилка підключення</h2>

 <p>Не вдалося завантажити профіль.</p>

 <button class="pb-submit"
 onclick="openAccount()">
 Спробувати знову
 </button>

 <button class="pb-logout"
 onclick="logoutPlayer()">
 Вийти
 </button>

 </div>
 `);

 }
}

async function logoutPlayer(){

 const {error}=await pb.auth.signOut();

 if(!error){

 authScreen();

 }else{

 alert("Не вдалося вийти з акаунта.");

 }

}

window.profile=openAccount;

console.log("Pepe Battle Auth 0.2 loaded");
