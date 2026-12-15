function shape(x,y,r){const k=S.shape||0;if(k===1){g.roundRect?g.roundRect(x-r,y-r,2*r,2*r,r*.3):g.rect(x-r,y-r,2*r,2*r)}else if(k===2)g.ellipse(x,y,r*1.3,r*.72,0,0,7);else if(k===3)g.ellipse(x,y,r*.78,r*1.12,0,0,7);else g.arc(x,y,r,0,7)}
function bead(x,y,r,c){
 const gr=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);
 gr.addColorStop(0,c[0]);gr.addColorStop(.55,c[1]);gr.addColorStop(1,c[2]);
 g.shadowColor="rgba(0,0,0,.35)";g.shadowBlur=r*.5;g.shadowOffsetY=r*.25;
 g.fillStyle=gr;g.beginPath();shape(x,y,r);g.fill();g.shadowColor="transparent";
 g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.ellipse(x-r*.35,y-r*.4,r*.28,r*.16,-.6,0,7);g.fill();
}
function frame(){
 const t=S.count;vel+=(t-pos)*(S.spd||.09);vel*=.8;pos+=vel;
 g.clearRect(0,0,W,H);
 const sp=Math.min(H*.12,64),r=sp*.44*(S.size||1),fy=H*.46,cx=W/2;
 const cs=getComputedStyle(document.documentElement);
 g.strokeStyle=cs.getPropertyValue("--mute");g.globalAlpha=.7;g.lineWidth=2;
 const xs=y=>cx+Math.sin(y*.012)*(S.thr==null?10:S.thr);
 g.beginPath();for(let y=-10;y<=H+10;y+=8)y<-9?g.moveTo(xs(y),y):g.lineTo(xs(y),y);g.stroke();
 const lo=Math.floor(pos-(H-fy)/sp)-1,hi=Math.ceil(pos+fy/sp)+1;
 for(let i=lo;i<=hi;i++){
  const y=fy+(pos-i)*sp;if(y<-sp||y>H+sp)continue;
  const edge=Math.min(1,Math.min(y,H-y)/(sp*1.5));
  g.globalAlpha=Math.max(0,edge)*(i>pos+.5?.85:1);
  const imam=i>0&&i%S.len===0;
  bead(xs(y),y,imam?r*1.35:r,imam?BEADS[(S.bead+3)%6]:BEADS[S.bead]);
 }
 g.globalAlpha=1;requestAnimationFrame(frame);
}
