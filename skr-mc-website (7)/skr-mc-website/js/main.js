const IP="Kathikworldsmp.aternos.me:58359";
const toast=t=>{const e=document.getElementById("toast");e.textContent=t;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),1800);};
document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=async()=>{
 try{await navigator.clipboard.writeText(IP);}catch(e){const t=document.createElement("textarea");t.value=IP;document.body.append(t);t.select();document.execCommand("copy");t.remove();}
 toast("Server IP copied!");});
// live server status (Aternos servers are often offline until started)
(async()=>{const d=document.getElementById("dot"),s=document.getElementById("statusText");
 try{const r=await fetch("https://api.mcsrvstat.us/3/"+IP);const j=await r.json();
  if(j.online){d.className="dot on";s.textContent="Online - "+j.players.online+"/"+j.players.max+" players";}
  else{d.className="dot off";s.textContent="Offline right now";}
 }catch(e){s.textContent="Status unavailable";}})();
// gallery: loads assets/screenshots/1.jpg ... 19.jpg, hides missing ones
const g=document.getElementById("gallery"),lb=document.getElementById("lightbox"),lbi=lb.querySelector("img");
for(let i=1;i<=6;i++){const im=new Image();im.style.order=i;im.decoding="async";im.dataset.full="assets/screenshots/"+i+".jpg";im.src="assets/screenshots/thumbs/"+i+".jpg";im.alt="SKR MC SERVER screenshot "+i;
 im.onload=()=>{g.append(im);document.getElementById("galleryWrap").classList.remove("hidden");};
 im.onclick=()=>{lbi.src=im.dataset.full;lb.classList.add("show");};}
lb.onclick=()=>lb.classList.remove("show");
