/* EX101 — أوراق العمل والخرائط الذهنية وبنك الأسئلة ووضع السبورة */
(function(){
"use strict";
var D=window.EX,R=window.APP,esc=R.esc,pad=R.pad,shuf=R.shuf,$=R.$,$$=R.$$,F=R.F,A=R.A;
var SEC=["أولًا","ثانيًا","ثالثًا","رابعًا","خامسًا","سادسًا","سابعًا"];
function strip(t){return String(t).replace(/^(أولًا|ثانيًا|ثالثًا|رابعًا|خامسًا|سادسًا|سابعًا)\s*:\s*/,"")}
function defsOf(L){return L.b.filter(function(b){return b[0]=="d"})}
function lines(n){var x="";for(var i=0;i<n;i++)x+='<div class="lines"></div>';return x}
function head(title,sub,key){return '<div class="ws-head"><img src="'+A("assets/img/logo.png")+'" alt=""><div class="wt"><b>'+esc(title)+'</b><span>'+sub+'</span></div>'+(key?'<span class="ws-key">نسخة المعلم</span>':'')+'</div><div class="ws-fields"><span>الاسم: </span><span style="flex:.55">الصف: </span><span style="flex:.6">التاريخ: </span></div>'}
var FOOT='<div class="ws-foot"><span>ثانوية سلوى - نظام المسارات</span><span>إعداد: أ. بروج م. شعيب · مديرة المدرسة: أ. شريفة الصقر</span><span class="credit-supervision" hidden></span></div>';
function ans(x,key,blank){return key?'<span class="ans">'+esc(x)+'</span>':(blank||"....................")}

/* ---------- ورقة عمل الدرس ---------- */
function lessonSheet(L,key){var u=R.unit(L.u),si=0,ds=defsOf(L);
 var x='<div class="a4"><div class="ws">'+head("ورقة عمل: "+L.title,'الاستكشاف 1 الإنساني والاجتماعي • '+esc(u.name)+' • '+esc(u.track)+' • الكتاب ص '+L.pages[0]+'–'+L.pages[1],key);
 if(ds.length){var others=R.defsOfUnit(0).filter(function(d){return ds.every(function(b){return b[1]!=d.t})});var bank=ds.map(function(b){return b[1]});if(others.length)bank.push(others[(L.n*7)%others.length].t);bank=bank.sort();
  x+='<h5>'+SEC[si++]+': اكتب المصطلح الدال على كل عبارة مما يلي:</h5><div class="bank">'+bank.map(esc).join("  •  ")+'</div><ol>'+ds.map(function(b){return '<li>'+esc(b[2])+' ( '+ans(b[1],key)+' ) <small>ص'+b[3]+'</small></li>'}).join("")+'</ol>'}
 if(L.tf.length)x+='<h5>'+SEC[si++]+': ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام العبارة غير الصحيحة، مع تصويب الخطأ:</h5><ol>'+L.tf.map(function(t){return '<li>( '+(key?'<span class="ans">'+(t[1]?"✓":"✗")+'</span>':'&nbsp;&nbsp;&nbsp;')+' ) '+esc(t[0])+(key&&!t[1]?' <span class="ans">← '+esc(t[2])+'</span>':'')+' <small>ص'+t[3]+'</small></li>'}).join("")+'</ol>';
 var pr=L.prac.filter(function(p){return !p[1]});
 if(pr.length)x+='<h5>'+SEC[si++]+': الممارسات (ص'+L.prp+'):</h5><ol>'+pr.map(function(p){return '<li>'+esc(p[0])+lines(key?0:3)+'</li>'}).join("")+'</ol>';
 if(key)x+='<p class="note">الممارسات أسئلة مفتوحة لم يضع الكتاب لها إجابات نموذجية؛ يُرجع في تصحيحها إلى نص الدرس ص'+L.pages[0]+'–'+L.pages[1]+'.</p>';
 return x+FOOT+'</div></div>'}

/* ---------- ورقة عمل الوحدة: أسئلة تقويم الكتاب ---------- */
function unitSheet(n,key){var u=R.unit(n),a=D.assess[n];
 var x='<div class="a4"><div class="ws">'+head("ورقة عمل: تقويم "+u.name+" — "+u.track,'الاستكشاف 1 الإنساني والاجتماعي • أسئلة تقويم الكتاب ص '+a.pages[0]+'–'+a.pages[1],key);
 a.items.forEach(function(it){x+='<h5>'+esc(it.h)+' <small>(ص'+it.p+')</small></h5><p class="st">'+esc(it.stem)+'</p>';
  if(it.type=="mcq")x+='<div class="opts-p">'+it.opts.map(function(o,j){return '<span'+(key&&j==it.a?' class="ans"':'')+'>'+esc(o)+'</span>'}).join("")+'</div>';
  else if(it.type=="match")x+='<table class="wt2"><tr><th>(أ)</th><th>الرقم</th><th>(ب)</th></tr>'+it.left.map(function(l,k){return '<tr><td>'+(k+1)+'. '+esc(l)+'</td><td>'+(key?'<span class="ans">'+(it.a[k]+1)+'</span>':'')+'</td><td>'+(k+1)+'. '+esc(it.right[k])+'</td></tr>'}).join("")+'</table>';
  else if(it.type=="class")x+='<table class="wt2"><tr><th>العبارة</th>'+it.bins.map(function(b){return '<th>'+esc(b)+'</th>'}).join("")+'</tr>'+it.items.map(function(r){return '<tr><td>'+esc(r[0])+'</td>'+it.bins.map(function(b,j){return '<td>'+(key&&r[1]==j?'<span class="ans">✓</span>':'')+'</td>'}).join("")+'</tr>'}).join("")+'</table>';
  else if(it.type=="tfc")x+='<ol>'+it.items.map(function(t){return '<li>( '+(key?'<span class="ans">'+(t[1]?"✓":"✗")+'</span>':'&nbsp;&nbsp;&nbsp;')+' ) '+esc(t[0])+(key&&!t[1]?' <span class="ans">← '+esc(t[2])+'</span>':'')+'</li>'}).join("")+'</ol>';
  else{x+='<ol>'+it.parts.map(function(p){return '<li>'+esc(p)+lines(key?0:2)+'</li>'}).join("")+'</ol>';
   if(key&&it.guide)x+='<div class="keyb"><b>مفتاح من الكتاب:</b><ul>'+it.guide.map(function(g){return '<li>'+esc(g)+'</li>'}).join("")+'</ul></div>';
   if(key&&it.type=="calc"){var m=it.P-it.V;x+='<div class="keyb"><b>الحل بطريقة الكتاب (ص116–117):</b> المتبقي من الوحدة '+(it.P-it.V).toFixed(3)+' دينار؛ نقطة التعادل = '+it.F+' ÷ '+m.toFixed(3)+' ⟵ '+Math.ceil(it.F/m-1e-9)+' وحدة؛ وبنصف العدد ('+it.N/2+') النتيجة '+((it.N/2)*it.P-(it.F+(it.N/2)*it.V)).toFixed(3)+' دينار.</div>'}}});
 return x+FOOT+'</div></div>'}

function printHTML(html){var pa=$("#printArea");if(!pa){pa=document.createElement("div");pa.id="printArea";document.body.appendChild(pa)}pa.innerHTML=html;document.body.classList.add("printing");setTimeout(function(){window.print()},60)}
addEventListener("afterprint",function(){document.body.classList.remove("printing");var pa=$("#printArea");if(pa)pa.innerHTML=""});
R.printHTML=printHTML;

function sheetPage(kind,id){var title,mk;
 if(kind=="l"){var L=R.lesson(id);if(!L)return wsHub();title="ورقة عمل: "+L.title;mk=function(k){return lessonSheet(L,k)}}
 else{var n=+id;if(!D.assess[n])return wsHub();title="ورقة عمل: تقويم "+R.unit(n).name;mk=function(k){return unitSheet(n,k)}}
 setTimeout(function(){var key=false,pv=$("#wspv");function d(){pv.innerHTML=mk(key)}d();$("#wsk").onchange=function(){key=this.checked;d()};$("#wsp").onclick=function(){printHTML(mk(key))}},0);
 return '<section class="sec dark" style="padding-top:120px" data-tick="ورقة العمل"><div class="wrap"><div class="lab rv">أوراق العمل</div><h1 class="h-big rv">'+esc(title)+'</h1><p class="lead rv">أسئلة من نصوص الكتاب وأسئلته فقط، مع رقم الصفحة. اطبعها على ورق A4، أو اعرض نسخة المعلم بالإجابات.</p></div></section><section class="sec paper" data-tick="المعاينة"><div class="wrap"><div class="sheet-tools noprint"><button class="btn" id="wsp">🖨 طباعة</button><label class="chipbtn"><input type="checkbox" id="wsk"> نسخة المعلم (الإجابات)</label><a class="btn ghost sm" href="#/ws">→ كل أوراق العمل</a></div><p class="note noprint">للطباعة: الحجم A4، الاتجاه عمودي، الهوامش «افتراضي»، وفعّل «رسومات الخلفية».</p><div class="a4w" id="wspv"></div></div></section>'}
function wsHub(){var h=R.heroSec({label:'<b>أوراق العمل</b>',title:'أوراق <em>العمل</em>',sub:'ورقة لكل درس من مفاهيمه وعباراته وممارساته، وورقة لكل وحدة من أسئلة تقويم الكتاب. كلها قابلة للطباعة مع نسخة المعلم.'});
 h+='<section class="sec light"><div class="wrap">'+D.units.map(function(u){return '<h2 class="h-sec rv">'+esc(u.name)+': '+esc(u.track)+'</h2><div class="chips rv">'+R.lessonsOf(u.n).map(function(l){return '<a class="chipbtn" href="#/ws/l/'+l.id+'">'+l.id+' · '+esc(l.title)+'</a>'}).join("")+(D.assess[u.n]?'<a class="chipbtn on" href="#/ws/u/'+u.n+'">ورقة تقويم الوحدة</a>':'')+'</div>'}).join("")+'</div></section>';return h}

/* ---------- الخرائط الذهنية ---------- */
function mmData(n){return R.lessonsOf(n).map(function(L){var kids=[];L.b.forEach(function(b){if(b[0]=="h")kids.push([strip(b[1]),"h"]);if(b[0]=="d")kids.push([b[1],"d"])});return {L:L,kids:kids}})}
function mmHTML(n){var u=R.unit(n),br=mmData(n);return '<div class="mm"><div class="mmc"><span class="lab">'+esc(u.name)+' · '+R.pgs(u.pages)+'</span><b>'+esc(u.track)+'</b><small>'+esc(u.q)+'</small></div><div class="mmg">'+br.map(function(x,i){return '<div class="mmb c'+(i%5)+'"><a class="mmt" href="#/l/'+x.L.id+'"><span>'+pad(x.L.n)+'</span>'+esc(x.L.title)+' <small>ص'+x.L.pages[0]+'–'+x.L.pages[1]+'</small></a><ul>'+x.kids.map(function(k){return '<li class="'+k[1]+'">'+(k[1]=="d"?'<b>مفهوم:</b> ':'')+esc(k[0])+'</li>'}).join("")+'</ul></div>'}).join("")+'</div></div>'}
function mmPage(n){n=+n;var u=R.unit(n);if(!u)return mmHub();setTimeout(function(){$("#mmp").onclick=function(){printHTML('<div class="a4 land">'+mmHTML(n)+FOOT+'</div>')}},0);
 return '<section class="sec dark" style="padding-top:120px" data-tick="الخريطة"><div class="wrap"><div class="lab rv">الخرائط الذهنية · '+esc(u.name)+'</div><h1 class="h-big rv">'+esc(u.track)+'</h1><div class="chips">'+D.units.map(function(x){return '<a class="chipbtn'+(x.n==n?' on':'')+'" href="#/mm/'+x.n+'">'+esc(x.name)+'</a>'}).join("")+'</div></div></section><section class="sec paper" data-tick="الفروع"><div class="wrap">'+mmHTML(n)+'<div class="row noprint" style="margin-top:20px"><button class="btn" id="mmp">🖨 طباعة الخريطة</button><a class="btn ghost" href="#/u/'+n+'">صفحة الوحدة</a></div><p class="note">الفروع عناوين الدروس كما وردت في الكتاب، والعقد الفرعية عناوين أقسام كل درس ومفاهيمه.</p></div></section>'}
function mmHub(){return mmPage(1)}

/* ---------- بنك الأسئلة ---------- */
var BANK=null;
function buildBank(){if(BANK)return BANK;var B=[];
 D.lessons.forEach(function(L){
  L.tf.forEach(function(t){B.push({u:L.u,l:L.id,t:"صواب وخطأ",q:esc(t[0]),a:(t[1]?"✓ صحيحة":"✗ غير صحيحة — التصويب: "+esc(t[2])),p:t[3]})});
  defsOf(L).forEach(function(b){B.push({u:L.u,l:L.id,t:"المصطلح",q:"اكتب المصطلح الدال على العبارة: «"+esc(b[2])+"»",a:esc(b[1]),p:b[3]})});
  L.prac.forEach(function(p){B.push({u:L.u,l:L.id,t:p[1]?"ممارسة (مساعد الذكاء الاصطناعي)":"ممارسة",q:esc(p[0]),a:"سؤال مفتوح؛ لم يضع الكتاب له إجابة نموذجية.",p:L.prp})})});
 for(var n in D.assess)D.assess[n].items.forEach(function(it){var base={u:+n,l:"تقويم",p:it.p},q=esc(it.h)+": "+esc(it.stem),a;
  if(it.type=="mcq"){q+='<ol class="oo">'+it.opts.map(function(o){return '<li>'+esc(o)+'</li>'}).join("")+'</ol>';a=esc(it.opts[it.a])+(it.why?" — "+esc(it.why):"");B.push(Object.assign({t:"اختيار من متعدد",q:q,a:a},base))}
  else if(it.type=="match"){q+='<ol class="oo">'+it.left.map(function(l){return '<li>'+esc(l)+'</li>'}).join("")+'</ol><p>(ب): '+it.right.map(esc).join(" • ")+'</p>';a=it.left.map(function(l,k){return esc(l)+" ← "+esc(it.right[it.a[k]])}).join("<br>");B.push(Object.assign({t:"صل",q:q,a:a},base))}
  else if(it.type=="class"){q+='<ol class="oo">'+it.items.map(function(r){return '<li>'+esc(r[0])+'</li>'}).join("")+'</ol>';a=it.items.map(function(r){return esc(r[0])+" ← "+esc(it.bins[r[1]])}).join("<br>");B.push(Object.assign({t:"تصنيف",q:q,a:a},base))}
  else if(it.type=="tfc")it.items.forEach(function(t){B.push(Object.assign({t:"صواب وخطأ مع التصويب",q:esc(t[0]),a:t[1]?"✓ صحيحة":"✗ — "+esc(t[2])},base))});
  else{q+='<ol class="oo">'+it.parts.map(function(p){return '<li>'+esc(p)+'</li>'}).join("")+'</ol>';a=it.guide?it.guide.map(esc).join("<br>"):"الحل بطريقة الكتاب ص116–117 (انظر صفحة تقويم الوحدة).";B.push(Object.assign({t:it.type=="calc"?"سؤال حسابي":it.type=="case"?"حالة للتحليل":"مقالي",q:q,a:a},base))}});
 return BANK=B}
function bankPage(){var B=buildBank(),types=[];B.forEach(function(b){if(types.indexOf(b.t)<0)types.push(b.t)});
 var h=R.heroSec({label:'<b>بنك الأسئلة</b> · '+B.length+' سؤالًا',title:'بنك <em>الأسئلة</em>',sub:'كل أسئلة الموقع في مكان واحد: عبارات الدروس ومفاهيمها وممارساتها وأسئلة تقويم الكتاب، مع رقم الصفحة. صفِّ بحسب الوحدة والدرس ونوع السؤال، ثم اطبع.'});
 h+='<section class="sec light"><div class="wrap"><div class="glass form noprint qbf"><label>الوحدة<select class="inp" id="qbu"><option value="">كل الوحدات</option>'+D.units.map(function(u){return '<option value="'+u.n+'">'+esc(u.name)+' — '+esc(u.track)+'</option>'}).join("")+'</select></label><label>الدرس<select class="inp" id="qbl"></select></label><label>نوع السؤال<select class="inp" id="qbt"><option value="">كل الأنواع</option>'+types.map(function(t){return '<option>'+esc(t)+'</option>'}).join("")+'</select></label><label class="row"><input type="checkbox" id="qba"> إظهار الإجابات</label><div class="row"><span class="score" id="qbn"></span><button class="btn" id="qbp">🖨 طباعة القائمة</button></div></div><ol class="qbl" id="qbo"></ol></div></section>';
 setTimeout(function(){function lessons(){var u=$("#qbu").value;$("#qbl").innerHTML='<option value="">كل الدروس</option>'+D.lessons.filter(function(l){return !u||l.u==u}).map(function(l){return '<option value="'+l.id+'">'+l.id+' · '+esc(l.title)+'</option>'}).join("")+'<option value="تقويم">تقويم الوحدة</option>'}
  function list(){var u=$("#qbu").value,l=$("#qbl").value,t=$("#qbt").value;return B.filter(function(b){return (!u||b.u==u)&&(!l||b.l==l)&&(!t||b.t==t)})}
  function item(b,showA){return '<li class="qb"><div class="qbm"><span class="tag g">'+esc(b.t)+'</span> <span class="tag">'+(b.l=="تقويم"?"تقويم الوحدة "+b.u:"الدرس "+b.l)+'</span> <span class="pg">ص'+b.p+'</span></div><div class="qbq">'+b.q+'</div><div class="qba"'+(showA?'':' hidden')+'><b>الإجابة:</b> '+b.a+'</div></li>'}
  function draw(){var L=list(),sa=$("#qba").checked;$("#qbn").textContent=L.length+" سؤالًا";$("#qbo").innerHTML=L.map(function(b){return item(b,sa)}).join("")}
  $("#qbu").onchange=function(){lessons();draw()};$("#qbl").onchange=draw;$("#qbt").onchange=draw;$("#qba").onchange=draw;
  $("#qbp").onclick=function(){var L=list(),sa=$("#qba").checked;printHTML('<div class="a4 flow"><div class="ws">'+head("بنك الأسئلة"+(sa?" — مع الإجابات":""),'الاستكشاف 1 الإنساني والاجتماعي • '+L.length+' سؤالًا',sa)+'<ol class="qbl">'+L.map(function(b){return item(b,sa)}).join("")+'</ol>'+FOOT+'</div></div>')};
  lessons();draw()},0);
 return h}

/* ---------- وضع السبورة ---------- */
function board(on){var d=document.documentElement;d.classList.toggle("board",on);var b=$("#boardBtn");if(b)b.setAttribute("aria-pressed",on);
 try{if(on&&!document.fullscreenElement&&d.requestFullscreen)d.requestFullscreen().catch(function(){});if(!on&&document.fullscreenElement)document.exitFullscreen().catch(function(){})}catch(e){}
 setTimeout(function(){dispatchEvent(new Event("resize"))},300)}
function secs(){return $$("#view .sec").filter(function(s){return s.offsetHeight>0})}
function step(dir){var S=secs(),y=scrollY+90,i=0;for(var k=0;k<S.length;k++){if(S[k].offsetTop<=y+2)i=k}var t=S[Math.max(0,Math.min(S.length-1,i+dir))];if(t)window.scrollTo({top:t.offsetTop-70,behavior:"smooth"})}
document.addEventListener("DOMContentLoaded",function(){
 var pills=$(".hdr .pills");if(pills){var b=document.createElement("button");b.className="pill";b.id="boardBtn";b.title="وضع السبورة / ملء الشاشة";b.textContent="⛶ السبورة";b.onclick=function(){board(!document.documentElement.classList.contains("board"))};pills.insertBefore(b,pills.firstChild)}
 var nav=document.createElement("div");nav.className="bnav";nav.innerHTML='<button class="pill" data-d="-1" aria-label="القسم السابق">▲</button><button class="pill" data-d="1" aria-label="القسم التالي">▼</button><button class="pill gold" data-x aria-label="خروج">✕</button>';document.body.appendChild(nav);
 $$(".bnav [data-d]").forEach(function(x){x.onclick=function(){step(+x.dataset.d)}});$(".bnav [data-x]").onclick=function(){board(false)};
 document.addEventListener("keydown",function(e){if(!document.documentElement.classList.contains("board"))return;if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||""))return;if(e.key=="PageDown"||e.key==" "){e.preventDefault();step(1)}if(e.key=="PageUp"){e.preventDefault();step(-1)}});
 var m=$("#menu .mgrid");if(m)m.insertAdjacentHTML("beforeend",'<a href="#/ws"><i>✎</i>أوراق العمل</a><a href="#/mm/1"><i>✺</i>الخرائط الذهنية</a><a href="#/bank"><i>?</i>بنك الأسئلة</a>');
});

/* ---------- ربط المسارات وروابط الصفحات ---------- */
var r=R.routes,ol=r.l,ou=r.u,oh=r[""];
r.ws=function(a,b){var hs=(location.hash||"").replace(/^#\/?/,"").split("/");return hs[1]?sheetPage(hs[1],hs[2]):wsHub()};
r.mm=function(a){return a?mmPage(a):mmHub()};r.bank=bankPage;
r.l=function(id){var h=ol(id),L=R.lesson(id);if(!L)return h;return h.replace('<div class="meta rv d3">','<div class="meta rv d3"><a class="pill" href="#/ws/l/'+L.id+'">✎ ورقة عمل</a><a class="pill" href="#/mm/'+L.u+'">✺ الخريطة الذهنية</a>')};
r.u=function(n){var h=ou(n);if(!R.unit(n))return h;return h.replace('<div class="meta rv d3">','<div class="meta rv d3"><a class="pill" href="#/mm/'+n+'">✺ الخريطة الذهنية</a>'+(D.assess[n]?'<a class="pill" href="#/ws/u/'+n+'">✎ ورقة عمل الوحدة</a>':'')+'<a class="pill" href="#/bank">بنك الأسئلة</a>')};
r[""]=r.home=function(){var h=oh();return h.replace('<a class="glass hcard rv d2" href="#/portfolio"','<a class="glass hcard rv d2" href="#/ws"><span class="k">أوراق</span><h3>أوراق العمل</h3><p>ورقة لكل درس ووحدة مع نسخة المعلم</p></a><a class="glass hcard rv d3" href="#/mm/1"><span class="k">خرائط</span><h3>الخرائط الذهنية</h3><p>خريطة لكل وحدة من عناوين الكتاب</p></a><a class="glass hcard rv d1" href="#/bank"><span class="k">بنك</span><h3>بنك الأسئلة</h3><p>كل الأسئلة مع التصفية والطباعة</p></a><a class="glass hcard rv d2" href="#/portfolio"')};
})();
