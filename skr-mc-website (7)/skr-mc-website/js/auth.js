(function(){
const cfg=window.SKR_FIREBASE_CONFIG||{};
const useFB=!!(window.firebase&&cfg.apiKey&&!cfg.apiKey.startsWith("YOUR_"));
let fbAuth=null;
if(useFB){firebase.initializeApp(cfg);fbAuth=firebase.auth();}
const $=s=>document.querySelector(s);
const LS=(k,v)=>v===undefined?JSON.parse(localStorage.getItem(k)||"null"):localStorage.setItem(k,JSON.stringify(v));
async function hash(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");}
const fbErr={"auth/email-already-in-use":"This email is already registered.","auth/invalid-credential":"Wrong email or password.","auth/user-not-found":"No account found with this email.","auth/wrong-password":"Wrong email or password.","auth/weak-password":"Password is too weak.","auth/popup-closed-by-user":"Google sign-in was cancelled.","auth/too-many-requests":"Too many attempts. Try again later."};
const nice=e=>fbErr[e.code]||e.message||"Something went wrong.";

const Auth={
 mode:useFB?"firebase":"demo",
 user(){ if(useFB){const u=fbAuth.currentUser;return u&&{name:u.displayName||u.email.split("@")[0],email:u.email,photo:u.photoURL};} return LS("skr_session"); },
 async signup(name,email,pw){
  if(useFB){const c=await fbAuth.createUserWithEmailAndPassword(email,pw);await c.user.updateProfile({displayName:name});return;}
  const users=LS("skr_users")||{};email=email.toLowerCase();
  if(users[email])throw{message:"This email is already registered."};
  users[email]={name,email,pw:await hash(pw),created:Date.now()};LS("skr_users",users);LS("skr_session",{name,email});
 },
 async login(email,pw,remember){
  if(useFB){await fbAuth.setPersistence(remember?firebase.auth.Auth.Persistence.LOCAL:firebase.auth.Auth.Persistence.SESSION);await fbAuth.signInWithEmailAndPassword(email,pw);return;}
  const u=(LS("skr_users")||{})[email.toLowerCase()];
  if(!u||u.pw!==await hash(pw))throw{message:"Wrong email or password."};
  LS("skr_session",{name:u.name,email:u.email});
 },
 async reset(email){
  if(!useFB)throw{message:"Password reset email works after Firebase setup (see README)."};
  await fbAuth.sendPasswordResetEmail(email);
 },
 async logout(){ if(useFB)await fbAuth.signOut(); else localStorage.removeItem("skr_session"); location.href="login.html"; },
 ready(cb){ if(useFB)fbAuth.onAuthStateChanged(()=>cb(Auth.user())); else cb(Auth.user()); }
};
window.SKRAuth=Auth;window.SKRUseFB=useFB;

function msg(t,type){const m=$("#msg");if(!m)return;m.className="msg "+type;m.textContent=t;}
function busy(b,on,t){b.disabled=on;if(t)b.dataset.t=b.textContent,b.textContent=on?t:b.dataset.t;}
const goHome=()=>location.href=new URLSearchParams(location.search).get("next")||"index.html";

// navbar state
Auth.ready(u=>{
 document.querySelectorAll("[data-auth=in]").forEach(e=>e.classList.toggle("hidden",!u));
 document.querySelectorAll("[data-auth=out]").forEach(e=>e.classList.toggle("hidden",!!u));
 document.querySelectorAll("[data-user-name]").forEach(e=>e.textContent=u?u.name:"");
 const page=document.body.dataset.page;
 if(u&&(page==="login"||page==="signup"))goHome();
 if(!u&&page==="account")location.href="login.html?next=account.html";
});
document.querySelectorAll("[data-logout]").forEach(b=>b.onclick=e=>{e.preventDefault();Auth.logout();});
document.querySelectorAll(".eye").forEach(b=>b.onclick=()=>{const i=b.parentElement.querySelector("input");i.type=i.type==="password"?"text":"password";b.textContent=i.type==="password"?"Show":"Hide";});
document.querySelectorAll(".mode-note").forEach(n=>{if(!useFB)n.textContent="Demo mode: accounts are saved only in this browser. Add Firebase keys to go live.";});

const login=$("#loginForm");
if(login)login.onsubmit=async e=>{e.preventDefault();const b=login.querySelector("button[type=submit]");busy(b,true,"Signing in...");
 try{await Auth.login(login.email.value.trim(),login.password.value,login.remember.checked);msg("Welcome back! Redirecting...","ok");setTimeout(goHome,600);}
 catch(err){msg(nice(err),"error");busy(b,false);}};
const forgot=$("#forgot");
if(forgot)forgot.onclick=async e=>{e.preventDefault();const em=login.email.value.trim();if(!em)return msg("Type your email first, then click Forgot password.","error");
 try{await Auth.reset(em);msg("Reset link sent. Check your email.","ok");}catch(err){msg(nice(err),"error");}};

const signup=$("#signupForm");
if(signup){
 const pw=signup.password,bar=$("#meter span");
 pw.oninput=()=>{const v=pw.value;let s=0;if(v.length>=8)s++;if(/[A-Z]/.test(v))s++;if(/[0-9]/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;
  bar.style.width=(s*25)+"%";bar.style.background=["#ff5d6c","#ff5d6c","#ffb020","#8f3dff","#e6d3a3"][s];};
 signup.onsubmit=async e=>{e.preventDefault();const b=signup.querySelector("button[type=submit]");
  const n=signup.name.value.trim(),em=signup.email.value.trim(),p=pw.value;
  if(n.length<3)return msg("Enter your name (min 3 letters).","error");
  if(!/^\S+@\S+\.\S+$/.test(em))return msg("Enter a valid email.","error");
  if(p.length<8||!/[0-9]/.test(p)||!/[A-Za-z]/.test(p))return msg("Password: min 8 characters with letters and numbers.","error");
  if(p!==signup.confirm.value)return msg("Passwords do not match.","error");
  if(!signup.terms.checked)return msg("Please accept the server rules.","error");
  busy(b,true,"Creating account...");
  try{await Auth.signup(n,em,p);msg("Account created! Redirecting...","ok");setTimeout(goHome,700);}
  catch(err){msg(nice(err),"error");busy(b,false);}};
}
})();
