// المزيد: المظهر والسبحة والإحصائيات والنسخ الاحتياطي والصفحات القانونية
const BGN=[["كريمي","Cream"],["ليلي","Night blue"],["أخضر مريح","Eye‑comfort green"],["أسود","Black"],["تباين عالٍ","High contrast"],["زخرفة ✨","Pattern ✨"],["ليل ✨","Starry ✨"],["صورتي ✨","My photo ✨"]];
const SHP=[["دائري","Round"],["مربع","Square"],["مسطح","Flat"],["بيضاوي","Oval"]];
const hasImg=()=>!!localStorage.getItem("sabha_img");
const nextBg=()=>{let b=S.bg;do b=(b+1)%8;while((b>4&&!CFG.PLUS)||(b===7&&!hasImg()));return b};
function photoInit(){const d=localStorage.getItem("sabha_img");document.documentElement.style.setProperty("--img",d?`url(${d})`:"none")}
function pickImg(f){if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);try{localStorage.setItem("sabha_img",c.toDataURL("image/jpeg",.8));S.bg=7;save();photoInit();ui();rM()}catch(e){alert(L("الصورة كبيرة جداً","Image too large"))}};im.src=r.result};r.readAsDataURL(f)}
function rmImg(){localStorage.removeItem("sabha_img");if(S.bg===7)S.bg=0;photoInit();save();ui();rM()}
function sv(k,v){S[k]=v;save();ui();if(k==="lang")navR();rM()}
function ch(a,k,vals,skip){return`<div class="wrap">${a.map((n,i)=>{if(skip&&skip(i))return"";const v=vals?vals[i]:i;return`<button class="chip ${S[k]===v?"on":""}" onclick="sv('${k}',${typeof v==="string"?`'${v}'`:v})">${L(n[0],n[1])}</button>`}).join("")}</div>`}
function expD(){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({s:S,img:localStorage.getItem("sabha_img")})],{type:"application/json"}));a.download="sabha-backup.json";a.click()}
function impD(f){if(!f)return;f.text().then(x=>{try{const o=JSON.parse(x);Object.assign(S,o.s);if(o.img)localStorage.setItem("sabha_img",o.img);save();photoInit();ui();navR();rM()}catch(e){alert(L("ملف غير صالح","Invalid file"))}})}
function wipe(){if(confirm(L("حذف كل البيانات من هذا الجهاز؟","Delete all data on this device?"))){localStorage.clear();location.reload()}}
const DOCS={
privacy:["سياسة الخصوصية (مسودة)",`• لا يتطلب التطبيق حساباً ولا رقم هاتف.\n• الأذكار والإعدادات وسجل التسبيح محفوظة على جهازك فقط.\n• الموقع اختياري، يُطلب بإذنك، ويُستخدم لحساب المواقيت والقبلة على جهازك دون إرساله لأي خادم.\n• الصورة التي تختارها خلفية تبقى على جهازك.\n• لا إعلانات، ولا بيع بيانات، ولا تتبع عبر التطبيقات الأخرى.\n• يمكنك حذف كل بياناتك من المزيد ← حذف البيانات.\n• المزامنة والنسخ السحابي غير مفعّلين حالياً.\n\nمسودة تحتاج مراجعة قانونية متوافقة مع نظام حماية البيانات الشخصية السعودي وسياسات المتاجر قبل النشر.`],
terms:["الشروط والأحكام (مسودة)",`• الأذكار والوظائف الأساسية مجانية.\n• النسخة الحصرية (سبحة بلس) اشتراك اختياري للتخصيص والجماليات فقط.\n• المحتوى الديني يُعرض مع مصادره ولا يغني عن سؤال أهل العلم.\n• مواقيت الصلاة واتجاه القبلة والتاريخ الهجري تقديرات تقنية تحتاج مطابقة الجهات الرسمية المحلية.\n• حقوق التصاميم والخامات محفوظة، والتطبيق مقدّم كما هو مع حدود للمسؤولية.\n\nمسودة تحتاج صياغة قانونية نهائية.`],
about:["عن التطبيق",`سبحة: تطبيق تسبيح هادئ وسريع يجمع العدّ والأذكار وأذكار الصلاة والمواقيت والقبلة والتبرع عبر الجهات الرسمية، لتسهيل الذكر والطمأنينة.\n\nنسخة مبدئية — النصوص الشرعية قيد المراجعة قبل النشر.`],
plus:["سبحة بلس ✨",`مزايا حصرية للتخصيص والجماليات:\n• خامات وتصاميم سبحات موسعة وأشكال خرز إضافية\n• خلفيات راقية وصورتك الشخصية كخلفية\n• تخصيص الخيط والحجم والسرعة\n• إحصائيات متقدمة ومزامنة اختيارية\n\nالأسعار المبدئية: ${CFG.PRICE_M} ريال شهرياً · ${CFG.PRICE_Y} ريال سنوياً.\nلا تُحجب الأذكار ولا المواقيت ولا القبلة خلف الاشتراك.\nيتم الاشتراك عبر App Store وGoogle Play عند نشر نسخ الجوال. في هذه النسخة التجريبية كل المزايا مفتوحة.`]};
function rM(p){const el=$("v-m"),y=el.scrollTop;
 if(p&&DOCS[p]){el.innerHTML=`<button class="chip" onclick="rM()">${L("رجوع","Back")}</button><h2>${DOCS[p][0]}</h2><div class="card" style="cursor:default;white-space:pre-line;line-height:2">${DOCS[p][1]}</div>`;el.scrollTop=0;return}
 const dk=i=>new Date(Date.now()-i*864e5).toISOString().slice(0,10),dv=k=>S.days[k]||0,nf=n=>n.toLocaleString(LC()),
 sm=q=>Object.keys(S.days).filter(k=>k.startsWith(q)).reduce((a,k)=>a+S.days[k],0),
 w=[...Array(7).keys()].map(i=>dv(dk(6-i))),mx=Math.max(1,...w),k0=dk(0);
 let sk=0,i=dv(k0)?0:1;while(dv(dk(i))){sk++;i++}
 const rw=(a,b)=>`<div class="row"><span>${a}</span><b style="color:var(--fg)">${b}</b></div>`;
 el.innerHTML=`<h2>${L("إحصائياتي","My statistics")}</h2><div class="card" style="cursor:default"><div style="display:flex;gap:6px;align-items:flex-end;height:60px;margin-bottom:8px">${w.map(v=>`<i style="flex:1;background:var(--acc);border-radius:4px;height:${Math.max(4,v/mx*100)}%"></i>`).join("")}</div>
 ${rw(L("اليوم","Today"),nf(dv(k0)))}${rw(L("آخر ٧ أيام","Last 7 days"),nf(w.reduce((a,b)=>a+b,0)))}${rw(L("هذا الشهر","This month"),nf(sm(k0.slice(0,7))))}${rw(L("هذه السنة","This year"),nf(sm(k0.slice(0,4))))}
 <label class="pr"><span>${L("إظهار سلسلة الأيام (بدون ضغط)","Show day streak (no pressure)")}</span><input type="checkbox" ${S.streak?"checked":""} onchange="sv('streak',this.checked)"></label>${S.streak?rw(L("أيام متتالية","Days in a row"),nf(sk)):""}</div>
 <h2>${L("المظهر","Theme")}</h2>${ch(BGN,"bg",null,i=>(i>4&&!CFG.PLUS)||(i===7&&!hasImg()))}
 <div class="card" style="cursor:default"><div class="s">${L("صورتك كخلفية (تبقى على جهازك)","Your photo as background (stays on your device)")}</div><div class="wrap"><label class="chip">${L("اختر صورة","Choose photo")}<input type="file" accept="image/*" hidden onchange="pickImg(this.files[0])"></label>${hasImg()?`<button class="chip" onclick="rmImg()">${L("إزالة","Remove")}</button>`:""}</div>
 <div class="s">${L("تعتيم الخلفية لوضوح الأذكار","Dim the photo for readability")}</div><input type="range" min="0" max=".8" step=".05" value="${S.dim}" oninput="S.dim=+this.value;save();ui()" style="width:100%"></div>
 <h2>${L("السبحة","Beads")}</h2><div class="wrap">${BEADS.map((c,i)=>`<button class="chip" aria-label="${L("لون","Color")} ${i+1}" style="background:radial-gradient(circle at 35% 30%,${c[0]},${c[1]} 55%,${c[2]});width:44px;height:44px;border-radius:50%;padding:0;outline:${S.bead===i?"3px solid var(--acc)":"none"}" onclick="sv('bead',${i})"></button>`).join("")}</div>
 ${ch(SHP,"shape")}
 <div class="s">${L("الحجم","Size")}</div><input type="range" min=".8" max="1.1" step=".05" value="${S.size}" oninput="S.size=+this.value;save()" style="width:100%">
 <div class="s">${L("سرعة الحركة","Motion speed")}</div><input type="range" min=".05" max=".14" step=".01" value="${S.spd}" oninput="S.spd=+this.value;save()" style="width:100%">
 <div class="s">${L("الخيط","Thread")}</div>${ch([["مستقيم","Straight"],["عادي","Normal"],["متموج","Wavy"]],"thr",[0,10,22])}
 <h2>${L("اللغة والتاريخ","Language & date")}</h2>${ch([["العربية","العربية"],["English","English"]],"lang",["ar","en"])}${ch([["هجري أم القرى","Hijri (Umm al‑Qura)"],["هجري مدني","Hijri (civil)"],["إخفاء","Hide"]],"hij",["u","c","off"])}
 <div class="s">${L("التاريخ الهجري قد يختلف حسب الرؤية أو التقويم المحلي.","The Hijri date may differ by moon sighting or local calendar.")}</div>
 <h2>${L("بياناتي","My data")}</h2><div class="wrap"><button class="chip" onclick="expD()">${L("نسخ احتياطي","Backup")}</button><label class="chip">${L("استعادة","Restore")}<input type="file" accept="application/json" hidden onchange="impD(this.files[0])"></label><button class="chip" onclick="wipe()">${L("حذف البيانات","Delete data")}</button></div>
 <h2>${L("عن التطبيق","About")}</h2><div class="wrap"><button class="chip" onclick="rM('plus')">${L("سبحة بلس","Sabha Plus")}</button><button class="chip" onclick="rM('privacy')">${L("الخصوصية","Privacy")}</button><button class="chip" onclick="rM('terms')">${L("الشروط","Terms")}</button><button class="chip" onclick="rM('about')">${L("عن التطبيق","About")}</button><a class="chip" href="mailto:${CFG.EMAIL}">${L("تواصل معنا","Contact")}</a></div>`;
 el.scrollTop=y}
