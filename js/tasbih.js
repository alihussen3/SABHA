function ui(){
 document.documentElement.dataset.bg=S.bg;
 $("num").textContent=(S.count%S.len).toLocaleString(LC());
 $("sub").textContent=t("cyc",{a:(Math.floor(S.count/S.len)+1).toLocaleString(LC()),b:S.len.toLocaleString(LC())});
 $("dh").textContent=DH[S.dh];
 $("bSnd").classList.toggle("off",!S.snd);$("bVib").classList.toggle("off",!S.vib);
 $("bLen").textContent="⭕ "+S.len;$("bSnd").textContent="🔊 "+t("snd");$("bVib").textContent="📳 "+t("vib");$("bBg").textContent="🎨 "+t("bg");$("bBead").textContent="📿 "+t("bead");$("rl").textContent=t("reset");document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==="en"?"ltr":"rtl";document.documentElement.style.setProperty("--dim",S.dim);
 $("today").textContent=t("today",{n:(S.days[key()]||0).toLocaleString(LC())});
 document.querySelectorAll("#chips .chip").forEach((c,i)=>c.classList.toggle("on",i===S.dh));
}
DH.forEach((d,i)=>{const c=document.createElement("button");c.className="chip";c.textContent=d;c.onclick=e=>{e.stopPropagation();S.dh=i;save();ui()};$("chips").appendChild(c)});
function click(big){
 if(!S.snd)return;
 try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),v=AC.createGain();
 o.type="triangle";o.frequency.value=big?420:900+Math.random()*120;v.gain.setValueAtTime(.12,AC.currentTime);v.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.09);
 o.connect(v).connect(AC.destination);o.start();o.stop(AC.currentTime+.1)}catch(e){}
}
function inc(){
 S.count++;const k=key();S.days[k]=(S.days[k]||0)+1;
 const m=S.count%S.len,big=m===0||m%33===0;
 if(S.vib&&navigator.vibrate)navigator.vibrate(m===0?[40,40,40]:big?30:8);
 click(big);vel+=.12;save();ui();wake();
}
cv.addEventListener("pointerdown",inc);
