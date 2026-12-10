import {W,H,rad,clamp,wrapAngle,front,lineLayout} from './geometry.js';
const ink='#201d21',acid='#eaff64',pink='#ee57ab';
function text(c,value,x,y,font,color=ink){c.font=font;c.fillStyle=color;c.fillText(value,x,y);}
function line(c,x,y,u,v){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();}
function flower(c,x,y,r){
 c.save();c.translate(x,y);c.rotate(-.16);
 for(let ring=23;ring>=0;ring--){const scale=.16+ring/25;
  c.beginPath();for(let j=0;j<=540;j++){const a=j*Math.PI/270;
   const wave=1+.22*Math.cos(8*a+scale*.85)+.055*Math.cos(16*a-.8)+.045*Math.sin(3*a);
   const length=r*scale*wave;c[j?'lineTo':'moveTo'](Math.cos(a)*length,Math.sin(a)*length*.84);}
  c.closePath();c.fillStyle=ring%2?ink:acid;c.fill();
 }
 c.fillStyle=pink;c.beginPath();c.arc(0,0,r*.119,0,2*Math.PI);c.fill();c.restore();
}
export function master(title,layout,offset){
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const c=canvas.getContext('2d');
 c.fillStyle=acid;c.fillRect(0,0,W,H);c.strokeStyle=ink;c.lineWidth=2;
 text(c,'SUBHARMONIC PRESS',20,31,'bold 15px monospace');text(c,'LIVE SERIES   /   026',385,31,'bold 15px monospace');
 line(c,20,45,580,45);flower(c,298,432,226);
 const lines=lineLayout(c,title,layout,offset);
 for(const l of lines){text(c,l.text,l.left,l.base,l.font);}
 c.fillStyle=ink;c.fillRect(0,636,W,112);
 text(c,'FRI 17 JUL',20,695,'900 59px Arial',acid);
 text(c,'WAREHOUSE  4',378,678,'bold 23px monospace',acid);text(c,'DOORS  20:00',378,710,'bold 22px monospace',acid);
 text(c,'ONE NIGHT ONLY   /   AN ORIGINAL CONCERT PRINT',22,730,'bold 13px monospace',acid);
 return {canvas,lines};
}
function scene(c){
 const g=c.createLinearGradient(0,0,650,630);g.addColorStop(0,'#52748a');g.addColorStop(.4,'#293744');g.addColorStop(1,'#11191e');c.fillStyle=g;c.fillRect(0,0,660,640);
 // Receding masonry and lit windows behind the freestanding posting column.
 for(let row=0;row<8;row++)for(let col=0;col<13;col++){
   const x=col*56-(row%2)*28,y=row*80;
   c.fillStyle=['#354957','#35444d','#40535d','#2d404a'][(col*7+row*3)%4];c.fillRect(x,y,54,78);
 }
 c.fillStyle='#1f2c32';c.fillRect(0,195,660,165);c.fillStyle='#42515b';c.fillRect(0,195,660,8);
 for(let k=0;k<8;k++){let x=k*93-20;const g=c.createLinearGradient(x,220,x+90,333);g.addColorStop(0,k%3===0?'#cc9174':'#50616e');g.addColorStop(1,k%3===0?'#674e46':'#344551');c.fillStyle=g;c.fillRect(x,220,75,102);c.fillStyle='#26343b';c.fillRect(x+34,220,4,102);c.fillRect(x,264,75,5);}
 c.fillStyle='#263541';c.fillRect(0,430,660,210);c.strokeStyle='#43515a';c.lineWidth=2;for(let k=-2;k<10;k++)line(c,k*90,640,245+k*25,430);
 for(let k=0;k<8;k++)line(c,0,430+k*k*4,660,430+k*k*4);
 c.fillStyle='#19232acc';c.beginPath();c.ellipse(374,599,180,22,-.03,0,Math.PI*2);c.fill();
}
export function street(canvas,source,angle,surface){
 canvas.width=660;canvas.height=640;const c=canvas.getContext('2d');scene(c);
 if(surface==='window'){
 c.fillStyle='#222526';c.fillRect(135,17,390,601);c.fillStyle='#728184';c.fillRect(145,27,370,581);c.fillStyle='#3c4846';c.fillRect(150,33,360,567);
 c.drawImage(source,163,97,334,416);
 c.fillStyle='#d9e8e917';c.beginPath();c.moveTo(150,34);c.lineTo(298,34);c.lineTo(150,405);c.fill();return;
 }
 const cx=325,r=94,top=47,h=r*rad(260)*H/W;
 const metal=c.createLinearGradient(cx-r,0,cx+r,0);['#454e50','#929998','#a9ae9e','#858d87','#394547'].forEach((v,i)=>metal.addColorStop(i/4,v));
 c.fillStyle=metal;c.fillRect(cx-r,19,r*2,575);c.beginPath();c.ellipse(cx,593,r,14,0,0,Math.PI*2);c.fill();
 c.fillStyle='#222a2a';c.fillRect(cx-r-8,20,r*2+16,16);c.beginPath();c.ellipse(cx,20,r+8,13,0,0,Math.PI*2);c.fill();
 c.fillStyle='#5e6868';c.beginPath();c.ellipse(cx,17,r+7,11,0,0,Math.PI*2);c.fill();
 const sections=600;
 for(let i=0;i<sections;i++){
   const mid=(i+.5)*W/sections;if(!front(mid,angle))continue;
   const a=rad(wrapAngle(i*W/sections,angle)),b=rad(wrapAngle((i+1)*W/sections,angle)),m=(a+b)/2;
   const x=cx+r*Math.sin(a),w=Math.max(.2,r*(Math.sin(b)-Math.sin(a))+.48),curve=Math.cos(m)*11;
   c.drawImage(source,i*W/sections,0,W/sections,H,x,top+curve,w,h);
   c.fillStyle='rgba(12,18,22,'+clamp(.05+.41*(1-Math.cos(m))+.10*Math.sin(m),0,.62)+')';c.fillRect(x,top+curve,w,h);
 }
 c.strokeStyle='#626c69';c.lineWidth=2;c.beginPath();c.ellipse(cx,550,r,10,0,0,Math.PI);c.stroke();
}
