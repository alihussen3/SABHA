let ses=new Date().getHours()<15?"m":"e";
if(!S.ad||S.ad.d!==key())S.ad={d:key()};
function cards(id,k,L){const el=$(id),R=S.ad[k]||(S.ad[k]=L.map(x=>x[0]==="h"?0:x[1]));let tot=0,dn=0,h="";
 L.forEach((x,i)=>{if(x[0]==="h"){h+="<h2>"+x[1]+"</h2>";return}tot++;const d=R[i]===0;if(d)dn++;const t=typeof x[0]==="object"?x[0][ses]:x[0];
 h+=`<div class="card ${d?"d":""}" onclick="tp('${id}','${k}',${i})"><span class="n">${d?"✓":R[i]+"×"}</span><div class="t">${t}</div><div class="s">${x[2]}</div></div>`});
 return {h,tot,dn}}
function tp(id,k,i){const L=id==="v-a"?AD:PR;if(S.ad[k][i]>0){S.ad[k][i]--;if(S.vib&&navigator.vibrate)navigator.vibrate(S.ad[k][i]?8:30);save();id==="v-a"?rA():rP(true)}}
function rA(){const el=$("v-a"),y=el.scrollTop,c=cards("v-a",ses,AD);
 el.innerHTML=`<div class="seg"><button class="chip ${ses==="m"?"on":""}" onclick="ses='m';rA()">🌅 أذكار الصباح</button><button class="chip ${ses==="e"?"on":""}" onclick="ses='e';rA()">🌙 أذكار المساء</button></div><div class="bar"><i style="width:${c.dn/c.tot*100}%"></i></div>`+c.h+`<div class="note">اكتمل ${c.dn} من ${c.tot}. اضغط على الذكر لإنقاص العدد. النصوص مختصرة من الأذكار المشهورة، ويُنصح بمراجعتها من متخصص قبل النشر.</div>`;el.scrollTop=y}
function rP(keep){const el=$("v-p"),y=el.scrollTop,c=cards("v-p","p",PR);el.innerHTML=prayPanel()+`<div class="bar"><i style="width:${c.dn/c.tot*100}%"></i></div>`+c.h+`<div class="note">اضغط على الذكر لإنقاص العدد، ويتجدد كل يوم.</div>`;if(keep)el.scrollTop=y}
function rD(){const d=HD[Math.floor(Date.now()/864e5)%HD.length];$("v-d").innerHTML=`<div class="card hd"><div class="t">«${d[0]}»</div><div class="s">${d[1]}</div></div><h2>منصات سعودية رسمية للتبرع</h2>
<div class="card" style="cursor:default"><div class="t">منصة إحسان الوطنية</div><div class="s">منصة وطنية تشرف عليها سدايا وجهات رسمية. فيها فرص للصدقة الجارية والوقف وكفالة الأيتام وسقيا الماء والمصاحف وغيرها، والفرص تتحدث باستمرار. الرقم الموحد: 8001247000</div><a class="chip" href="https://ehsan.sa" target="_blank" rel="noopener">ehsan.sa</a></div>
<div class="card" style="cursor:default"><div class="t">جود الإسكان</div><div class="s">منصة مؤسسة الإسكان التنموي الأهلية (سكن) لدعم الإيجار وتوفير المسكن للأسر المحتاجة.</div><a class="chip" href="https://joodeskan.org.sa" target="_blank" rel="noopener">joodeskan.org.sa</a></div>
<div class="card" style="cursor:default"><div class="t">جمعية إنسان لرعاية الأيتام</div><div class="s">الجمعية الخيرية لرعاية الأيتام بمنطقة الرياض، مسجلة في وزارة الموارد البشرية والتنمية الاجتماعية.</div><a class="chip" href="https://ensan.sa" target="_blank" rel="noopener">ensan.sa</a></div>
<h2>أبواب الصدقة</h2><div class="card" style="cursor:default"><div class="s">🌳 صدقة جارية · 🤲 كفالة يتيم · 💧 سقيا الماء · 📖 مصاحف · 🍞 إطعام · 🏠 سكن. ابحث عنها داخل منصة إحسان.</div></div>
<div class="note">تأكد دائماً أنك تتبرع عبر الموقع الرسمي أو التطبيق الرسمي، ولا تحوّل لحسابات شخصية.</div>`}
