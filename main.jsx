import React,{createContext,useContext,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {createLibrary,defineComponent,Renderer,useRenderNode} from '@openuidev/react-lang';
import {z} from 'zod';
import capture from './capture.json';
import {master,street} from './art.js';
import {W,H,coverage,clamp} from './geometry.js';
import './style.css';

const Ctx=createContext(null),usePrint=()=>useContext(Ctx);
const titleProp=z.string().describe('Human-readable station title');
const readable=name=>name.replace(/([a-z])([A-Z])/g,'$1 $2');
function Sheet({title}){
 const {art,design,setDesign,offset,setOffset,layout,setLayout}=usePrint(),ref=useRef(null),drag=useRef(null);
 useLayoutEffect(()=>{const c=ref.current.getContext('2d');c.drawImage(art.canvas,0,0)},[art]);
 return <section className="station"><div className="stationhead"><b>{readable(title)}</b><span>01 / ORIGINAL</span></div>
 <div className="mat"><canvas className="sheet" width={W} height={H} ref={ref} aria-label="Flat concert poster. Drag sideways to reposition its headline." onPointerDown={e=>{drag.current={start:e.clientX,offset};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(drag.current)setOffset(clamp(Math.round(drag.current.offset+(e.clientX-drag.current.start)/e.currentTarget.clientWidth*220),-100,100))}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}/><span className="crop tl"/><span className="crop tr"/><span className="crop bl"/><span className="crop br"/></div>
 <div className="inputs"><label className="headline">Headline<input maxLength="36" value={design} onChange={e=>setDesign(e.target.value)}/></label>
 <div className="inputrow"><div><span className="label">Typeset</span><div className="seg">{['wide','stacked'].map(s=><button key={s} onClick={()=>setLayout(s)} aria-pressed={s===layout}>{s}</button>)}</div></div><label className="slide">Position <b>{offset<0?'←':offset>0?'→':'·'} {Math.abs(offset)}</b><input aria-label="Headline position" type="range" min="-100" max="100" value={offset} onChange={e=>setOffset(+e.target.value)}/></label></div></div></section>;
}
function Proof({title}){
 const {art,angle,setAngle,surface,setSurface}=usePrint(), ref=useRef(null),drag=useRef(null),visibility=coverage(art.lines,angle,surface);
 useLayoutEffect(()=>{street(ref.current,art.canvas,angle,surface)},[art,angle,surface]);
 return <section className="station"><div className="stationhead"><b>{readable(title)}</b><span>02 / IN SITU</span></div>
 <div className="street"><canvas ref={ref} width="660" height="640" aria-label="Simulated street view of the current printed poster" onPointerDown={e=>{if(surface!=='pole')return;drag.current={start:e.clientX,angle};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(drag.current)setAngle(clamp(Math.round(drag.current.angle+(e.clientX-drag.current.start)*.65),-180,180))}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}/><span className="mobile-meter" aria-live="polite">{visibility}% <small>in view</small></span><span className="viewTag"><i/> {surface==='pole'?'POSTING COLUMN':'SHOP WINDOW'}</span></div>
 <div className="inputs"><div className="inputrow"><div><span className="label">Surface</span><div className="seg"><button onClick={()=>setSurface('pole')} aria-pressed={surface==='pole'}>Pole</button><button onClick={()=>setSurface('window')} aria-pressed={surface==='window'}>Window</button></div></div><label className="slide">Approach <b>{surface==='window'?'Front':angle+'°'}</b><input type="range" aria-label="Approach angle" min="-180" max="180" value={surface==='window'?0:angle} disabled={surface==='window'} onChange={e=>setAngle(+e.target.value)}/></label></div>
 <div className="readout"><b>{visibility}%</b><div><strong>Headline span in view</strong><span>Front-facing share of the printed line widths.</span></div></div></div></section>;
}
const SheetComponent=defineComponent({name:'PrintSheet',description:'Flat sheet with typography editing tools',props:z.object({title:titleProp}),component:({props})=><Sheet {...props}/>});
const ProofComponent=defineComponent({name:'StreetProof',description:'Curved or flat surface proof and coverage',props:z.object({title:titleProp}),component:({props})=><Proof {...props}/>});
function Room({title,sheet,proof}){
 const render=useRenderNode(),[design,setDesign]=useState('Static Bloom'),[layout,setLayout]=useState('wide'),[offset,setOffset]=useState(0),[angle,setAngle]=useState(0),[surface,setSurface]=useState('pole');
 const art=useMemo(()=>master(design,layout,offset),[design,layout,offset]);
 return <Ctx.Provider value={{art,design,setDesign,layout,setLayout,offset,setOffset,angle,setAngle,surface,setSurface}}><main><nav><b><i className="icon">▥</i> SUBHARMONIC PRESS</b><span>{readable(title)} / Proofing studio</span></nav>
 <header><div><div className="label">CONCERT POSTER LAB</div><h1>Poster<span>Wrap</span></h1></div><p>Will your headline survive <em>the pole?</em><br/> Typeset it, turn the corner and see.</p></header>
 <div className="work">{render(sheet)}{render(proof)}</div><footer><span>ORIGINAL PRINT · STATIC BLOOM</span><details><summary>OpenUI source</summary><p>Recorded local {capture.model} composition. Both proofs update locally.</p><pre>{capture.program}</pre></details></footer></main></Ctx.Provider>;
}
const RootComponent=defineComponent({name:'PrintRoom',description:'Side by side print proofing studio',props:z.object({title:titleProp,sheet:SheetComponent.ref.describe('Editable print sheet'),proof:ProofComponent.ref.describe('Proof on a street surface')}),component:({props})=><Room {...props}/>});
const library=createLibrary({root:'PrintRoom',components:[RootComponent,SheetComponent,ProofComponent]});
createRoot(document.getElementById('root')).render(<Renderer library={library} response={capture.program} isStreaming={false}/>);