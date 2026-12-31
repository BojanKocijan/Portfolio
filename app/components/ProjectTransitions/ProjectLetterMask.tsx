import { useId, useLayoutEffect, useRef, useState } from 'react'
import { animate, m, useMotionValue } from 'framer-motion'
import { fonts } from '../../theme'
import { projectCut as T } from '../../motionTokens'

type Line = { text:string; size:number; x:number; baseline:number; ascent:number; descent:number }
type Layout = { width:number; height:number; lines:Line[]; anchor:{x:number;y:number}; zoom:number }
/** Project-specific word marks, not lookalike product logos. The accessible
 * announcement outside the decorative mask retains the exact project names. */
const words:Record<string,string[]> = {
  digitalai:['DIGITAL.AI'], coachcub:['COACH','CUB'],
  politicalmultiverse:['POLITICAL','MULTIVERSE'], charterline:['BK','CHARTERLINE'],
  roomtransformations:['ROOM','TRANSFORMATIONS'], remodo:['RE','MODO'],
  frankbeam:['FRANK','BEAM'],
}
function fitMask(world:string,title:string,width:number,height:number):Layout {
  const w=Math.max(1,width),h=Math.max(1,height)
  const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d',{willReadFrequently:true})
  const labels=words[world] ?? [title.toUpperCase()]
  if(!ctx){
    const size=Math.min(w*.8/Math.max(...labels.map(x=>x.length*.65)),h*.25)
    const lines=labels.map((text,i)=>({text,size,x:w/2,baseline:h/2+(i-(labels.length-1)/2+.35)*size,ascent:size*.78,descent:size*.04}))
    return {width:w,height:h,lines,anchor:{x:w*.4,y:h*.5},zoom:24}
  }
  const lines=labels.map(text=>{
    ctx.font=`900 100px ${fonts.headline}`
    const size=Math.min(w*.90*100/Math.max(1,ctx.measureText(text).width),h*(labels.length>1?.28:.49))
    ctx.font=`900 ${size}px ${fonts.headline}`
    const metric=ctx.measureText(text)
    return {text,size,x:w/2,baseline:0,ascent:metric.actualBoundingBoxAscent||size*.78,descent:metric.actualBoundingBoxDescent||size*.04}
  })
  const gap=h*.025
  const total=lines.reduce((sum,line)=>sum+line.ascent+line.descent,0)+gap*(lines.length-1)
  let y=(h-total)/2
  for(const line of lines){line.baseline=y+line.ascent;y+=line.ascent+line.descent+gap}

  // Find a genuine solid stroke in the actual title, not a whitespace/letter hole.
  // Max inscribed conservative radius gives the zoom required to cover the screen.
  // Use a modest raster for this one-off measurement; the visible mask is SVG.
  const q=Math.min(1,400/w,400/h)
  const cw=canvas.width=Math.ceil(w*q),ch=canvas.height=Math.ceil(h*q)
  ctx.scale(q,q);ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle='#fff'
  for(const line of lines){ctx.font=`900 ${line.size}px ${fonts.headline}`;ctx.fillText(line.text,line.x,line.baseline)}
  const data=ctx.getImageData(0,0,cw,ch).data
  const dist=new Uint16Array(cw*ch)
  for(let i=0;i<dist.length;i++) if(data[i*4+3]>242) dist[i]=60000
  for(let yy=1;yy<ch-1;yy++) for(let xx=1;xx<cw-1;xx++){
    const i=yy*cw+xx
    if(dist[i])dist[i]=Math.min(dist[i],1+Math.min(dist[i-1],dist[i-cw-1],dist[i-cw],dist[i-cw+1]))
  }
  let best=0,bx=cw/2,by=ch/2
  for(let yy=ch-2;yy>0;yy--) for(let xx=cw-2;xx>0;xx--){
    const i=yy*cw+xx
    if(dist[i])dist[i]=Math.min(dist[i],1+Math.min(dist[i+1],dist[i+cw+1],dist[i+cw],dist[i+cw-1]))
    const value=dist[i]
    if(value>best){best=value;bx=xx;by=yy}
  }
  const radius=Math.max(1,(best-2)/q)
  return {width:w,height:h,lines,anchor:{x:bx/q,y:by/q},
    zoom:Math.max(16,Math.ceil(Math.hypot(w/2,h/2)/radius*1.4))}
}

/** Same cinematic principle as Political Multiverse's ChapterCard:
 * the picture behind a multiply/knockout title, a readable hold through 60%,
 * then a fast zoom into a solid glyph until only the destination picture remains. */
export function ProjectLetterMask({world,title,onComplete}:{world:string;title:string;onComplete:()=>void}) {
  const id=useId().replace(/:/g,'')
  const svg=useRef<SVGSVGElement>(null)
  const maskGroup=useRef<SVGGElement>(null)
  const inkGroup=useRef<SVGGElement>(null)
  const [layout,setLayout]=useState(()=>fitMask(world,title,window.innerWidth,window.innerHeight))
  const progress=useMotionValue(0)
  const completed=useRef(onComplete);completed.current=onComplete
  useLayoutEffect(()=>{
    const element=svg.current
    if(!element)return
    const resize=()=>{const box=element.getBoundingClientRect();setLayout(old=>{
      if(Math.abs(old.width-box.width)<1&&Math.abs(old.height-box.height)<1)return old
      return fitMask(world,title,box.width,box.height)
    })}
    resize()
    const observer=new ResizeObserver(resize);observer.observe(element)
    return()=>observer.disconnect()
  },[world,title])
  useLayoutEffect(()=>{
    // Motion drives a real SVG transform attribute, not a CSS approximation.
    // Both mask and thin decorative ink are always in the same coordinates.
    const paint=(v:number)=>{
      const scale=v<=1?.86+.14*v:1+(layout.zoom-1)*(v-1)
      const shift=Math.max(0,v-1)
      const x=layout.anchor.x+(layout.width/2-layout.anchor.x)*shift
      const y=layout.anchor.y+(layout.height/2-layout.anchor.y)*shift
      const transform=`translate(${x} ${y}) scale(${scale}) translate(${-layout.anchor.x} ${-layout.anchor.y})`
      // Drive mask opacity from the same clock as its transform. Separate animation
      // timelines can finish out of step when the compositor is busy.
      const opacity=v<1?Math.min(1,v/.35):Math.min(1,Math.max(0,(2-v)/.18))
      svg.current?.style.setProperty('opacity',String(opacity))
      maskGroup.current?.setAttribute('transform',transform)
      inkGroup.current?.setAttribute('transform',transform)
    }
    paint(progress.get())
    return progress.on('change',paint)
  },[layout,progress])
  useLayoutEffect(()=>{
    const animation=animate(progress,[0,1,2],{duration:T.duration,times:[0,T.zoomAt,1],ease:[T.cardEase,T.zoomEase],onComplete:()=>completed.current()})
    return()=>animation.stop()
  },[progress])
  return <m.svg ref={svg} aria-hidden="true" focusable="false" className="project-cut-mask" data-project-mask={world}
    data-zoom={layout.zoom} viewBox={`0 0 ${layout.width} ${layout.height}`}
    style={{opacity:0}}>
    <defs><mask id={id} x="0" y="0" width={layout.width} height={layout.height} maskUnits="userSpaceOnUse" style={{maskType:'luminance'}}>
      <rect x="0" y="0" width={layout.width} height={layout.height} fill="white" />
      <g ref={maskGroup} data-mask-letters fill="black" fontFamily={fonts.headline} fontWeight={900} textAnchor="middle">
        {layout.lines.map((line,i)=><text key={i} x={line.x} y={line.baseline} fontSize={line.size}>{line.text}</text>)}
      </g>
    </mask></defs>
    <rect x="0" y="0" width={layout.width} height={layout.height} fill="#02050a" mask={`url(#${id})`} />
    <m.g initial={{opacity:0}} animate={{opacity:[0,.48,.48,0,0]}} transition={{duration:T.duration,times:[0,.18,.45,.60,1],ease:'linear'}}>
      <g ref={inkGroup} fill="none" stroke="var(--project-accent)" strokeWidth={1} fontFamily={fonts.headline} fontWeight={900} textAnchor="middle">
        {layout.lines.map((line,i)=><text key={i} x={line.x} y={line.baseline} fontSize={line.size}>{line.text}</text>)}
      </g>
    </m.g>
  </m.svg>
}
