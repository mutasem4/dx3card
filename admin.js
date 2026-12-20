var DEF=[["pubg","ببجي موبايل","PUBG","UC","موبايل","#c27a12,#4a2a05",[[60,.99,0],[325,4.99,25],[660,9.99,60],[1800,24.99,300]]],["freefire","فري فاير","FF","جوهرة","موبايل","#e8452c,#4a0f2a",[[100,.99,0],[310,2.99,10],[520,4.99,20],[1060,9.99,60]]],["cod","كول أوف ديوتي","CoD","CP","موبايل","#3b9b4a,#10301a",[[80,.99,0],[400,4.99,20],[800,9.99,60]]],["roblox","روبلوكس","RBX","روبكس","كمبيوتر","#2f7be0,#0e2255",[[400,4.99,0],[800,9.99,0],[1700,19.99,0]]]];
function fi(l,n,v,t){return '<div><label>'+l+'</label><input n="'+n+'" type="'+(t||"text")+'" value="'+esc(v)+'"'+(t==="number"?' step="any"':'')+'></div>'}
function ck(n,v){return '<div class="chk"><input n="'+n+'" type="checkbox"'+(v?' checked':'')+'><span>فعّال</span></div>'}
function login(){
 A.innerHTML='<div class="box ad" style="max-width:400px;margin:40px auto"><h2 style="margin-top:0">دخول الأدمن</h2><div class="fg" style="grid-template-columns:1fr">'+'<div><label>الإيميل</label><input id="em" type="email" dir="ltr"></div><div><label>كلمة السر</label><input id="pw" type="password" dir="ltr"></div></div><button class="btn" id="lg">دخول</button></div>';
 $("#lg").onclick=async function(){try{var r=await fetch(SB+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify({email:$("#em").value.trim(),password:$("#pw").value})});var j=await r.json();if(!r.ok)throw 0;tok=j.access_token;sessionStorage.setItem("tok",tok);admin()}catch(e){toast("الإيميل أو كلمة السر غلط")}}}
async function admin(){
 if(!tok)return login();
 try{await load()}catch(e){tok="";sessionStorage.removeItem("tok");return login()}
 var h='<div class="crumb"><a href="#home">← المتجر</a> · <a href="#" id="out">تسجيل خروج</a></div><h1 style="margin:0 0 16px">لوحة التحكم</h1><div class="ad">'+
 '<div class="box"><h3>إعدادات المتجر</h3><div class="fg" id="st">'+fi("سعر الدولار بالليرة","rate",S.rate,"number")+fi("رقم واتساب (بدون +)","whatsapp",S.whatsapp)+fi("رقم محفظة شام كاش","shamcash",S.shamcash)+'</div><button class="btn s" id="ss">حفظ الإعدادات</button></div>';
 if(!G.length)h+='<div class="box"><h3>المتجر فاضي</h3><p class="note">اضغط لتحميل ألعاب وأسعار تجريبية، وبعدها عدّل عليها.</p><button class="btn s" id="seed">تحميل ألعاب تجريبية</button></div>';
 G.forEach(function(g){h+='<div class="box" data-g="'+esc(g.id)+'"><div class="gf"><h3>'+esc(g.name)+'</h3><div class="fg">'+fi("الاسم","name",g.name)+fi("الرمز","short",g.short)+fi("الوحدة","unit",g.unit)+fi("التصنيف","cat",g.cat)+fi("الألوان","colors",g.colors)+fi("الترتيب","sort",g.sort,"number")+ck("active",g.active)+'</div><div class="acts"><button class="btn s" data-a="sg">حفظ اللعبة</button><button class="btn s d" data-a="dg">حذف</button></div></div>';
  g.pk.forEach(function(p){h+='<div class="pr" data-p="'+p.id+'"><div class="fg">'+fi("الكمية","amount",p.amount,"number")+fi("السعر $","price_usd",p.price_usd,"number")+fi("إضافي","bonus",p.bonus,"number")+ck("active",p.active)+'</div><div class="acts"><button class="btn s g" data-a="sp">حفظ</button><button class="btn s d" data-a="dp">حذف</button></div></div>'});
  h+='<div class="pr" data-np="'+esc(g.id)+'"><label style="color:var(--ac)">+ حزمة جديدة</label><div class="fg">'+fi("الكمية","amount","","number")+fi("السعر $","price_usd","","number")+fi("إضافي","bonus","0","number")+'</div><button class="btn s g" data-a="ap">إضافة حزمة</button></div></div>'});
 h+='<div class="box" id="ng"><h3>+ لعبة جديدة</h3><div class="fg">'+fi("المعرّف (إنجليزي)","id","")+fi("الاسم","name","")+fi("الرمز","short","")+fi("الوحدة","unit","")+fi("التصنيف","cat","موبايل")+fi("الألوان","colors","#2f7be0,#0e2255")+'</div><button class="btn s" data-a="ag">إضافة اللعبة</button></div></div>';
 A.innerHTML=h;
 $("#out").onclick=function(e){e.preventDefault();tok="";sessionStorage.removeItem("tok");location.hash="home"};
}
function vals(el){var o={};el.querySelectorAll("[n]").forEach(function(i){var k=i.getAttribute("n");o[k]=i.type==="checkbox"?i.checked:(i.type==="number"?(i.value===""?null:Number(i.value)):i.value.trim())});return o}
async function act(f,msg){try{await f();await admin();toast(msg||"تم الحفظ")}catch(e){toast("صار خطأ: "+String(e.message).slice(0,90))}}
document.addEventListener("click",function(e){
 var b=e.target.closest("[data-a]"),a=b&&b.dataset.a;
 if(!b||location.hash!=="#admin")return;
 var gb=b.closest("[data-g]"),pr=b.closest(".pr");
 if(a==="sg")act(function(){var v=vals(gb.querySelector(".gf"));v.id=gb.dataset.g;v.sort=v.sort||0;return api("games",{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},body:JSON.stringify([v])})});
 if(a==="dg"&&confirm("حذف اللعبة وكل حزمها؟"))act(function(){return api("games?id=eq."+encodeURIComponent(gb.dataset.g),{method:"DELETE"})},"تم الحذف");
 if(a==="sp")act(function(){return api("packages?id=eq."+pr.dataset.p,{method:"PATCH",body:JSON.stringify(vals(pr))})});
 if(a==="dp"&&confirm("حذف الحزمة؟"))act(function(){return api("packages?id=eq."+pr.dataset.p,{method:"DELETE"})},"تم الحذف");
 if(a==="ap")act(function(){var v=vals(pr);v.game_id=pr.dataset.np;v.active=true;v.bonus=v.bonus||0;if(!v.amount||v.price_usd==null)throw new Error("اكتب الكمية والسعر");return api("packages",{method:"POST",body:JSON.stringify([v])})},"تمت الإضافة");
 if(a==="ag")act(function(){var v=vals($("#ng"));if(!/^[a-z0-9-]+$/.test(v.id)||!v.name)throw new Error("المعرّف إنجليزي صغير والاسم مطلوب");v.active=true;v.sort=G.length+1;return api("games",{method:"POST",body:JSON.stringify([v])})},"تمت الإضافة")});
document.addEventListener("click",function(e){
 if(location.hash!=="#admin")return;
 if(e.target.id==="ss")act(function(){var v=vals($("#st"));return api("settings",{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},body:JSON.stringify(Object.keys(v).map(function(k){return{key:k,value:String(v[k])}}))})});
 if(e.target.id==="seed")act(async function(){var gs=DEF.map(function(d,i){return{id:d[0],name:d[1],short:d[2],unit:d[3],cat:d[4],colors:d[5],sort:i+1,active:true}});await api("games",{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},body:JSON.stringify(gs)});var ps=[];DEF.forEach(function(d){d[6].forEach(function(p){ps.push({game_id:d[0],amount:p[0],price_usd:p[1],bonus:p[2],active:true})})});await api("packages",{method:"POST",body:JSON.stringify(ps)})},"تم التحميل")});
$("#q").oninput=function(e){term=e.target.value.trim();if(!$("#lt")){location.hash="home"}else list()};
async function route(){
 var h=location.hash.slice(1);window.scrollTo(0,0);
 if(h==="admin")return admin();
 A.innerHTML='<p style="padding:60px 0;text-align:center;color:var(--mu)">جاري التحميل…</p>';
 try{await load()}catch(e){A.innerHTML='<p style="padding:60px 0;text-align:center;color:var(--er)">تعذّر الاتصال بقاعدة البيانات.</p>';return}
 var g=vis().filter(function(x){return x.id===h})[0];g?game(g):home()}
addEventListener("hashchange",route);route();
