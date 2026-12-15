// اللغة: العربية والإنجليزية للواجهة (الأذكار تبقى بالعربية)
const LC=()=>S.lang==="en"?"en":"ar-EG";
const L=(a,e)=>S.lang==="en"?e:a;
const T={ar:{snd:"صوت",vib:"اهتزاز",bg:"خلفية",bead:"خرز",today:"اليوم: {n} تسبيحة",cyc:"الدورة {a} · من {b}",reset:"تصفير (اضغط مطولاً)",a:"الأذكار",p:"الصلاة",t:"السبحة",d:"تبرع",m:"المزيد"},
en:{snd:"Sound",vib:"Haptics",bg:"Theme",bead:"Beads",today:"Today: {n}",cyc:"Round {a} · of {b}",reset:"Reset (hold)",a:"Adhkar",p:"Prayer",t:"Tasbih",d:"Donate",m:"More"}};
const t=(k,v)=>{let s=T[S.lang==="en"?"en":"ar"][k];for(const x in v)s=s.replace("{"+x+"}",v[x]);return s};
