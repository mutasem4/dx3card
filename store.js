var SB="https://rlbdrrydjbgevconwunt.supabase.co",KEY="sb_publishable_pimdE4PpTsd4pQxyOdHcrA_nH_0BNbw";
var tok=sessionStorage.getItem("tok")||"";
var $=function(s){return document.querySelector(s)},A=$("#app");
var fmt=function(n){return Math.round(n).toLocaleString("en-US")},usd=function(n){return "$"+Number(n).toFixed(2)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
function toast(m){var t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(function(){t.style.display="none"},2800)}
async function api(path,o){o=o||{};o.headers=Object.assign({apikey:KEY,"Content-Type":"application/json"},tok?{Authorization:"Bearer "+tok}:{},o.headers||{});
 var r=await fetch(SB+"/rest/v1/"+path,o);if(!r.ok)throw new Error(await r.text());var t=await r.text();return t?JSON.parse(t):null}
var S={rate:12000,whatsapp:"",shamcash:""},G=[],cat="الكل",term="";
async function load(){
 var r=await Promise.all([api("settings?select=*"),api("games?select=*&order=sort.asc,name.asc"),api("packages?select=*&order=price_usd.asc")]);
 r[0].forEach(function(x){S[x.key]=x.value});S.rate=Number(S.rate)||0;
 G=r[1].map(function(g){g.pk=r[2].filter(function(p){return p.game_id===g.id});return g});
 $("#rate").textContent="1$ = "+fmt(S.rate)+" ل.س"}
function vis(){return G.filter(function(g){return g.active&&g.pk.some(function(p){return p.active})})}
function bg(g){return "linear-gradient(135deg,"+esc(g.colors||"#2f7be0,#0e2255")+")"}
function card(g){var m=g.pk.filter(function(p){return p.active}).map(function(p){return Number(p.price_usd)});
 return '<a class="card" href="#'+esc(g.id)+'"><div class="art" style="background:'+bg(g)+'">'+esc(g.short)+'</div><div class="in"><h3>'+esc(g.name)+'</h3><small>من '+usd(Math.min.apply(0,m))+'</small><br><span class="tag">● شحن فوري</span></div></a>'}
function list(){var r=vis().filter(function(g){return(cat==="الكل"||g.cat===cat)&&g.name.indexOf(term)>-1});
 $("#lt").innerHTML=r.length?r.map(card).join(""):'<p style="color:var(--mu)">ما في ألعاب لعرضها حالياً.</p>';
 document.querySelectorAll(".tab").forEach(function(t){t.setAttribute("aria-pressed",t.textContent===cat)})}
function home(){
 var cs=["الكل"];vis().forEach(function(g){if(cs.indexOf(g.cat)<0&&g.cat)cs.push(g.cat)});
 var f=vis()[0];
 A.innerHTML='<section class="hero"><div class="ban"><h1>اشحن ألعابك بالليرة السورية<br>وتسلّمها خلال دقائق</h1><p>اختر لعبتك وأدخل رقم اللاعب وادفع عبر شام كاش بأسعار واضحة.</p>'+(f?'<a class="cta" href="#'+esc(f.id)+'">اشحن '+esc(f.name)+' الآن</a>':'')+'</div><div class="side"><div class="mini"><div class="ic">⚡</div><div><b>تسليم سريع</b><span>خلال دقائق من تأكيد الدفع</span></div></div><div class="mini"><div class="ic">💬</div><div><b>دعم على واتساب</b><span>نرد على طلبك مباشرة</span></div></div></div></section>'+
 '<div class="tabs"><h2>الألعاب</h2>'+cs.map(function(c){return '<button class="tab" aria-pressed="false">'+esc(c)+'</button>'}).join("")+'</div><div class="grid" id="lt"></div>'+
 '<section class="feat"><div><span style="font-size:22px">🔒</span><b>دفع واضح وآمن</b><span>تحوّل المبلغ وترسل الإيصال، وما بنطلب كلمات سر.</span></div><div><span style="font-size:22px">💱</span><b>أسعار بالدولار والليرة</b><span>تشوف السعر بالعملتين قبل ما تطلب.</span></div><div><span style="font-size:22px">🎮</span><b>رقم اللاعب فقط</b><span>ما منحتاج حسابك، بس رقم اللاعب (ID).</span></div></section>';
 document.querySelectorAll(".tab").forEach(function(t){t.onclick=function(){cat=t.textContent;list()}});list()}
function game(g){var sel=null,pk=g.pk.filter(function(p){return p.active});
 A.innerHTML='<div class="crumb"><a href="#home">الرئيسية</a> / '+esc(g.name)+'</div><div class="gh"><div class="art" style="background:'+bg(g)+'">'+esc(g.short)+'</div><div><h1>شحن '+esc(g.name)+'</h1><p>تسليم سريع · دفع عبر شام كاش</p></div></div><div class="pg"><div>'+
 '<div class="box"><h3><span class="n">1</span>اختر الحزمة</h3><div class="pk">'+pk.map(function(p,i){return '<button class="opt" data-i="'+i+'" aria-pressed="false">'+(p.bonus?'<span class="bn">+'+fmt(p.bonus)+' إضافي</span>':'')+'<b>'+fmt(p.amount)+' '+esc(g.unit)+'</b><span class="u">'+usd(p.price_usd)+'</span><span class="s">'+fmt(p.price_usd*S.rate)+' ل.س</span></button>'}).join("")+'</div></div>'+
 '<div class="box"><h3><span class="n">2</span>أدخل رقم اللاعب (ID)</h3><input class="fld" id="pid" inputmode="numeric" placeholder="مثال: 5123456789" autocomplete="off"><p class="note">تأكد من الرقم، لأن الشحن بيتم عليه مباشرة.</p></div>'+
 '<div class="box"><h3><span class="n">3</span>طريقة الدفع</h3><div class="pm"><div class="ic">💳</div><div><b>شام كاش</b><div class="note" style="margin:0">حوّل المبلغ بالليرة لمحفظة المتجر</div></div></div></div></div>'+
 '<aside class="box sum"><h3>ملخص الطلب</h3><div class="row"><span>اللعبة</span><span>'+esc(g.name)+'</span></div><div class="row"><span>الحزمة</span><span id="s1">—</span></div><div class="row"><span>بالدولار</span><span id="s2">—</span></div><div class="row tot"><span>الإجمالي</span><span id="s3">—</span></div><button class="btn" id="go" disabled>تابع للدفع</button></aside></div>';
 function chk(){$("#go").disabled=!(sel&&$("#pid").value.trim().length>=5)}
 document.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){document.querySelectorAll(".opt").forEach(function(x){x.setAttribute("aria-pressed","false")});b.setAttribute("aria-pressed","true");sel=pk[+b.dataset.i];$("#s1").textContent=fmt(sel.amount+sel.bonus)+" "+g.unit;$("#s2").textContent=usd(sel.price_usd);$("#s3").textContent=fmt(sel.price_usd*S.rate)+" ل.س";chk()}});
 $("#pid").oninput=chk;$("#go").onclick=function(){done(g,sel,$("#pid").value.trim())}}
function done(g,p,id){
 var msg=encodeURIComponent("طلب جديد من dx3 CARD\nاللعبة: "+g.name+"\nالحزمة: "+p.amount+" "+g.unit+"\nرقم اللاعب: "+id+"\nالمبلغ: "+fmt(p.price_usd*S.rate)+" ل.س ("+usd(p.price_usd)+")");
 A.innerHTML='<div class="box" style="max-width:580px;margin:34px auto"><h2 style="margin:0 0 6px;color:var(--ok)">تم تجهيز طلبك</h2><div class="row"><span>الحزمة</span><span>'+fmt(p.amount)+' '+esc(g.unit)+'</span></div><div class="row"><span>رقم اللاعب</span><span id="pidv" dir="ltr"></span></div><div class="row tot"><span>المبلغ</span><span>'+fmt(p.price_usd*S.rate)+' ل.س</span></div><ol class="st"><li>حوّل المبلغ عبر شام كاش إلى: <b>'+esc(S.shamcash)+'</b></li><li>خذ لقطة شاشة لإيصال التحويل.</li><li>أرسل الطلب والإيصال لنا على واتساب.</li></ol><a class="btn" target="_blank" rel="noopener" href="https://wa.me/'+esc(S.whatsapp)+'?text='+msg+'">أرسل الطلب على واتساب</a><p class="note"><a href="#home">العودة للمتجر</a></p></div>';
 $("#pidv").textContent=id}
