let S={count:0,dh:1,len:33,bead:0,bg:0,snd:true,vib:true,days:{}};
try{const x=JSON.parse(localStorage.getItem("sabha")||"null");if(x)Object.assign(S,x)}catch(e){}
S=Object.assign({lang:"ar",city:0,trip:null,meth:0,pn:{},off:{},pre:0,size:1,spd:.09,thr:10,shape:0,dim:.35,hij:"u",geo:null,streak:false},S);
const save=()=>{try{localStorage.setItem("sabha",JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const cv=$("cv"),g=cv.getContext("2d");
let W,H,dpr,pos=S.count,vel=0,AC=null;
function size(){dpr=devicePixelRatio||1;const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)}
addEventListener("resize",size);
const key=()=>new Date().toISOString().slice(0,10);
