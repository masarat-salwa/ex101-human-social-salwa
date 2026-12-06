/* EX101 — المحرك الأساسي: التوجيه والعرض والحركة */
(function(){
"use strict";
var D=window.EX, R=window.APP={};
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
function A(p){return (window.ASSETS&&window.ASSETS[p])||p}
function F(id){return A(id.indexOf("/")>-1?"assets/"+id+".webp":"assets/fig/"+id+".webp")}
function figsIn(a,b){return (D.figs2||[]).filter(function(f){return f[0]>=a&&f[0]<=b})}
function figPage(id){var k=id.indexOf("/")>-1?id:"fig/"+id;var r=(D.figs2||[]).filter(function(f){return f[1]==k})[0];return r?r[0]:null}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function pad(n){return (n<10?"0":"")+n}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
var store={get:function(k,d){try{var v=localStorage.getItem("ex101:"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem("ex101:"+k,JSON.stringify(v))}catch(e){}}};
var ORD=["","الأولى","الثانية","الثالثة","الرابعة","الخامسة"];
function unit(n){for(var i=0;i<D.units.length;i++)if(D.units[i].n==n)return D.units[i]}
function lessonsOf(n){return D.lessons.filter(function(l){return l.u==n})}
function lesson(id){for(var i=0;i<D.lessons.length;i++)if(D.lessons[i].id==id)return D.lessons[i]}
function pg(p){return p?'<span class="pg">ص'+p+'</span>':''}
function pgs(a){return 'ص'+a[0]+(a[1]&&a[1]!=a[0]?'–'+a[1]:'')}
R.A=A;R.F=F;R.figsIn=figsIn;R.esc=esc;R.pad=pad;R.shuf=shuf;R.$=$;R.$$=$$;R.store=store;R.unit=unit;R.lesson=lesson;R.lessonsOf=lessonsOf;R.pg=pg;R.pgs=pgs;R.ORD=ORD;

/* ---------- بناء الكتل ---------- */
function imp(label,text,p,ic){return '<div class="imp rv">'+(R.icon?'<div class="ic img"><img src="'+R.icon+'" alt=""></div>':'<div class="ic">'+(ic||"!")+'</div>')+'<div><div class="lb">'+esc(label||"نص مهم")+' '+pg(p)+'</div><p class="tx">'+esc(text)+'</p></div></div>'}
function table(h,rows){return '<div class="tblw rv"><table><thead><tr>'+h.map(function(x){return '<th>'+esc(x)+'</th>'}).join("")+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div>'}
function steps(arr){return '<div class="steps">'+arr.map(function(s,i){var dig=/^\d+$/.test(s[0]);return '<div class="glass step rv d'+(i%3+1)+'"><div class="num">#'+(dig?s[0]:i+1)+'</div>'+(dig?'<p>'+esc(s[1])+'</p>':'<h4>'+esc(s[0])+'</h4><p>'+esc(s[1])+'</p>')+'</div>'}).join("")+'</div>'}
function fig(id,cap){return '<figure class="fg rv"><img loading="lazy" src="'+F(id)+'" alt="'+esc(cap||"")+'" data-zoom><figcaption>'+esc(cap||"")+'</figcaption></figure>'}
function figrow(list){return list.length?'<div class="figrow">'+list.map(function(f,i){return '<figure class="fg rv d'+(i%3+1)+'"><img loading="lazy" src="'+F(f[0])+'" alt="'+esc(f[1])+'" data-zoom><figcaption>'+esc(f[1])+'</figcaption></figure>'}).join("")+'</div>':''}
function figsCards(a,b,skip){skip=skip||{};return figrow(figsIn(a,b).filter(function(f){return !skip[f[1]]}).map(function(f){return [f[1],'من الكتاب · ص'+f[0]]}))}
R.figrow=figrow;R.figsCards=figsCards;
R.imp=imp;R.table=table;R.steps=steps;R.fig=fig;
function block(b){
 switch(b[0]){
 case "p":return '<p class="rv">'+esc(b[1])+'</p>';
 case "d":return '<div class="def rv"><div class="lab">مفهوم '+pg(b[3])+'</div><div class="t">'+esc(b[1])+'</div><p class="x">'+esc(b[2])+'</p></div>';
 case "n":return imp(b[1],b[2],b[3]);
 case "t":return table(b[1],b[2]);
 case "s":return steps(b[1]);
 case "jobs":return '<div class="jobs">'+b[1].map(function(j,i){return '<div class="glass job rv d'+(i%3+1)+'"><h4>'+esc(j[0])+'</h4><p>'+esc(j[1])+'</p></div>'}).join("")+'</div>';
 case "c":return '<div class="case rv"><div class="lb">حالة تعلمية '+pg(b[2])+'</div><p>'+esc(b[1])+'</p></div>';
 case "f":return fig(b[1],b[2]);
 case "u":return '<ul class="rv">'+b[1].map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>';
 }
 return "";
}
R.block=block;
function sectionize(bs){var out=[],cur={t:null,b:[]};bs.forEach(function(b){if(b[0]=="h"){if(cur.b.length||cur.t)out.push(cur);cur={t:b[1],b:[]}}else if(b[0]=="w"){if(cur.b.length||cur.t)out.push(cur);out.push({w:b});cur={t:null,b:[]}}else cur.b.push(b)});if(cur.b.length||cur.t)out.push(cur);return out}
function witness(w,theme){var figs=(w[4]||[]);var side=figs.length>1?'<div class="phones">'+figs.map(function(f){return '<img loading="lazy" src="'+F(f)+'" alt="" data-zoom>'}).join("")+'</div>':(figs.length?'<img loading="lazy" src="'+F(figs[0])+'" alt="" data-zoom style="border-radius:6px">':'');
 return '<section class="sec dark wipe" data-tick="شاهد"><div class="wrap"><div class="lab rv"><b>★</b> شاهد من دولة الكويت · ص'+w[3]+'</div><div class="wit"><div><p class="lead rv">'+esc(w[1])+'</p><div class="learn rv"><b>ماذا نتعلم من هذا الشاهد؟</b><p style="margin:.3em 0 0">'+esc(w[2])+'</p></div></div><div class="rv d2">'+side+'</div></div></div></section>'}

/* ---------- الأسئلة التلقائية من نص الدرس ---------- */
function lessonFAQ(L){var qs=[];
 L.b.forEach(function(b){if(b[0]=="d")qs.push(["ما المقصود بـ«"+b[1]+"»؟",'<p>'+esc(b[2])+'</p>',b[3]])});
 var secs=sectionize(L.b);
 secs.forEach(function(s){if(s.t&&/؟/.test(s.t)){var a=s.b.filter(function(b){return b[0]!="f"&&b[0]!="d"}).slice(0,2).map(block).join("");if(a)qs.push([s.t.replace(/^[^:]+:\s*/,""),a.replace(/ rv/g,""),null])}});
 return qs.slice(0,6)}
function faq(qs){return '<div class="faq">'+qs.map(function(q,i){return '<div class="qa rv d'+(i%2+1)+'"><button aria-expanded="false"><span>'+esc(q[0])+'</span><span class="plus">+</span></button><div class="ans"><div>'+q[1]+(q[2]?'<p class="pg">المصدر: ص'+q[2]+'</p>':'')+'</div></div></div>'}).join("")+'</div>'}
R.faq=faq;
function defsOfUnit(u){var a=[];D.lessons.forEach(function(l){if(u&&l.u!=u)return;l.b.forEach(function(b){if(b[0]=="d")a.push({t:b[1],x:b[2],p:b[3],l:l.id})})});return a}
R.defsOfUnit=defsOfUnit;
function tfItem(t,k){return {k:"صواب أم خطأ",html:'<div class="qt">'+esc(t[0])+'</div>',opts:["صواب","خطأ"],a:t[1]?0:1,why:(t[1]?"صحيحة":"التصويب: "+t[2])+" — ص"+t[3]}}
function defMCQ(d,pool){var others=shuf(pool.filter(function(x){return x.t!=d.t})).slice(0,3).map(function(x){return x.t});var opts=shuf(others.concat([d.t]));return {k:"اختر المصطلح المناسب",html:'<div class="qt">«'+esc(d.x)+'»</div>',opts:opts,a:opts.indexOf(d.t),why:"«"+d.t+"» — ص"+d.p}}
function fillItem(d,pool){var bank=shuf([d.t].concat(shuf(pool.filter(function(x){return x.t!=d.t})).slice(0,2).map(function(x){return x.t})));return {k:"اسحب المصطلح إلى الفراغ",fill:true,bank:bank,ans:d.t,html:'<div class="qt"><span class="blank" data-drop>&nbsp;</span> : '+esc(d.x)+'</div>',why:"ص"+d.p}}
R.tfItem=tfItem;R.defMCQ=defMCQ;R.fillItem=fillItem;
function quizHTML(items,id){return '<div class="qz" data-quiz="'+id+'">'+items.map(function(q,i){var body;
 if(q.fill)body='<div class="pool">'+q.bank.map(function(b){return '<span class="chip" draggable="true" data-v="'+esc(b)+'">'+esc(b)+'</span>'}).join("")+'</div>';
 else body='<div class="opts">'+q.opts.map(function(o,j){return '<button class="opt" data-j="'+j+'">'+esc(o)+'</button>'}).join("")+'</div>';
 return '<div class="glass qitem rv" data-i="'+i+'" data-a="'+(q.fill?esc(q.ans):q.a)+'"><div class="qk">'+pad(i+1)+' · '+esc(q.k)+'</div>'+q.html+body+'<div class="fb"></div><div class="why" hidden>'+esc(q.why||"")+'</div></div>'}).join("")+'<div class="row"><span class="score" data-score>0 / '+items.length+'</span><button class="btn ghost sm" data-retry>أعد الاختبار</button></div></div>'}
R.quizHTML=quizHTML;
function bindQuiz(root,onRetry){var box=root;var n=$$(".qitem",box).length,score=0,done=0;
 function upd(){var s=$("[data-score]",box);if(s)s.textContent=score+" / "+n+(done==n?(score==n?" — أحسنت!":" — راجع ما أخطأت فيه"):"")}
 $$(".qitem",box).forEach(function(it){var fb=$(".fb",it),why=$(".why",it).textContent,answered=false;
  function res(ok){if(answered)return;answered=true;done++;if(ok)score++;fb.className="fb show "+(ok?"ok":"no");fb.textContent=(ok?"✓ إجابة صحيحة. ":"✗ ليست الإجابة الصحيحة. ")+why;upd()}
  $$(".opt",it).forEach(function(b){b.onclick=function(){if(answered)return;var ok=b.dataset.j==it.dataset.a;b.classList.add(ok?"ok":"no");if(!ok){var c=$('.opt[data-j="'+it.dataset.a+'"]',it);if(c)c.classList.add("ok")}$$(".opt",it).forEach(function(x){x.disabled=true});res(ok)}});
  var drop=$("[data-drop]",it);if(drop){var sel=null;
   function put(v,chip){if(answered)return;drop.textContent=v;var ok=v==it.dataset.a;drop.style.borderBottomColor=ok?"#2ea043":"#d14b4b";if(chip)chip.classList.add(ok?"ok":"no");res(ok)}
   $$(".chip",it).forEach(function(c){c.onclick=function(){$$(".chip",it).forEach(function(x){x.classList.remove("sel")});c.classList.add("sel");sel=c;put(c.dataset.v,c)};c.ondragstart=function(e){e.dataTransfer.setData("text/plain",c.dataset.v);sel=c}});
   drop.ondragover=function(e){e.preventDefault()};drop.ondrop=function(e){e.preventDefault();put(e.dataTransfer.getData("text/plain"),sel)}}
 });
 var rb=$("[data-retry]",box);if(rb)rb.onclick=onRetry;upd()}
R.bindQuiz=bindQuiz;

/* ---------- الصفحات ---------- */
function foot(){return ""}
function heroSec(o){return '<section class="sec dark hero" data-tick="'+esc(o.tick||"البداية")+'">'+(o.bg?'<div class="bgimg'+(o.contain?' contain':'')+'" data-par="0.25" style="background-image:url(\''+o.bg+'\')"></div>':'')+'<div class="wrap"><div class="lab rv">'+o.label+'</div><h1 class="h-hero rv d1">'+o.title+'</h1>'+(o.sub?'<p class="h-sub rv d2">'+o.sub+'</p>':'')+'<div class="meta rv d3">'+(o.meta||"")+'</div><div class="scrollhint rv d3">مرّر للأسفل</div></div></section>'}
R.heroSec=heroSec;

function home(){var I=D.intro,h="";
 h+=heroSec({label:'<b>EX 101</b> · السنة التأسيسية لنظام المسارات · 2026–2027',title:'الاستكشاف ١<br><em>الإنساني والاجتماعي</em>',sub:esc(I.p[0]),bg:F("P1_0"),contain:true,meta:'<a class="pill gold" href="#/u/1">ابدأ الرحلة</a><a class="pill" href="#/book/13">📖 صفحات الكتاب</a><a class="pill" href="#/terms">قاموس المصطلحات</a>'});
 h+='<section class="sec light wipe" data-tick="المقدمة"><div class="wrap narrow"><div class="lab rv">01 / <b>المقدمة</b> · ص13</div><p class="lead rv">'+esc(I.p[1])+'</p><p class="rv">'+esc(I.p[2])+'</p>'+imp("القاعدة التي بُني عليها هذا الكتاب",I.rule,14,"★")+'</div></section>';
 h+='<section class="sec dark wipe" data-tick="الأرقام"><div class="wrap"><div class="lab rv">02 / <b>رحلتك في أرقام</b></div><h2 class="h-big rv">كيف تسير رحلتك<br>في <em>هذا المقرر؟</em></h2><div class="stats rv"><div class="stat"><b data-count="5">5</b><span>وحدات تعلمية</span></div><div class="stat"><b data-count="'+D.lessons.length+'">'+D.lessons.length+'</b><span>درسًا</span></div><div class="stat"><b data-count="4">4</b><span>مجالات استكشافية</span></div><div class="stat"><b data-count="23">23</b><span>مصطلحًا في القاموس</span></div></div>'+
 '<div class="story"><div>'+I.fields.map(function(f,i){return '<div class="glass rv d'+(i%3+1)+'" style="margin-bottom:14px"><div class="num serif" style="color:var(--gold);font-size:30px">#'+(i+1)+'</div><h3 class="serif" style="margin:0;font-size:26px">'+esc(f[0])+'</h3><p style="margin:0">'+esc(f[1])+'</p></div>'}).join("")+'</div><div class="stick"><figure>'+'<img src="'+F("P15_67")+'" alt="المجالات الأربعة" data-zoom data-par="0.08"></figure></div></div></div></section>';
 h+='<section class="sec paper wipe" data-tick="الوحدات"><div class="wrap"><div class="lab rv">03 / <b>الوحدات التعلمية</b></div><h2 class="h-big rv">خمس محطات <em>لتكتشف نفسك</em></h2>'+D.units.map(function(u){return '<a class="urow rv" href="#/u/'+u.n+'"><span class="no">'+pad(u.n)+'</span><span><span class="lab">'+esc(u.name)+' · '+pgs(u.pages)+'</span><h3>'+esc(u.track)+': '+esc(u.q)+'</h3></span><img loading="lazy" src="'+F(u.fig)+'" alt=""></a>'}).join("")+'</div></section>';
 h+='<section class="sec light wipe" data-tick="الرحلة"><div class="wrap"><div class="lab rv">04 / <b>تفاصيل رحلتي خلال الفصل</b> · ص17</div>'+table(["الوحدة التعلمية","ما الذي أستكشفه فيها؟","ماذا أنجز؟"],I.journey)+'<h3 class="h-sec rv">ماذا ننتظر منك خلال هذه التجربة؟</h3>'+steps(I.expect)+'<h3 class="h-sec rv">ثمرة هذه الرحلة</h3><p class="rv">'+esc(I.fruit)+'</p>'+steps(I.fruitQ.map(function(q,i){return [String(i+1),q]}))+'</div></section>';
 h+='<section class="sec dark wipe" data-tick="المساحات"><div class="wrap"><div class="lab rv">05 / <b>مساحات التعلم</b></div><h2 class="h-big rv">جرّب، <em>حاكِ</em>، والعب</h2><div class="hub">'+[["#/lab","مختبر","المختبر","6 محطات تفاعلية من حسابات الكتاب وجداوله","P113_397"],["#/sim","محاكاة","المحاكاة","جلسة المحاكاة الصفية وسماع الطرفين والعرض","P45_171"],["#/exp","تجارب","التجارب والأدوات","الاستبانة وجدول التفريغ وبطاقات الكتاب","P81_293"],["#/games","ألعاب","الألعاب","تصنيف ومطابقة وذاكرة وترتيب وتحدٍّ","P103_362"],["#/assess","تقويم","تقويم الوحدات","أسئلة تقويم الكتاب مع التصحيح","P39_156"],["#/quiz","اختبار","اختبار سريع","أسئلة من نصوص الدروس","P75_273"],["#/terms","قاموس","المصطلحات","23 مصطلحًا من قاموس الكتاب","P36_144"],["#/portfolio","ملف","ملف الإنجاز","أنا ومساري واللقاء المهني","P127_437"]].map(function(c,i){return '<a class="glass hcard rv d'+(i%3+1)+'" href="'+c[0]+'"><span class="bgi" style="background-image:url(\''+F(c[4])+'\')"></span><span class="k">'+c[1]+'</span><h3>'+c[2]+'</h3><p>'+c[3]+'</p></a>'}).join("")+'</div></div></section>';
 h+='<section class="sec paper wipe" data-tick="الرسومات"><div class="wrap"><div class="lab rv">07 / <b>من رسومات الكتاب</b></div><h2 class="h-big rv">رحلة <em>بالصور</em></h2><div class="marq"><div class="mtrack">'+(function(){var a=D.figs2.filter(function(f){return f[0]>18}).map(function(f){var l=D.lessons.filter(function(x){return f[0]>=x.pages[0]&&f[0]<=x.pages[1]})[0];return '<a href="'+(l?'#/l/'+l.id:'#/book/'+f[0])+'"><img loading="lazy" src="'+F(f[1])+'" alt=""><span>ص'+f[0]+'</span></a>'}).join("");return a+a})()+'</div></div></div></section>';
 h+='<section class="sec paper wipe" data-tick="الضوابط"><div class="wrap narrow"><div class="lab rv">06 / <b>ضوابط العمل الآمن والمسؤول</b> · ص18</div><p class="rv">تسري هذه الضوابط على جميع أنشطة المقرر ومشاريعه، ويلتزم بها المتعلم طوال فترة دراسته لضمان بيئة تعلمية آمنة:</p>'+faq(I.safety.map(function(s){return [s[0],'<ul>'+s[1].map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>',18]}))+'</div></section>';
 return h}

function unitPage(n){var u=unit(n);if(!u)return home();var ls=lessonsOf(n),h="";
 h+=heroSec({label:pad(n)+' / <b>'+esc(u.name)+'</b> · '+pgs(u.pages),title:esc(u.track)+'<br><em>'+esc(u.q)+'</em>',sub:esc(u.intro),bg:F(u.fig),meta:'<span class="tag g">'+ls.length+' دروس</span>'+(D.assess[n]?'<a class="pill" href="#/assess/'+n+'">تقويم الوحدة</a>':'')});
 h+='<section class="sec light wipe" data-tick="نواتج التعلم"><div class="wrap"><div class="lab rv">نواتج التعلم المستهدفة · ص'+(u.pages[0]+1)+'</div><h2 class="h-big rv">'+esc(u.big)+'</h2>'+steps(u.outcomes.map(function(o,i){return [String(i+1),o]}))+imp("المهمة الأدائية",u.perf,u.pages[0]+1,"✦")+'</div></section>';
 h+='<section class="sec dark wipe" data-tick="الدروس"><div class="wrap"><div class="lab rv">دروس الوحدة</div>'+ls.map(function(l){return '<a class="lrow rv" href="#/l/'+l.id+'"><img class="lth" loading="lazy" src="'+F(l.fig)+'" alt=""><span class="n">'+pad(l.n)+'</span><h4>'+esc(l.title)+'</h4><span class="tag">'+pgs(l.pages)+'</span></a>'}).join("")+'</div></section>';
 if(u.task){var t=u.task;h+='<section class="sec paper wipe" data-tick="المهمة"><div class="wrap"><div class="lab rv">مهمة '+esc(u.name)+' · '+pgs(t.pages)+'</div><h2 class="h-sec rv">المنتج والشروط والمعايير</h2>'+imp("تنبيه","تُقرأ هذه الصفحة قبل البدء بالمهمة لا بعد الانتهاء منها.",t.pages[0])+'<h3 class="rv">المنتج المطلوب</h3>'+steps(t.product.map(function(p,i){return [String(i+1),p]}))+'<h3 class="rv">شروط المهمة</h3><ul class="rv">'+t.cond.map(function(c){return '<li>'+esc(c)+'</li>'}).join("")+'</ul><h3 class="rv">معايير تقييم جودة المهمة</h3>'+table(["المعيار ومحور التقييم","مؤشرات الأداء المتميز"],t.crit)+figsCards(t.pages[0],t.pages[1])+(t.tools||[]).map(function(tl,i){return R.formTable("u"+n+"t"+i,tl[0],tl[1],tl[2],t.pages[1])}).join("")+'</div></section>'}
 if(u.crit){var c=u.crit;h+='<section class="sec paper wipe" data-tick="المعايير"><div class="wrap">'+figsCards(c.pages[0],c.pages[1])+'<div class="lab rv">معايير التقويم الختامي ومتابعة المراحل · '+pgs(c.pages)+'</div><h2 class="h-sec rv">معايير المشروع التكاملي</h2>'+table(["المعيار","ما الذي يعنيه الأداء الجيد؟"],c.project)+imp("تنبيه",c.warn,144)+'<h2 class="h-sec rv">معايير العرض والمناقشة والتأمل الختامي</h2>'+table(["المعيار","ما الذي يعنيه الأداء الجيد؟"],c.show)+'<h2 class="h-sec rv">متابعة مراحل المشروع</h2>'+table(["المرحلة","الناتج المطلوب"],c.stages)+'<div class="row rv"><a class="btn" href="#/exp/stages">املأ جدول متابعة المراحل</a><a class="btn ghost" href="#/portfolio">أنا ومساري وملف الإنجاز</a></div></div></section>'}
 if(u.evid){var e=u.evid;h+='<section class="sec light wipe" data-tick="شواهدي"><div class="wrap narrow"><div class="lab rv">شواهدي من هذه الوحدة · ص'+e.page+'</div><p class="rv">تُملأ هذه الصفحة بعد انتهاء المهمة، وتُرفق معها الأعمال.</p>'+figsCards(e.page,e.page)+R.formTable("u"+n+"ev","شواهد تعلمي من هذه الوحدة",e.items,["ما كتبته"],e.page)+'<h3 class="rv">الأدلة التي أضيفها إلى ملف الإنجاز</h3>'+R.checklist("u"+n+"files",e.files)+'</div></section>'}
 h+='<section class="sec dark wipe" data-tick="رسومات الوحدة"><div class="wrap"><div class="lab rv">رسومات الوحدة من الكتاب</div>'+figsCards(u.pages[0],u.pages[1])+'</div></section>';
 var prev=unit(n-1),next=unit(n+1);
 h+='<section class="sec dark"><div class="wrap nextnav">'+(prev?'<a class="glass" href="#/u/'+prev.n+'"><span class="lab">→ الوحدة السابقة</span><h4>'+esc(prev.track)+'</h4></a>':'<span></span>')+(next?'<a class="glass" href="#/u/'+next.n+'" style="text-align:left"><span class="lab">الوحدة التالية ←</span><h4>'+esc(next.track)+'</h4></a>':'<a class="glass" href="#/portfolio" style="text-align:left"><span class="lab">←</span><h4>ملف الإنجاز</h4></a>')+'</div></section>';
 return h}

function lessonPage(id){var L=lesson(id);if(!L)return home();R.icon=F(L.fig);var u=unit(L.u),h="",secs=sectionize(L.b),defs=L.b.filter(function(b){return b[0]=="d"});
 h+=heroSec({tick:"الدرس",label:pad(L.n)+' / <b>الدرس</b> · '+esc(u.name)+' · '+esc(u.track),title:esc(L.title),sub:esc(L.intro.length>230?L.intro.slice(0,L.intro.indexOf(" ",200))+"…":L.intro),bg:F(L.fig),contain:true,meta:'<span class="tag g">'+pgs(L.pages)+'</span><a class="pill" href="#/u/'+L.u+'">'+esc(u.track)+'</a><a class="pill" href="#/book/'+L.pages[0]+'">📖 صفحات الدرس</a>'});
 h+='<section class="sec light wipe" data-tick="سنتعلم"><div class="wrap"><div class="lab rv">سنتعلم في هذا الدرس</div>'+steps(L.learn.map(function(x,i){return [String(i+1),x]}))+'<div class="stats rv"><div class="stat"><b>'+L.learn.length+'</b><span>أهداف</span></div><div class="stat"><b>'+defs.length+'</b><span>مفاهيم</span></div><div class="stat"><b>'+L.prac.length+'</b><span>ممارسات</span></div><div class="stat"><b>'+(L.pages[1]-L.pages[0]+1)+'</b><span>صفحات الكتاب</span></div></div>'+(L.intro.length>230?'<p class="lead rv">'+esc(L.intro)+'</p>':'')+'</div></section>';
 var themes=["dark","paper","light"],ti=0;
 function bp(b){if(b[0]=="d"||b[0]=="n"||b[0]=="w")return b[3];if(b[0]=="c")return b[2];if(b[0]=="f")return figPage(b[1]);return null}
 var used={};used["fig/"+L.fig]=1;L.b.forEach(function(b){if(b[0]=="f")used[b[1].indexOf("/")>-1?b[1]:"fig/"+b[1]]=1});
 var pool=figsIn(L.pages[0],L.pages[1]).filter(function(f){return !used[f[1]]}).concat((D.tblimg||[]).filter(function(t){return t[0]>=L.pages[0]&&t[0]<=L.pages[1]}).map(function(t){return [t[0],t[1],0,1]}));
 var cur=L.pages[0];secs.forEach(function(s){var bl=s.w?[s.w]:s.b,pp=null;bl.forEach(function(b){var p=bp(b);if(p&&!pp)pp=p});s.pg=pp||cur;bl.forEach(function(b){var p=bp(b);if(p)cur=p});s.ex=[]});
 var tsecs=secs.filter(function(s){return !s.w});
 pool.forEach(function(f){var best=null,bd=1e9;tsecs.forEach(function(s){var d=Math.abs(s.pg-f[0])*10+s.ex.length;if(d<bd){bd=d;best=s}});if(best)best.ex.push([f[1],(/^fig2\/p(31|35)_0$/.test(f[1])?"الجدول كما ورد في الكتاب":"من الكتاب")+" · ص"+f[0]])});
 var lfigs=[L.fig].concat(figsIn(L.pages[0],L.pages[1]).map(function(f){return f[1]})),li=0;
 secs.forEach(function(s){if(s.w){h+=witness(s.w);return}
  var th=themes[ti++%3];var own=s.b.filter(function(b){return b[0]=="f"}).map(function(b){return [b[1],b[2]]});var rest=s.b.filter(function(b){return b[0]!="f"});
  var all=own.concat(s.ex);var head=s.t?'<h2 class="h-sec rv">'+esc(s.t)+'</h2>':'';var tick=esc((s.t||"المفهوم").replace(/^[^:]+:\s*/,"").slice(0,22));
  var bgf=lfigs[li++%lfigs.length];var bg='<div class="bgsticky"><div data-par="0.12" style="background-image:url(\''+F(bgf)+'\')"></div></div>';
  if(all.length&&rest.length){h+='<section class="sec '+th+' wipe" data-tick="'+tick+'">'+bg+'<div class="wrap"><div class="story"><div>'+head+rest.map(block).join("")+'</div><div class="stick"><figure><img src="'+F(all[0][0])+'" alt="'+esc(all[0][1])+'" data-zoom data-par="0.06"><figcaption class="pg" style="text-align:center;margin-top:8px">'+esc(all[0][1])+'</figcaption></figure></div></div>'+figrow(all.slice(1))+'</div></section>'}
  else if(all.length){h+='<section class="sec '+th+' wipe" data-tick="'+tick+'">'+bg+'<div class="wrap">'+head+figrow(all)+'</div></section>'}
  else h+='<section class="sec '+th+' wipe" data-tick="'+tick+'">'+bg+'<div class="wrap"><div class="story"><div>'+head+rest.map(block).join("")+'</div><div class="stick"><figure class="bookpg"><a href="#/book/'+s.pg+'"><img loading="lazy" src="'+A("assets/book/p"+s.pg+".webp")+'" alt="صفحة الكتاب '+s.pg+'"></a><figcaption class="pg" style="text-align:center;margin-top:8px">📖 صفحة الكتاب · ص'+s.pg+'</figcaption></figure></div></div></div></section>'});
 h+='<section class="sec paper wipe" data-tick="الممارسات"><div class="bgsticky"><div style="background-image:url(\''+F(lfigs[2%lfigs.length])+'\')"></div></div><div class="wrap"><div class="lab rv">الممارسات · ص'+L.prp+'</div><h2 class="h-sec rv">جرّب بنفسك</h2><div class="grid3">'+L.prac.map(function(p,i){return '<div class="glass rv d'+(i+1)+' form"><div class="num serif" style="color:var(--gold);font-size:40px;line-height:1">#'+(i+1)+'</div>'+(p[1]?'<span class="tag ai" style="color:#2a7fb8;border-color:#2a7fb8">مساعد الذكاء الاصطناعي</span>':'')+'<p>'+esc(p[0])+'</p><textarea data-save="'+L.id+'p'+i+'" rows="4" placeholder="اكتب إجابتك هنا (تُحفظ على هذا الجهاز فقط)"></textarea></div>'}).join("")+'</div></div></section>';
 var fq=lessonFAQ(L);
 if(fq.length)h+='<section class="sec dark wipe" data-tick="أسئلة الدرس"><div class="bgsticky"><div data-par="0.12" style="background-image:url(\''+F(lfigs[1%lfigs.length])+'\')"></div></div><div class="wrap"><div class="lab rv">أسئلة الدرس</div><h2 class="h-big rv">اسأل <em>الكتاب</em></h2>'+faq(fq)+'</div></section>';
 h+='<section class="sec light wipe" data-tick="تحقق من فهمك"><div class="bgsticky"><div data-par="0.12" style="background-image:url(\''+F(L.fig)+'\')"></div></div><div class="wrap narrow"><div class="lab rv">تقويم نهاية الدرس</div><h2 class="h-sec rv">تحقّق من فهمك</h2><div id="lq"></div></div></section>';
 var all=D.lessons,ix=all.indexOf(L),pv=all[ix-1],nx=all[ix+1];
 h+='<section class="sec dark"><div class="wrap nextnav">'+(pv?'<a class="glass" href="#/l/'+pv.id+'"><span class="lab">→ الدرس السابق</span><h4>'+esc(pv.title)+'</h4></a>':'<span></span>')+(nx?'<a class="glass" href="#/l/'+nx.id+'" style="text-align:left"><span class="lab">الدرس التالي ←</span><h4>'+esc(nx.title)+'</h4></a>':'<a class="glass" href="#/portfolio" style="text-align:left"><span class="lab">←</span><h4>ملف الإنجاز</h4></a>')+'</div></section>';
 setTimeout(function(){lessonQuiz(L)},0);
 return h}
function lessonQuiz(L){var box=$("#lq");if(!box)return;var pool=defsOfUnit(0),items=[];
 L.tf.forEach(function(t){items.push(tfItem(t))});
 L.b.forEach(function(b,i){if(b[0]=="d"){var d={t:b[1],x:b[2],p:b[3]};items.push(i%2?fillItem(d,pool):defMCQ(d,pool))}});
 box.innerHTML=quizHTML(items,L.id);bindQuiz(box,function(){lessonQuiz(L);R.after()});R.after(box)}

function terms(){var h=heroSec({label:'<b>قاموس المصطلحات</b> · ص151–157',title:'لغة <em>المسارات</em>',sub:'مقرر: الاستكشاف 1 الإنساني والاجتماعي (EX 101) — 23 مصطلحًا بتعريفاتها الاصطلاحية ودلالاتها التطبيقية كما وردت في الكتاب.',bg:F("P36_144"),contain:true});
 h+='<section class="sec light"><div class="wrap"><input class="inp search rv" id="tsearch" placeholder="ابحث عن مصطلح…" aria-label="بحث"><div id="tlist">';
 var k=0;D.terms.forEach(function(s,si){h+='<h2 class="h-sec rv" style="margin-top:40px">'+["أولًا","ثانيًا","ثالثًا","رابعًا","خامسًا"][si]+': '+esc(s[0])+'</h2><div class="terms">'+s[1].map(function(t){k++;return '<div class="glass term rv" data-q="'+esc(t[0]+" "+t[2])+'"><div class="lab">'+pad(k)+' · ص'+t[4]+'</div><h4>'+esc(t[0])+'</h4><div class="en">'+esc(t[1])+'</div><p>'+esc(t[2])+'</p><div class="app"><b>الدلالة التطبيقية:</b> '+esc(t[3])+'</div></div>'}).join("")+'</div>'});
 h+='</div></div></section>';
 setTimeout(function(){var s=$("#tsearch");if(s)s.oninput=function(){var q=s.value.trim();$$(".term").forEach(function(t){t.style.display=!q||t.dataset.q.indexOf(q)>-1?"":"none"})}},0);
 return h}

function book(p){p=Math.max(3,Math.min(161,parseInt(p,10)||13));var h='<section class="sec dark" style="padding-top:110px;min-height:100vh" data-tick="الكتاب"><div class="wrap"><div class="row rv" style="justify-content:space-between"><div><div class="lab">صفحات الكتاب</div><h1 class="h-sec" style="margin:0">الاستكشاف 1 — ص'+p+'</h1></div><div class="row"><a class="btn ghost sm" href="#/book/'+(p-1)+'">→ السابقة</a><input class="inp" id="bp" type="number" min="3" max="161" value="'+p+'" style="width:90px" aria-label="رقم الصفحة"><a class="btn ghost sm" href="#/book/'+(p+1)+'">التالية ←</a><button class="btn sm" id="bz">تكبير</button></div></div><div class="chips">'+[["المحتوى",13],["المقدمة",15]].concat(D.units.map(function(u){return [u.track,u.pages[0]]})).concat([["قاموس المصطلحات",151],["المراجع",158]]).map(function(c){return '<a class="chipbtn'+(c[1]==p?' on':'')+'" href="#/book/'+c[1]+'">'+esc(c[0])+'</a>'}).join("")+'</div><div class="viewer"><img id="bimg" src="'+A("assets/book/p"+p+".webp")+'" alt="صفحة '+p+' من الكتاب"></div></div></section>';
 setTimeout(function(){var i=$("#bp");if(i)i.onchange=function(){location.hash="#/book/"+i.value};var z=$("#bz"),im=$("#bimg"),sc=1;if(z)z.onclick=function(){sc=sc>=2?1:sc+.5;im.style.transform="scale("+sc+")";im.style.maxHeight=sc>1?"none":""};document.onkeydown=function(e){if(!/^#\/book/.test(location.hash))return;if(e.key=="ArrowLeft")location.hash="#/book/"+(p+1);if(e.key=="ArrowRight")location.hash="#/book/"+(p-1)}},0);
 return h}

function quiz(){var h=heroSec({label:'<b>اختبار سريع</b>',title:'عشرة أسئلة<br><em>من نصوص الدروس</em>',sub:'اختر الوحدة ثم ابدأ. الأسئلة تتبدل في كل مرة، وكل إجابة مصحوبة برقم صفحتها في الكتاب.',bg:F("P75_273"),contain:true});
 h+='<section class="sec light"><div class="wrap narrow"><div class="chips" id="qu">'+['<button class="chipbtn on" data-u="0">كل الوحدات</button>'].concat(D.units.map(function(u){return '<button class="chipbtn" data-u="'+u.n+'">'+esc(u.track)+'</button>'})).join("")+'</div><div id="qbox"></div></div></section>';
 setTimeout(function(){var cur=0;function run(){var ls=D.lessons.filter(function(l){return !cur||l.u==cur});var pool=defsOfUnit(0),its=[];ls.forEach(function(l){l.tf.forEach(function(t){its.push(tfItem(t))});l.b.forEach(function(b,i){if(b[0]=="d"){var d={t:b[1],x:b[2],p:b[3]};its.push(Math.random()<.5?defMCQ(d,pool):fillItem(d,pool))}})});its=shuf(its).slice(0,10);var b=$("#qbox");b.innerHTML=quizHTML(its,"q");bindQuiz(b,run);R.after(b)}
  $$("#qu .chipbtn").forEach(function(c){c.onclick=function(){$$("#qu .chipbtn").forEach(function(x){x.classList.remove("on")});c.classList.add("on");cur=+c.dataset.u;run()}});run()},0);
 return h}

/* ---------- التقويم ---------- */
function assessHub(){var h=heroSec({label:'<b>التقويم</b>',title:'تقويم <em>الوحدات</em>',sub:'أسئلة تقويم الكتاب نفسها: الموضوعية تُصحَّح على الشاشة، والمقالية معها مفتاح من نصوص الكتاب وأرقام صفحاته.',bg:F("P39_156"),contain:true});
 h+='<section class="sec light"><div class="wrap">'+[1,2,3,4].map(function(n){var u=unit(n),a=D.assess[n];return '<a class="urow rv" href="#/assess/'+n+'" style="border-color:var(--hairD)"><span class="no">'+pad(n)+'</span><span><span class="lab">تقويم '+esc(u.name)+' · '+pgs(a.pages)+'</span><h3>'+esc(u.track)+'</h3></span><span class="tag">'+a.items.length+' أسئلة</span></a>'}).join("")+'<p class="note rv">الوحدة الخامسة «مشروعي ومساري» تُقوَّم بمعايير المشروع التكاملي والعرض (ص144–145) — <a href="#/u/5">افتحها من صفحة الوحدة</a>.</p><div class="row rv"><a class="btn" href="#/quiz">اختبار سريع</a></div></div></section>';return h}
function assessPage(n){var a=D.assess[n],u=unit(n);if(!a)return assessHub();var h=heroSec({label:'<b>تقويم '+esc(u.name)+'</b> · '+pgs(a.pages),title:esc(u.track)+'<br><em>'+esc(u.q)+'</em>',bg:F(u.fig)});
 h+='<section class="sec light"><div class="wrap narrow">'+figsCards(a.pages[0],a.pages[1]);
 a.items.forEach(function(it,i){var id="as"+n+"_"+i;h+='<div class="glass rv" style="margin-bottom:22px" id="'+id+'"><div class="lab">'+esc(it.h)+' · ص'+it.p+' · '+({mcq:"اختيار من متعدد",match:"صل",class:"تصنيف",tfc:"صواب وخطأ مع التصويب",essay:"سؤال مقالي",case:"حالة للتحليل",calc:"سؤال حسابي"})[it.type]+'</div><p style="font-weight:700;font-size:18px">'+esc(it.stem)+'</p><div data-w="'+i+'"></div></div>'});
 h+='</div></section>';
 setTimeout(function(){a.items.forEach(function(it,i){var w=$('[data-w="'+i+'"]');if(!w)return;var id="as"+n+"_"+i;
  if(it.type=="mcq"){w.innerHTML=quizHTML([{k:"اختر الإجابة الصحيحة",html:"",opts:it.opts,a:it.a,why:it.why}],id).replace('class="glass qitem rv"','class="qitem"');bindQuiz(w,function(){location.reload()});var s=$("[data-score]",w);if(s)s.parentNode.style.display="none"}
  else if(it.type=="match")R.matchGame(w,it.left.map(function(l,k){return [l,it.right[it.a[k]]]}),{why:it.why,fixedRight:it.right});
  else if(it.type=="class")R.sortGame(w,{bins:it.bins,items:it.items,why:it.why});
  else if(it.type=="tfc"){w.innerHTML=it.items.map(function(t,k){return '<div class="qitem" data-a="'+(t[1]?0:1)+'"><div class="qt">'+(k+1)+'. '+esc(t[0])+'</div><div class="opts" style="grid-template-columns:1fr 1fr"><button class="opt" data-j="0">✓ صحيحة</button><button class="opt" data-j="1">✗ غير صحيحة</button></div><div class="fb"></div><div class="why" hidden>'+esc((t[1]?"":"التصويب: ")+t[2])+'</div></div>'}).join("");bindQuiz(w)}
  else{var key=it.guide?'<ul>'+it.guide.map(function(g){return '<li>'+esc(g)+'</li>'}).join("")+'</ul>':"";
   if(it.type=="calc"){var m=it.P-it.V,be=it.F/m,hn=it.N/2,rev=hn*it.P,tc=it.F+hn*it.V,pr=rev-tc;key='<p>بطريقة الكتاب (ص116–117):</p><ul><li>المتبقي من كل وحدة: '+it.P.toFixed(3)+' − '+it.V.toFixed(3)+' = '+m.toFixed(3)+' دينار</li><li>نقطة التعادل: '+it.F+' ÷ '+m.toFixed(3)+' = '+(Math.round(be*10)/10)+' ⟵ '+Math.ceil(be-1e-9)+' وحدة</li><li>اختبار التقدير المتحفظ ('+hn+' وحدة): الإيراد = '+hn+' × '+it.P.toFixed(3)+' = '+rev+' دينارًا، والتكلفة الكلية = '+it.F+' + ('+hn+' × '+it.V.toFixed(3)+') = '+(Math.round(tc*1000)/1000)+' دينارًا، والنتيجة = '+(Math.round(pr*1000)/1000)+' دينار ('+(pr<0?"خسارة":"ربح")+')</li><li>«وإن ظهر الربح سالبًا في هذا الاختبار، فالفكرة تحتاج إلى مراجعة قبل التنفيذ لا بعده» — ص116</li></ul><p><a href="#/lab/finance">افتح مختبر الحساب المالي</a></p>'}
   w.innerHTML='<ol class="form">'+it.parts.map(function(p,k){return '<li><p>'+esc(p)+'</p><textarea data-save="'+id+'_'+k+'" rows="3" placeholder="اكتب إجابتك"></textarea></li>'}).join("")+'</ol>'+faq([["مفتاح التصحيح من الكتاب",key,null]]).replace(/ rv d\d/g,"").replace('class="faq"','class="faq" style="grid-template-columns:1fr"');R.after(w)}
 })},0);
 return h}

/* ---------- نماذج قابلة للتعبئة ---------- */
R.formTable=function(id,title,rows,cols,page){return '<div class="rv form" style="margin:26px 0"><div class="row" style="justify-content:space-between"><h3 style="margin:0" class="serif">'+esc(title)+(page?' <span class="pg">ص'+page+'</span>':'')+'</h3><span class="row noprint"><span class="saved" data-saved>✓ حُفظ</span><button class="btn ghost sm" onclick="window.print()">طباعة</button></span></div><div class="tblw"><table><thead><tr><th>البند</th>'+cols.map(function(c){return '<th>'+esc(c)+'</th>'}).join("")+'</tr></thead><tbody>'+rows.map(function(r,i){return '<tr><td>'+esc(r)+'</td>'+cols.map(function(c,j){return '<td><textarea data-save="'+id+'_'+i+'_'+j+'" rows="2" aria-label="'+esc(r+" — "+c)+'"></textarea></td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div></div>'};
R.checklist=function(id,items){return '<div class="glass rv form">'+items.map(function(x,i){return '<label style="display:flex;gap:10px;align-items:center;padding:6px 0"><input type="checkbox" data-save="'+id+'_'+i+'"> <span>'+esc(x)+'</span></label>'}).join("")+'</div>'};

/* ---------- التوجيه ---------- */
var routes={"":home,home:home,u:unitPage,l:lessonPage,terms:terms,book:book,quiz:quiz,assess:function(a){return a?assessPage(a):assessHub()}};
R.routes=routes;
function render(){var hs=(location.hash||"").replace(/^#\/?/,"").split("/"),k=hs[0]||"",arg=hs[1];var f=routes[k]||home;var v=$("#view");R.icon=null;v.setAttribute("data-r",k||"home");
 var html;try{html=f(arg)}catch(e){console.error(e);html=home()}
 v.innerHTML=html;window.scrollTo(0,0);closeMenu();R.after();
 var t=$("h1",v);document.title=(t?t.textContent.replace(/\s+/g," ").trim()+" | ":"")+"الاستكشاف 1 الإنساني والاجتماعي | ثانوية سلوى";
 $$(".menu a").forEach(function(a){a.classList.toggle("cur",a.getAttribute("href")=="#/"+k)})}
R.render=render;

/* ---------- ما بعد العرض: الحركة والحفظ ---------- */
var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -6% 0px"}):null;
R.after=function(root){root=root||$("#view");
 $$(".rv,.wipe",root).forEach(function(el){if(io&&!RM)io.observe(el);else el.classList.add("in")});
 $$(".qa>button",root).forEach(function(b){if(b._b)return;b._b=1;b.onclick=function(){var q=b.parentNode;var o=q.classList.toggle("open");b.setAttribute("aria-expanded",o)}});
 $$("[data-zoom]",root).forEach(function(im){if(im._z)return;im._z=1;im.onclick=function(){var z=document.createElement("div");z.className="zoom";z.innerHTML='<img src="'+im.src+'" alt="">';z.onclick=function(){z.remove()};document.body.appendChild(z)}});
 $$("[data-save]",root).forEach(function(el){if(el._s)return;el._s=1;var k="f:"+el.dataset.save,v=store.get(k,null);if(el.type=="checkbox"){el.checked=!!v;el.onchange=function(){store.set(k,el.checked)}}else{if(v!=null)el.value=v;el.oninput=function(){store.set(k,el.value);var s=el.closest(".form");s=s&&$("[data-saved]",s);if(s){s.classList.add("on");clearTimeout(s._t);s._t=setTimeout(function(){s.classList.remove("on")},1200)}}}});
 if(!RM)$$("[data-count]",root).forEach(function(el){if(el._c)return;el._c=1;var n=+el.dataset.count,t0=null;var ob=io?new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;ob.disconnect();function st(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1200);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st)}requestAnimationFrame(st)}):null;if(ob)ob.observe(el)});
 if(root==$("#view"))buildRail()};
function buildRail(){var r=$("#rail");if(!r)return;r.innerHTML='<div class="line"></div><div class="dot" id="rdot"></div>';var H=document.documentElement.scrollHeight-innerHeight;if(H<=0)return;$$("[data-tick]").forEach(function(s){var t=document.createElement("div");t.className="tick";t.title=s.dataset.tick;t.style.top=Math.min(100,Math.max(0,(s.offsetTop/H)*100))+"%";r.appendChild(t)});onScroll()}
var ticking=false;function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;var y=scrollY,H=document.documentElement.scrollHeight-innerHeight;var d=$("#rdot");if(d)d.style.top=(H>0?Math.min(100,y/H*100):0)+"%";var hd=$("#hdr");if(hd)hd.classList.toggle("solid",y>60);
 if(!RM)$$("[data-par]").forEach(function(el){var p=el.parentNode.getBoundingClientRect();if(p.bottom<0||p.top>innerHeight)return;el.style.transform="translate3d(0,"+(-p.top*parseFloat(el.dataset.par)).toFixed(1)+"px,0)"})})}
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",function(){buildRail()});
function closeMenu(){var m=$("#menu");if(m){m.classList.remove("open");m.setAttribute("aria-hidden","true")}}
document.addEventListener("DOMContentLoaded",function(){
 var m=$("#menu"),mb=$("#menuBtn"),mc=$("#menuClose");
 mb.onclick=function(){mb.setAttribute("aria-expanded","true");m.classList.add("open");m.setAttribute("aria-hidden","false");mc.focus()};mc.onclick=closeMenu;
 document.addEventListener("keydown",function(e){if(e.key=="Escape"){closeMenu();var z=$(".zoom");if(z)z.remove()}});
 $$("[data-asset]").forEach(function(im){im.src=A(im.dataset.asset)});
 addEventListener("hashchange",render);render()});
})();
