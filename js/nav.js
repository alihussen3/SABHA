let cur="v-t";
const TB=[["v-a","🌅","a"],["v-p","🕌","p"],["v-t","📿","t"],["v-d","💝","d"],["v-m","⚙️","m"]];
function go(id){cur=id;TB.forEach(t=>$(t[0]).classList.toggle("on",t[0]===id));document.querySelectorAll("#nav button").forEach((b,i)=>b.classList.toggle("on",TB[i][0]===id));if(id==="v-t"){size();wake()}else if(id==="v-a")rA();else if(id==="v-p")rP();else if(id==="v-m")rM();else rD()}
function navR(){$("nav").innerHTML=TB.map(x=>`<button onclick="go('${x[0]}')"><b>${x[1]}</b>${t(x[2])}</button>`).join("");go(cur)}
navR();size();ui();frame();go("v-a");photoInit();sched();setInterval(tickNx,1000);if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js");
