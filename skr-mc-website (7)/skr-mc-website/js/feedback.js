(function(){
const form=document.querySelector("#fbForm"),list=document.querySelector("#fbList");
if(!form)return;
const useFB=window.SKRUseFB;let db=null;
if(useFB&&firebase.firestore)db=firebase.firestore();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);
const msg=(t,type)=>{const m=document.querySelector("#msg");m.className="msg "+type;m.textContent=t;};
async function load(){
 let items=[];
 if(db){try{const s=await db.collection("feedback").orderBy("time","desc").limit(10).get();items=s.docs.map(d=>d.data());}catch(e){}}
 else items=(JSON.parse(localStorage.getItem("skr_feedback")||"[]")).slice(0,10);
 list.innerHTML=items.length?items.map(f=>`<div class="fb-item"><b>${esc(f.name)}</b><span class="badge">${esc(f.category)}</span><div style="color:#e6d3a3;margin:4px 0">${stars(f.rating)}</div><div>${esc(f.message)}</div><small>${new Date(f.time).toLocaleString()}</small></div>`).join(""):'<p class="sub">No feedback yet. Be the first!</p>';
}
SKRAuth.ready(u=>{if(u){form.name.value=u.name;form.email.value=u.email;}});
form.onsubmit=async e=>{e.preventDefault();
 const rating=+(form.rating.value||0),message=form.message.value.trim();
 if(!rating)return msg("Please select a star rating.","error");
 if(message.length<10)return msg("Feedback should be at least 10 characters.","error");
 const last=+localStorage.getItem("skr_fb_last")||0;
 if(Date.now()-last<30000)return msg("Please wait 30 seconds before sending again.","error");
 const data={name:form.name.value.trim()||"Anonymous",email:form.email.value.trim(),category:form.category.value,rating,message,time:Date.now()};
 const b=form.querySelector("button[type=submit]");b.disabled=true;
 try{
  if(db)await db.collection("feedback").add(data);
  else{const a=JSON.parse(localStorage.getItem("skr_feedback")||"[]");a.unshift(data);localStorage.setItem("skr_feedback",JSON.stringify(a));}
  localStorage.setItem("skr_fb_last",Date.now());
  msg("Thank you! Your feedback was sent.","ok");form.message.value="";form.rating.value="";
  form.querySelectorAll("[name=rating]").forEach(r=>r.checked=false);load();
 }catch(err){msg("Could not send feedback. Try again.","error");}
 b.disabled=false;
};
load();
})();
