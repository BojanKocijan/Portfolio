import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type CSSProperties } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { projectVisual, projectVisuals, projectBridge } from '../../projectVisuals'
import { chapterMotion as T, projectCut } from '../../motionTokens'
import { useMotionOn } from '../../MotionRoot'
import { ProjectLetterMask } from './ProjectLetterMask'
import './ProjectTransitions.css'

type Way = 1 | -1
type Destination = { world: string; kind: 'overview'|'deck'; edge?: 'first'|'last' }
type Cut = { id: number; target: Destination; direction: Way; chapter: boolean }
function destination(world:string, from:'overview'|'deck', direction:Way):Destination|undefined {
  const pos = projectVisuals.findIndex(p=>p.world===world)
  if (pos<0) return
  if (from==='overview') return direction>0 ? {world,kind:'deck',edge:'first'} :
    pos>0 ? {world:projectVisuals[pos-1].world,kind:'deck',edge:'last'} : undefined
  return direction<0 ? {world,kind:'overview'} :
    pos<projectVisuals.length-1 ? {world:projectVisuals[pos+1].world,kind:'overview'} : undefined
}
const noop = { can: (_world:string,_from:'overview'|'deck',_way:Way)=>false,
  go: (_world:string,_from:'overview'|'deck',_way:Way)=>false, blocked:()=>false }
const Context=createContext(noop)
export const useProjectTransition=()=>useContext(Context)
function targetElement(target:Destination) {
  return document.querySelector<HTMLElement>(target.kind==='overview' ? `[data-scene="${target.world}"]` : `[data-story-world="${target.world}"] .story-deck`)
}
function land(target:Destination) {
  const element=targetElement(target)
  if(!element) return
  if(target.kind==='deck') element.dispatchEvent(new CustomEvent('portfolio-story-position',{detail:target.edge}))
  element.scrollIntoView({behavior:'instant',block:'start'})
  element.focus({preventScroll:true})
}
export function ProjectTransitionProvider({children}:{children:ReactNode}) {
  const motion=useMotionOn()
  const [cut,setCut]=useState<Cut>()
  const pending=useRef(false), timer=useRef<number | undefined>(undefined), counter=useRef(0), lastEnd=useRef(-Infinity)
  const activeCut=useRef<Cut | undefined>(undefined)
  const blocked=useCallback(()=>pending.current||performance.now()-lastEnd.current<T.gestureRest,[])
  const motionRef=useRef(motion); motionRef.current=motion
  const can=useCallback((world:string,from:'overview'|'deck',direction:Way)=>Boolean(destination(world,from,direction)),[])
  const finish=useCallback((id:number)=>{
    const current=activeCut.current
    if(!current||current.id!==id)return
    window.clearTimeout(timer.current)
    activeCut.current=undefined
    land(current.target)
    setCut(undefined);pending.current=false;lastEnd.current=performance.now()
  },[])
  const go=useCallback((world:string,from:'overview'|'deck',direction:Way)=>{
    const target=destination(world,from,direction)
    if(!target||!targetElement(target)||blocked()) return false
    const chapter=target.world!==world
    if(!motionRef.current||!chapter) {
      land(target); lastEnd.current=performance.now(); return true
    }
    pending.current=true
    const next={id:++counter.current,target,direction,chapter}
    activeCut.current=next
    setCut(next)
    // Complete from the actual Motion zoom, so font/layout work cannot cut it
    // short. Bounded fallback prevents a stuck screen if animation is unavailable.
    timer.current=window.setTimeout(()=>finish(next.id),(projectCut.duration+1.5)*1000)
    return true
  },[blocked,finish])
  useEffect(()=>()=>{window.clearTimeout(timer.current)},[])
  useEffect(()=>{
    if(!cut) return
    const el=document.querySelector<HTMLElement>('[data-project-transition]')
    const stop=(event:Event)=>{if(event.cancelable)event.preventDefault()}
    el?.addEventListener('wheel',stop,{passive:false})
    el?.addEventListener('touchmove',stop,{passive:false})
    return ()=>{el?.removeEventListener('wheel',stop);el?.removeEventListener('touchmove',stop)}
  },[cut])
  useEffect(()=>{
    if(!motion&&cut)finish(cut.id)
  },[motion,cut,finish])
  const value=useMemo(()=>({can,go,blocked}),[can,go,blocked])
  const visual=cut&&projectVisual(cut.target.world)
  return <Context.Provider value={value}>{children}
    <AnimatePresence>{cut&&visual&&<m.div key={cut.id} className="project-cut" data-project-transition={visual.world}
      role="status" aria-live="polite" style={{'--project-ground':visual.ground,'--project-accent':visual.accent} as CSSProperties}
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,transition:{duration:.35}}} transition={{duration:.18}}>
      <m.img className="project-cut-art" src={visual.art} alt="" initial={{scale:1.08}}
        animate={{scale:1}} transition={{duration:projectCut.duration,ease:T.ease}}/>
      <ProjectLetterMask world={visual.world} title={visual.title} onComplete={()=>finish(cut.id)} />
      <m.div className="project-cut-copy" initial={{y:cut.direction*36,opacity:0}}
        animate={{y:[cut.direction*36,0,0,-cut.direction*36,-cut.direction*36],opacity:[0,1,1,0,0]}}
        transition={{duration:projectCut.duration,times:[0,.12,.34,.56,1],ease:T.ease}}>
        <p>{cut.direction>0?'Next project':'Previous project'}</p><h2>{visual.title}</h2><p>{cut.direction>0 ? projectBridge(visual.world) ?? visual.tagline : visual.tagline}</p>
      </m.div><span className="project-cut-caption">{visual.caption}</span>
    </m.div>}</AnimatePresence>
  </Context.Provider>
}
const interactive=(target:EventTarget|null)=>target instanceof Element&&!!target.closest('a,button,input,textarea,select,[contenteditable="true"]')
export function useProjectOverview<E extends HTMLElement>(world:string) {
  const ref=useRef<E>(null), transition=useProjectTransition()
  useEffect(()=>{
    const el=ref.current
    if(!el)return
    const eligible=(direction:Way)=>{
      if(!transition.can(world,'overview',direction))return false
      const vp=window.visualViewport
      if(vp&&Math.abs(vp.scale-1)>.01)return false
      const top=Math.max(vp?.offsetTop??0,document.querySelector<HTMLElement>('[data-portfolio-nav]')?.getBoundingClientRect().bottom??0)
      const bottom=(vp?.offsetTop??0)+(vp?.height??window.innerHeight)
      const box=el.getBoundingClientRect()
      const t=Math.max(T.alignTolerance,Math.min(T.entryTolerance,(bottom-top)*T.entryFraction))
      // Long covers must have been read down to their final edge; never skip content.
      return direction>0 ? Math.abs(box.bottom-bottom)<=t && box.top<=top+t : Math.abs(box.top-top)<=t&&box.bottom>=bottom-t
    }
    let at=-Infinity,delta=0,done=false
    const wheel=(e:WheelEvent)=>{
      if(e.ctrlKey||interactive(e.target)||window.getSelection()?.toString()||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
      const d:Way=e.deltaY>0?1:-1
      if(!eligible(d))return
      const now=performance.now()
      if(now-at>T.gestureRest){delta=0;done=false}
      at=now; e.preventDefault()
      if(done||transition.blocked())return
      delta+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?el.clientHeight:1)
      if(Math.abs(delta)>=T.wheelThreshold){done=true;transition.go(world,'overview',delta>0?1:-1)}
    }
    let touch:{x:number;y:number;captured:boolean}|undefined
    const start=(e:TouchEvent)=>{touch=e.touches.length===1&&!interactive(e.target)&&!window.getSelection()?.toString()?{x:e.touches[0].clientX,y:e.touches[0].clientY,captured:false}:undefined}
    const move=(e:TouchEvent)=>{
      if(!touch||e.touches.length!==1){touch=undefined;return}
      const dy=e.touches[0].clientY-touch.y,dx=e.touches[0].clientX-touch.x
      if(Math.abs(dy)<T.touchIntent||Math.abs(dx)>Math.abs(dy))return
      if(!eligible(dy<0?1:-1)||!e.cancelable){touch=undefined;return}
      touch.captured=true;e.preventDefault()
    }
    const end=(e:TouchEvent)=>{
      const s=touch;touch=undefined
      if(!s?.captured||!e.changedTouches.length)return
      const dy=e.changedTouches[0].clientY-s.y
      if(Math.abs(dy)>=T.touchThreshold){if(e.cancelable)e.preventDefault();transition.go(world,'overview',dy<0?1:-1)}
    }
    const cancel=()=>{touch=undefined}
    const key=(e:KeyboardEvent)=>{
      if(e.repeat||interactive(e.target))return
      const d=['ArrowDown','ArrowRight','PageDown'].includes(e.key)?1:['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?-1:undefined
      if(d&&eligible(d)&&transition.go(world,'overview',d))e.preventDefault()
    }
    el.addEventListener('wheel',wheel,{passive:false});el.addEventListener('touchstart',start,{passive:true});el.addEventListener('touchmove',move,{passive:false})
    el.addEventListener('touchend',end,{passive:false});el.addEventListener('touchcancel',cancel);el.addEventListener('keydown',key)
    return()=>{el.removeEventListener('wheel',wheel);el.removeEventListener('touchstart',start);el.removeEventListener('touchmove',move);el.removeEventListener('touchend',end);el.removeEventListener('touchcancel',cancel);el.removeEventListener('keydown',key)}
  },[world,transition])
  return ref
}
export function ProjectBackdrop({world}:{world:string}) {
  const visual=projectVisual(world)
  if(!visual)return null
  return <figure className="project-backdrop" style={{'--project-ground':visual.ground} as CSSProperties}><img src={visual.art} alt="" /><figcaption>{visual.caption}</figcaption></figure>
}
