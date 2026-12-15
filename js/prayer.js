// مواقيت الصلاة (حساب محلي بالكامل) + القبلة + الإشعارات
const CITIES=[["جدة",21.5433,39.1728,"Asia/Riyadh"],["مكة المكرمة",21.3891,39.8579,"Asia/Riyadh"],["المدينة المنورة",24.4672,39.6111,"Asia/Riyadh"],["الرياض",24.7136,46.6753,"Asia/Riyadh"],["الدمام",26.4207,50.0888,"Asia/Riyadh"],["أبها",18.2164,42.5053,"Asia/Riyadh"],["تبوك",28.3838,36.555,"Asia/Riyadh"],["القاهرة",30.0444,31.2357,"Africa/Cairo"],["دبي",25.2048,55.2708,"Asia/Dubai"],["الكويت",29.3759,47.9774,"Asia/Kuwait"],["الدوحة",25.2854,51.531,"Asia/Qatar"],["عمّان",31.9454,35.9284,"Asia/Amman"],["إسطنبول",41.0082,28.9784,"Europe/Istanbul"],["لندن",51.5072,-0.1276,"Europe/London"],["نيويورك",40.7128,-74.006,"America/New_York"]];
const METH=[["أم القرى",18.5,0,90],["رابطة العالم الإسلامي",18,17,0],["الهيئة المصرية",19.5,17.5,0],["كراتشي",18,18,0],["أمريكا الشمالية",15,15,0]];
const PN=[["fajr","الفجر","Fajr"],["sunrise","الشروق","Sunrise"],["dhuhr","الظهر","Dhuhr"],["asr","العصر","Asr"],["maghrib","المغرب","Maghrib"],["isha","العشاء","Isha"]];
const fx=a=>((a%360)+360)%360,fh=a=>((a%24)+24)%24;
const jul=(y,m,d)=>{if(m<=2){y--;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5};
function zp(tz,d){const o={};new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}).formatToParts(d).forEach(x=>o[x.type]=+x.value);o.hour%=24;return o}
function ptimes(d,c,m){
 const z=zp(c[3],d),R=Math.PI/180,sn=Math.sin,cs=Math.cos,jd=jul(z.year,z.month,z.day)-c[2]/360;
 const sp=t=>{const D=jd+t-2451545,g=fx(357.529+.98560028*D),q=fx(280.459+.98564736*D),Lg=fx(q+1.915*sn(g*R)+.02*sn(2*g*R)),e=23.439-3.6e-7*D,ra=fh(Math.atan2(cs(e*R)*sn(Lg*R),cs(Lg*R))/R/15);return[Math.asin(sn(e*R)*sn(Lg*R))/R,q/15-ra]};
 const mid=t=>fh(12-sp(t)[1]);
 const ang=(a,t,w)=>{const dc=sp(t)[0]*R,v=(-sn(a*R)-sn(dc)*sn(c[1]*R))/(cs(dc)*cs(c[1]*R)),T=Math.acos(Math.max(-1,Math.min(1,v)))/R/15;return mid(t)+(w?-T:T)};
 const asr=t=>ang(-Math.atan(1/(1+Math.tan(Math.abs(c[1]-sp(t)[0])*R)))/R,t);
 const r={fajr:ang(m[1],5/24,1),sunrise:ang(.833,6/24,1),dhuhr:mid(.5),asr:asr(13/24),maghrib:ang(.833,18/24)};
 r.isha=m[3]?r.maghrib+m[3]/60:ang(m[2],18/24);
 const o={};for(const k in r)o[k]=Date.UTC(z.year,z.month-1,z.day)+(r[k]-c[2]/15)*36e5;return o}
function loc(){const i=S.trip!=null?S.trip:S.city;return i===-1&&S.geo?[L("موقعي","My location"),S.geo.lat,S.geo.lon,S.geo.tz]:CITIES[i<0?0:i]}
function pt(d){const r=ptimes(d,loc(),METH[S.meth]);for(const k in r)r[k]+=(S.off[k]||0)*6e4;return r}
function nextP(){const n=Date.now();for(let i=0;i<2;i++){const r=pt(new Date(n+i*864e5));for(const k of["fajr","dhuhr","asr","maghrib","isha"])if(r[k]>n)return[k,r[k]]}}
function tickNx(){const e=$("nx");if(!e)return;const x=nextP();if(!x)return;const s=Math.max(0,Math.floor((x[1]-Date.now())/1e3)),p=PN.find(q=>q[0]===x[0]);e.textContent=L(p[1],p[2])+" — "+[s/3600|0,(s/60|0)%60,s%60].map(v=>String(v).padStart(2,"0")).join(":")}
const fm=(ms,tz)=>new Intl.DateTimeFormat(LC(),{timeZone:tz,hour:"numeric",minute:"2-digit"}).format(ms);
function qibla(){const c=loc(),R=Math.PI/180,a=c[1]*R,b=21.4225*R,d=(39.8262-c[2])*R;return(Math.atan2(Math.sin(d)*Math.cos(b),Math.cos(a)*Math.sin(b)-Math.sin(a)*Math.cos(b)*Math.cos(d))/R+360)%360}
async function compass(){
 try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted")return}catch(e){return}
 const f=e=>{const h=e.webkitCompassHeading!=null?e.webkitCompassHeading:(e.alpha!=null?360-e.alpha:null);if(h==null||!$("qa"))return;$("qa").style.transform=`rotate(${qibla()-h}deg)`};
 addEventListener("ondeviceorientationabsolute" in window?"deviceorientationabsolute":"deviceorientation",f,true)}
let nt=[];
function sched(){nt.forEach(clearTimeout);nt=[];if(!window.Notification||Notification.permission!=="granted")return;
 const n=Date.now(),at=(ms,m)=>{if(ms>n&&ms-n<2**31-1)nt.push(setTimeout(()=>new Notification(L("سبحة","Sabha"),{body:m}),ms-n))};
 [0,1].forEach(i=>{const r=pt(new Date(n+i*864e5));
  PN.forEach(([k,a,e])=>{if(k!=="sunrise"&&S.pn[k]){if(S.pre)at(r[k]-S.pre*6e4,L(`باقي ${S.pre} دقيقة على صلاة ${a}`,`${S.pre} min until ${e}`));at(r[k],L(`حان وقت صلاة ${a}`,`Time for ${e}`))}});
  if(S.pn.am)at(r.sunrise,L("أذكار الصباح","Morning adhkar"));if(S.pn.pm)at(r.asr,L("أذكار المساء","Evening adhkar"));
  if(S.pn.fri&&new Intl.DateTimeFormat("en",{timeZone:loc()[3],weekday:"short"}).format(r.dhuhr)==="Fri")at(r.dhuhr-36e5,L("الصلاة على النبي ﷺ — يوم الجمعة","Send blessings on the Prophet ﷺ — Friday"))})}
function pnT(k,v){S.pn[k]=v;save();if(v&&window.Notification)Notification.requestPermission().then(sched);else sched()}
function cityS(v){S.city=+v;save();rP(true);sched()}
function tripS(v){S.trip=v===""?null:+v;save();rP(true);sched()}
function geo(){navigator.geolocation&&navigator.geolocation.getCurrentPosition(p=>{S.geo={lat:p.coords.latitude,lon:p.coords.longitude,tz:Intl.DateTimeFormat().resolvedOptions().timeZone};S.city=-1;save();rP(true);sched()},()=>alert(L("تعذر تحديد الموقع. اختر مدينتك يدوياً.","Couldn't get location. Pick your city manually.")))}
function prayPanel(){
 const c=loc(),r=pt(new Date()),now=new Date(),
 hj=S.hij==="off"?"":new Intl.DateTimeFormat((S.lang==="en"?"en":"ar")+"-u-ca-"+(S.hij==="c"?"islamic-civil":"islamic-umalqura"),{day:"numeric",month:"long",year:"numeric"}).format(now)+" · ",
 gr=new Intl.DateTimeFormat(LC(),{dateStyle:"long"}).format(now),
 co=CITIES.map((x,i)=>`<option value="${i}" ${S.city===i?"selected":""}>${x[0]}</option>`).join("")+(S.geo?`<option value="-1" ${S.city===-1?"selected":""}>📍 ${L("موقعي","My location")}</option>`:""),
 to=`<option value="">${L("لا أسافر","Not travelling")}</option>`+CITIES.map((x,i)=>`<option value="${i}" ${S.trip===i?"selected":""}>${x[0]}</option>`).join(""),
 tg=(k,a,e)=>`<label class="pr"><span>${L(a,e)}</span><input type="checkbox" ${S.pn[k]?"checked":""} onchange="pnT('${k}',this.checked)"></label>`;
 setTimeout(tickNx,0);
 return`<div class="card hd" style="cursor:default"><div class="s">${hj}${gr}</div><div class="t" id="nx"></div></div>
<div class="card" style="cursor:default"><div class="row"><select onchange="cityS(this.value)">${co}</select><button class="chip" onclick="geo()">📍 ${L("موقعي","My location")}</button></div>
${S.trip!=null?`<div class="s">✈️ ${L("مدينة السفر المؤقتة","Travel city")}: ${c[0]}</div>`:""}
${PN.map(([k,a,e])=>`<div class="pr"><span>${L(a,e)}</span><b>${fm(r[k],c[3])}</b>${k==="sunrise"?"<span></span>":`<input type="checkbox" title="${L("تنبيه","Alert")}" ${S.pn[k]?"checked":""} onchange="pnT('${k}',this.checked)">`}</div>`).join("")}
<div class="s">${L("المربعات لتشغيل التنبيه لكل صلاة. التنبيهات تعمل أثناء فتح التطبيق؛ وللتنبيه في الخلفية تلزم نسخة iPhone/Android. الحساب على جهازك ولا يُرسل موقعك لأي خادم.","Boxes turn on a per-prayer alert. Alerts fire while the app is open; background alerts need the iPhone/Android build. Times are computed on your device; your location is never sent anywhere.")}</div></div>
<details class="card" style="cursor:default"><summary>⚙️ ${L("إعدادات المواقيت والتنبيهات","Times & alerts settings")}</summary>
<div class="pr"><span>${L("طريقة الحساب","Method")}</span><select onchange="S.meth=+this.value;save();rP(true);sched()">${METH.map((m,i)=>`<option value="${i}" ${S.meth===i?"selected":""}>${m[0]}</option>`).join("")}</select></div>
<div class="pr"><span>${L("مدينة السفر","Travel city")}</span><select onchange="tripS(this.value)">${to}</select></div>
<div class="pr"><span>${L("تذكير قبل الصلاة","Remind before")}</span><select onchange="S.pre=+this.value;save();sched()">${[0,5,10,15,30].map(v=>`<option value="${v}" ${S.pre===v?"selected":""}>${v?v+" "+L("دقيقة","min"):L("بدون","Off")}</option>`).join("")}</select></div>
<div class="s">${L("ضبط الدقائق (+/-) حسب تقويم بلدك:","Minute adjustments (+/-) for your local calendar:")}</div>
<div class="wrap">${PN.map(([k,a,e])=>`<label class="s">${L(a,e)} <input type="number" class="mn" value="${S.off[k]||0}" onchange="S.off['${k}']=+this.value;save();rP(true);sched()"></label>`).join("")}</div>
${tg("am","تذكير أذكار الصباح","Morning adhkar reminder")}${tg("pm","تذكير أذكار المساء","Evening adhkar reminder")}${tg("fri","تذكير الجمعة بالصلاة على النبي ﷺ","Friday blessings reminder")}</details>
<div class="card" style="cursor:default"><div class="t">🧭 ${L("القبلة","Qibla")}: <b>${Math.round(qibla())}°</b></div><div id="qa" style="text-align:center;font-size:56px;transition:transform .2s;transform:rotate(${qibla()}deg);color:var(--acc)">▲</div><button class="chip" onclick="compass()">${L("تشغيل البوصلة","Start compass")}</button>
<div class="s">${L("الدرجة مقيسة من الشمال. عاير الجهاز بحركة ∞ وابتعد عن المعادن والمغناطيس لأنها تؤثر في الدقة.","Measured from north. Calibrate with a figure‑8 motion and keep away from metal and magnets, which affect accuracy.")}</div></div>`}
