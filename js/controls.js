$("bSnd").onclick=()=>{S.snd=!S.snd;save();ui()};
$("bVib").onclick=()=>{S.vib=!S.vib;save();ui();if(S.vib&&navigator.vibrate)navigator.vibrate(20)};
$("bBg").onclick=()=>{S.bg=nextBg();save();ui()};
$("bBead").onclick=()=>{S.bead=(S.bead+1)%6;save()};
$("bLen").onclick=()=>{S.len=LENS[(LENS.indexOf(S.len)+1)%3];S.count=Math.floor(S.count/S.len)*S.len;pos=S.count;save();ui()};
let rt=null,rs=0;const rb=$("reset"),ri=rb.querySelector("i");
function rEnd(){clearInterval(rt);rt=null;ri.style.transform="scaleX(0)"}
rb.addEventListener("pointerdown",e=>{e.stopPropagation();rs=Date.now();rt=setInterval(()=>{const p=(Date.now()-rs)/1500;ri.style.transform="scaleX("+Math.min(1,p)+")";if(p>=1){rEnd();S.count=0;pos=0;vel=0;save();ui()}},30)});
["pointerup","pointerleave","pointercancel"].forEach(n=>rb.addEventListener(n,rEnd));
let it=null;function wake(){document.body.classList.remove("hide");clearTimeout(it);it=setTimeout(()=>document.body.classList.add("hide"),5000)}
document.querySelectorAll(".top,.bot").forEach(el=>el.addEventListener("pointerdown",wake));
