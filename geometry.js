export const W=600,H=748,spread=260,rad=d=>d*Math.PI/180;
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
export function wrapAngle(pixel,angle){return (pixel/W-.5)*spread-angle;}
export function front(pixel,angle){return Math.cos(rad(wrapAngle(pixel,angle)))>1e-10;}
// Integrate visible intervals analytically, including angular wrap at either end.
export function exposed(left,right,angle,surface){
  if(surface==='window') return 1;
  const a=wrapAngle(left,angle),b=wrapAngle(right,angle);
  let length=0;
  for(let turn=-2;turn<=2;turn++){
    length+=Math.max(0,Math.min(b,90+360*turn)-Math.max(a,-90+360*turn));
  }
  return clamp(length/(b-a),0,1);
}
export function lineLayout(ctx,title,layout,offset){
 const words=title.trim().toUpperCase().split(/\s+/).filter(Boolean);
 const lines=layout==='stacked'&&words.length>1 ? [words.slice(0,Math.ceil(words.length/2)).join(' '),words.slice(Math.ceil(words.length/2)).join(' ')] : [words.join(' ')||'UNTITLED'];
 const maxWidth=layout==='stacked'?272:548;
 const font=(size)=>'900 '+size+'px Arial, sans-serif';
 ctx.font=font(100);
 const maxMeasured=Math.max(...lines.map(line=>ctx.measureText(line).width));
 const size=Math.min(layout==='stacked'?94:112,100*maxWidth/maxMeasured);
 ctx.font=font(size);
 const widths=lines.map(line=>ctx.measureText(line).width);
 const max=Math.max(...widths),center=W/2+offset/100*(W-max-24)/2;
 return lines.map((text,i)=>({text,left:center-widths[i]/2,right:center+widths[i]/2,base:133+i*size*.93,size,font:font(size)}));
}
export function coverage(lines,angle,surface){
 const area=lines.reduce((s,l)=>s+l.right-l.left,0);
 return Math.round(100*lines.reduce((s,l)=>s+(l.right-l.left)*exposed(l.left,l.right,angle,surface),0)/area);
}
