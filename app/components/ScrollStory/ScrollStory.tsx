import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, m, useIsPresent, usePresenceData, type Variants } from 'framer-motion'
import { chapterMotion as T } from '../../motionTokens'
import { GlyphStack } from '../GlyphStack/GlyphStack'
import { useMotionOn } from '../../MotionRoot'
import { useProjectTransition } from '../ProjectTransitions/ProjectTransitions'
import './ScrollStory.css'

export interface ScrollChapter {
  label: string
  headline: string
  text?: string
  art?: { src: string; alt: string; caption: string; position?: string; product?: boolean; screens?: boolean; companion?: { src: string; alt: string } }
  /** Individually pageable, meaningful items (not a single overflowing list). */
  detailHeading?: string
  detailItems?: ReactNode[]
}

type Unit = { key: string; text?: string; detail?: ReactNode }
type Slide = { id: string; chapter: number; from: number; to: number }
type Way = 1 | -1
type Travel = { way: Way; continuation: boolean }

/** Sentence-sized units preserve the complete original copy and make room for an additional slide. */
function unitsFor(chapter: ScrollChapter): Unit[] {
  const sentences = chapter.text?.match(/[^.!?]+[.!?]+["”’]?\s*|[^.!?]+$/g) ?? []
  // Also allow a long sentence to flow onto a second slide. No text is discarded.
  const chunks = sentences.flatMap(sentence => {
    const words = sentence.trim().split(/\s+/)
    const parts: string[] = []
    for (let at = 0; at < words.length; at += T.wordsPerUnit) parts.push(words.slice(at, at + T.wordsPerUnit).join(' '))
    return parts
  })
  return [
    ...chunks.map((text, i) => ({ key: `text-${i}`, text })),
    ...(chapter.detailItems ?? []).map((detail, i) => ({ key: `detail-${i}`, detail })),
  ]
}

function slideFor(chapter: number, from: number, to: number): Slide {
  return { id: `${chapter}:${from}:${to}`, chapter, from, to }
}
function initialSlides(units: Unit[][]) {
  return units.flatMap((items, chapter) => items.length
    ? items.map((_, at) => slideFor(chapter, at, at + 1))
    : [slideFor(chapter, 0, 0)])
}
function allSlides(units: Unit[][]) { return units.map((items, chapter) => slideFor(chapter, 0, items.length)) }

const interactive = (target: EventTarget | null) => target instanceof Element &&
  !!target.closest('a,button,input,textarea,select,[contenteditable="true"]')
const selectedText = () => Boolean(window.getSelection()?.toString())

function UnitView({ unit }: { unit: Unit }) {
  return unit.text ? <p className="story-page-summary" data-story-unit={unit.key}>{unit.text}</p>
    : <div className="story-page-details" data-story-unit={unit.key}>{unit.detail}</div>
}

type PageProps = {
  chapter: ScrollChapter; items: Unit[]; name: string; world: string; slide: Slide
  position: number; total: number; slideNumber: number; slidesTotal: number
  direction: Way; continuation: boolean; motion: boolean; previousNumber?: string; measuring?: boolean; nextLabel: string
}

const sheet: Variants = {
  enter: { opacity: 1 },
  center: { opacity: 1 },
  exit: { opacity: [1, 1, 0], transition: { duration: T.duration, times: [0, T.revealAt, 1], ease: T.ease } },
}
const copy: Variants = {
  enter: (way: Way) => ({ y: way * T.copyY, opacity: 0 }),
  center: { y: 0, opacity: 1, transition: { duration: T.duration * (1 - T.copyDelay), delay: T.duration * T.copyDelay, ease: T.ease } },
  exit: (way: Way) => ({ y: -way * T.copyY, opacity: 0, transition: { duration: T.duration * T.copyDelay, ease: T.ease } }),
}
// Text that needs more room remains one scene, rather than flying through another number.
const continuationCopy: Variants = {
  enter: (way: Way) => ({ y: way * 18, opacity: 0 }),
  center: { y: 0, opacity: 1, transition: { duration: .36, delay: .04, ease: T.ease } },
  exit: (way: Way) => ({ y: -way * 18, opacity: 0, transition: { duration: .22, ease: T.ease } }),
}
const photo: Variants = {
  enter: (way: Way) => ({ scale: way > 0 ? T.photoApproach : T.photoExit, opacity: 0 }),
  center: { scale: 1, opacity: 1, transition: { duration: T.duration, ease: T.ease, opacity: { delay: T.duration * T.groundReveal, duration: T.duration * (1 - T.groundReveal), ease: 'linear' } } },
  exit: (way: Way) => ({ scale: way > 0 ? T.photoExit : T.photoApproach, opacity: 1, transition: { duration: T.duration, ease: T.ease } }),
}
const numeral: Variants = {
  enter: (way: Way) => ({ scale: T.photoApproach, y: way * T.numberY, opacity: 0 }),
  center: { scale: 1, y: 0, opacity: 1, transition: { duration: T.duration, ease: T.ease } },
  exit: (way: Way) => ({ scale: way > 0 ? T.numberExit : T.photoApproach, y: -way * T.numberY, opacity: 0, transition: { duration: T.duration * T.revealAt, ease: T.ease } }),
}
const portal: Variants = {
  enter: { opacity: 0, scale: 1 },
  center: {
    opacity: [0, 1, 1, 0], scale: [1, 1.24, T.portalScale, T.portalScale],
    transition: { duration: T.duration, times: [0, T.portalIn, T.revealAt, 1], ease: 'linear' },
  },
  exit: { opacity: 0, transition: { duration: 0 } },
}

function ChapterPage({ chapter, items, name, world, slide, position, total, slideNumber, slidesTotal,
  direction, continuation, motion, previousNumber, measuring, nextLabel }: PageProps) {
  const present = useIsPresent()
  const number = String(position).padStart(2, '0')
  const portalImage = chapter.art ? `url("${chapter.art.src}")` : undefined
  const headingsId = measuring ? undefined : `${world}-chapter-${slide.id.replaceAll(':', '-')}`
  const state = motion && !measuring
  const presence = usePresenceData() as Travel | undefined
  const travel = presence?.way ?? direction
  const sameScene = presence?.continuation ?? continuation
  const a = (variants: Variants, keepPlane = false) => state && (!keepPlane || !sameScene) ? { variants, custom: travel, initial: previousNumber ? 'enter' : false as const, animate: 'center', exit: 'exit' } : {}
  const body = (
    <>
      {!measuring && <m.div className="story-page-ground" aria-hidden="true" {...a(photo, true)} />}
      {chapter.art && !measuring && (
        <m.figure className="story-page-art" data-product-art={chapter.art.product ? 'true' : undefined} data-screen-proof={chapter.art.screens ? 'true' : undefined} {...a(photo, true)}>
          <img src={chapter.art.src} alt={chapter.art.alt} loading="eager" style={{ objectPosition: chapter.art.position ?? 'center' }} />
          {chapter.art.companion && <img src={chapter.art.companion.src} alt={chapter.art.companion.alt} loading="eager" />}
        </m.figure>
      )}
      {chapter.art && !measuring && <m.span className="story-page-caption" {...a(copy, true)}>{chapter.art.caption}</m.span>}
      <div className="story-page-chrome">
        <span>{name}</span>
        <span>Chapter {number} / {String(total).padStart(2, '0')}</span>
        <progress aria-label={`${name} case study slide progress`} max={slidesTotal} value={slideNumber} />
        <span className="story-slide-count">Slide {slideNumber} / {slidesTotal}</span>
        <span className="story-swipe-hint" title={nextLabel} aria-hidden="true">{nextLabel} ↓</span>
      </div>
      {!measuring && <m.div className="story-page-number" aria-hidden="true" {...a(numeral, true)}><span>{chapter.art ? number : <GlyphStack text={number} />}</span></m.div>}
      {state && previousNumber && !sameScene && <m.div className="story-page-portal" data-portal aria-hidden="true"
        style={portalImage ? { '--portal-image': portalImage } as CSSProperties : undefined}
        variants={portal} initial="enter" animate="center" exit="exit"><span>{previousNumber}</span></m.div>}
      <m.div className="story-page-copy" {...a(sameScene ? continuationCopy : copy)}>
        <p className="story-page-label" data-story-fixed>{chapter.label}{slide.from > 0 ? ' · continued' : ''}</p>
        <h3 id={headingsId} data-story-fixed><GlyphStack text={chapter.headline} plain={measuring} /></h3>
        {chapter.detailHeading && <h4 className="story-detail-heading" data-story-fixed>{chapter.detailHeading}</h4>}
        {items.map(unit => <UnitView key={unit.key} unit={unit} />)}
      </m.div>
    </>
  )
  const common = {
    className: 'story-page',
    'data-story-page': slideNumber,
    'data-story-chapter': slide.chapter + 1,
    'data-photo': chapter.art ? 'true' : undefined,
    'data-screen-page': chapter.art?.screens ? 'true' : undefined,
    'aria-labelledby': headingsId,
  }
  if (measuring) return <article {...common}>{body}</article>
  return <m.article {...common} data-active={present ? 'true' : 'false'} aria-hidden={!present} inert={!present}
    {...a(sheet)}>{body}</m.article>
}

/**
 * The fixed-height deck mirrors TimeDrive's one gesture / one stop, independent copy and image planes, and cover cut.
 * The surrounding portfolio is still an ordinary page. We capture input only while this deck is in view.
 */
export function ScrollStory({ world, name, accent, chapters, offset = 0, total = chapters.length }: {
  world: string; name: string; accent: string; chapters: ScrollChapter[]; offset?: number; total?: number
}) {
  const transition = useProjectTransition()
  const motion = useMotionOn()
  const units = useMemo(() => chapters.map(unitsFor), [chapters])
  const [slides, setSlides] = useState<Slide[]>(() => initialSlides(units))
  const [index, setIndex] = useState(0)
  const [way, setWay] = useState<Way>(1)
  const [continuation, setContinuation] = useState(false)
  const [previousNumber, setPreviousNumber] = useState<string>()
  const [flow, setFlow] = useState(false)
  const deck = useRef<HTMLDivElement>(null)
  const measure = useRef<HTMLDivElement>(null)
  const busy = useRef(0)
  const engaged = useRef(false)
  const live = useRef({ index, slides, motion, flow })
  live.current = { index, slides, motion, flow }

  // Measure the exact typography at this viewport, then partition whole sentences / semantic detail items.
  // Measurement remains outside the accessibility tree. In an unusually short/zoomed viewport, expose the
  // whole story in normal page flow instead of forcing a clipped or nested scroll pane.
  useLayoutEffect(() => {
    const holder = measure.current
    const stage = deck.current
    if (!holder || !stage) return
    const paginate = () => {
      const current = live.current.slides[live.current.index]
      const pages: Slide[] = []
      let needsFlow = false
      Array.from(holder.querySelectorAll<HTMLElement>('.story-page')).forEach((page, chapter) => {
        const chrome = page.querySelector<HTMLElement>('.story-page-chrome')!
        const body = page.querySelector<HTMLElement>('.story-page-copy')!
        const labels = Array.from(body.querySelectorAll<HTMLElement>(':scope > [data-story-fixed]'))
        const atoms = Array.from(body.querySelectorAll<HTMLElement>(':scope > [data-story-unit]'))
        const css = getComputedStyle(page)
        const gap = parseFloat(getComputedStyle(body).rowGap) || 0
        const fixed = labels.reduce((sum, label) => sum + label.offsetHeight, 0) + gap * Math.max(0, labels.length - 1)
        // Mobile product proof is a real separate visual row. Reserve its minimum
        // space before dividing text, so screenshots and semantic copy cannot overlap.
        const rowGap = parseFloat(css.rowGap) || 0
        const proofSpace = page.hasAttribute('data-screen-page') && window.innerWidth <= 650 ? 100 + rowGap : 0
        const limit = page.clientHeight - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom)
          - chrome.offsetHeight - rowGap - proofSpace - T.fitTolerance
        let from = 0
        let used = fixed
        if (fixed > limit) needsFlow = true
        atoms.forEach((atom, at) => {
          const height = atom.offsetHeight + gap
          if (fixed + height > limit) needsFlow = true
          if (at > from && used + height > limit) {
            pages.push(slideFor(chapter, from, at))
            from = at
            used = fixed
          }
          used += height
        })
        pages.push(slideFor(chapter, from, atoms.length))
      })
      const next = needsFlow ? allSlides(units) : pages
      if (!next.length) return
      const nextIndex = current ? Math.max(0, next.findIndex(s => s.chapter === current.chapter && s.from <= current.from && (s.to > current.from || s.from === s.to))) : 0
      setFlow(needsFlow)
      setSlides(old => old.map(s => s.id).join('|') === next.map(s => s.id).join('|') ? old : next)
      setIndex(nextIndex)
      if (live.current.slides.map(s => s.id).join('|') !== next.map(s => s.id).join('|')) {
        setPreviousNumber(undefined)
        busy.current = 0
      }
    }
    paginate()
    const observer = new ResizeObserver(paginate)
    observer.observe(holder)
    const fontDone = () => paginate()
    document.fonts?.addEventListener('loadingdone', fontDone)
    return () => { observer.disconnect(); document.fonts?.removeEventListener('loadingdone', fontDone) }
  }, [units])

  const step = useCallback((direction: Way) => {
    const current = live.current
    const to = current.index + direction
    if (current.flow || transition.blocked() || performance.now() < busy.current) return false
    if (to < 0 || to >= current.slides.length) {
      const moved = transition.go(world, 'deck', direction)
      if (moved) engaged.current = false
      return moved
    }
    const old = current.slides[current.index]
    setPreviousNumber(String(offset + old.chapter + 1).padStart(2, '0'))
    setContinuation(old.chapter === current.slides[to].chapter)
    setWay(direction)
    busy.current = performance.now() + (current.motion ? T.duration * 1000 : T.reducedLock)
    engaged.current = true
    live.current = { ...current, index: to }
    setIndex(to)
    return true
  }, [offset, transition, world])

  useEffect(() => {
    const stage = deck.current
    if (!stage) return
    const geometry = () => {
      if (live.current.flow) return null
      const viewport = window.visualViewport
      // Browser toolbar changes resize the visual viewport, and its origin need not equal
      // the layout viewport's origin. Never capture a zoomed-in reader's native pans.
      if (viewport && Math.abs(viewport.scale - 1) > 0.01) return null
      const top = viewport?.offsetTop ?? 0
      const bottom = top + (viewport?.height ?? window.innerHeight)
      const header = document.querySelector<HTMLElement>('[data-portfolio-nav]')
      const readingTop = Math.max(top, header?.getBoundingClientRect().bottom ?? top)
      const box = stage.getBoundingClientRect()
      const available = bottom - readingTop
      if (available <= 0) return null
      return { top: readingTop, bottom, box, available, offset: box.top - readingTop }
    }
    const alignment = () => {
      const g = geometry()
      if (!g) return null
      const { top: readingTop, bottom, box, available, offset } = g
      const tolerance = Math.max(T.alignTolerance, Math.min(T.entryTolerance, available * T.entryFraction))
      const visible = Math.max(0, Math.min(box.bottom, bottom) - Math.max(box.top, readingTop))
      // Accept a nearly aligned, substantially visible deck when proximity snapping or toolbar
      // movement leaves it a little off. Do not hijack a gesture merely passing a distant deck.
      if (Math.abs(offset) > tolerance || visible < Math.min(box.height, available) - tolerance) return null
      return { offset }
    }
    const alignStage = () => {
      const position = alignment()
      if (!position) return false
      // A captured gesture settles the current deck, rather than scrolling the document
      // past it. At either boundary the caller does not capture, so ordinary page scroll wins.
      if (Math.abs(position.offset) > 1) window.scrollTo({ top: window.scrollY + position.offset, behavior: 'instant' })
      engaged.current = true
      return true
    }
    const canStep = (direction: Way) => {
      const { index, slides } = live.current
      return (direction > 0 ? index < slides.length - 1 : index > 0) || transition.can(world, 'deck', direction)
    }

    let wheelAt = -Infinity, wheelDelta = 0, wheelCaptured = false, wheelDone = false
    const wheel = (event: WheelEvent) => {
      if (!alignment() || event.ctrlKey || interactive(event.target) || selectedText()) return
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      const now = performance.now()
      const rested = now - wheelAt > T.gestureRest
      if (rested) { wheelDelta = 0; wheelDone = false; wheelCaptured = false }
      wheelAt = now
      if (wheelCaptured && wheelDone) { event.preventDefault(); return }
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientHeight : 1)
      if (!delta) return
      const direction = delta > 0 ? 1 : -1
      if (!wheelCaptured && !canStep(direction) && now >= busy.current) { engaged.current = false; return }
      if (!wheelCaptured && !alignStage()) return
      wheelCaptured = true
      event.preventDefault()
      if (now < busy.current) { wheelDone = true; return }
      wheelDelta += delta
      if (!wheelDone && Math.abs(wheelDelta) >= T.wheelThreshold) {
        wheelDone = true
        step(wheelDelta > 0 ? 1 : -1)
      }
    }

    let touch: { x: number; y: number; captured: boolean; direction?: Way } | null = null
    const start = (event: TouchEvent) => {
      if (!alignment() || event.touches.length !== 1 || interactive(event.target) || selectedText()) { touch = null; return }
      touch = { x: event.touches[0].clientX, y: event.touches[0].clientY, captured: false }
    }
    const move = (event: TouchEvent) => {
      if (!touch || event.touches.length !== 1) { touch = null; return }
      const dx = event.touches[0].clientX - touch.x
      const dy = event.touches[0].clientY - touch.y
      const primary = Math.abs(dy) >= Math.abs(dx) ? dy : dx
      if (Math.abs(primary) < T.touchIntent) return
      const direction = primary < 0 ? 1 : -1
      if (!touch.captured && !canStep(direction) && performance.now() >= busy.current) { touch = null; engaged.current = false; return }
      // If WebKit has already claimed the gesture for native scroll, do not advance
      // a slide as well. Capture the first meaningful motion while cancellation is allowed.
      if (!event.cancelable || (!touch.captured && !alignStage())) { touch = null; return }
      touch.captured = true
      touch.direction = direction
      event.preventDefault()
    }
    const end = (event: TouchEvent) => {
      const started = touch
      touch = null
      if (!started?.captured || !event.changedTouches.length) return
      const { clientX, clientY } = event.changedTouches[0]
      const dx = clientX - started.x, dy = clientY - started.y
      const primary = Math.abs(dy) >= Math.abs(dx) ? dy : dx
      if (Math.abs(primary) >= T.touchThreshold) {
        if (event.cancelable) event.preventDefault()
        step(primary < 0 ? 1 : -1)
      }
    }
    const cancel = () => { touch = null }
    // A mobile toolbar appearing/disappearing changes every earlier section's height.
    // Keep an actively entered deck aligned across this reflow, even with reduced motion
    // (where native snap is intentionally disabled). An ordinary scroll or outward
    // boundary gesture relinquishes this anchor immediately.
    const viewportSize = () => `${window.innerWidth}:${window.visualViewport?.height ?? window.innerHeight}:${window.visualViewport?.offsetTop ?? 0}`
    let lastSize = viewportSize()
    let lastScroll = window.scrollY
    let resizeFrame = 0
    const resized = () => {
      const currentSize = viewportSize()
      if (currentSize === lastSize) return
      lastSize = currentSize
      if (!engaged.current) return
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0
        if (!engaged.current) return
        const position = geometry()
        if (!position) { engaged.current = false; return }
        if (Math.abs(position.offset) > 1) window.scrollTo({ top: window.scrollY + position.offset, behavior: 'instant' })
        lastScroll = window.scrollY
      })
    }
    const scrolled = () => {
      const changed = Math.abs(window.scrollY - lastScroll) > 1
      lastScroll = window.scrollY
      if (engaged.current && changed && !resizeFrame && viewportSize() === lastSize && !alignment()) engaged.current = false
    }
    window.addEventListener('resize', resized)
    window.visualViewport?.addEventListener('resize', resized)
    window.addEventListener('scroll', scrolled, { passive: true })
    const position = (event: Event) => {
      const edge = (event as CustomEvent).detail
      const to = edge === 'last' ? live.current.slides.length - 1 : 0
      busy.current = 0
      engaged.current = false
      live.current = { ...live.current, index: to }
      setIndex(to)
      setPreviousNumber(undefined)
      setContinuation(false)
    }
    stage.addEventListener('portfolio-story-position', position)
    stage.addEventListener('wheel', wheel, { passive: false })
    stage.addEventListener('touchstart', start, { passive: true })
    stage.addEventListener('touchmove', move, { passive: false })
    stage.addEventListener('touchend', end, { passive: false })
    stage.addEventListener('touchcancel', cancel)
    return () => {
      cancelAnimationFrame(resizeFrame)
      window.removeEventListener('resize', resized)
      window.visualViewport?.removeEventListener('resize', resized)
      window.removeEventListener('scroll', scrolled)
      stage.removeEventListener('portfolio-story-position', position)
      stage.removeEventListener('wheel', wheel)
      stage.removeEventListener('touchstart', start)
      stage.removeEventListener('touchmove', move)
      stage.removeEventListener('touchend', end)
      stage.removeEventListener('touchcancel', cancel)
    }
  }, [step, transition, world])

  const active = slides[Math.min(index, slides.length - 1)]
  const page = (slide: Slide, at: number, measuring = false) => <ChapterPage key={slide.id}
    chapter={chapters[slide.chapter]} items={units[slide.chapter].slice(slide.from, slide.to)}
    name={name} world={world} slide={slide} position={offset + slide.chapter + 1} total={total}
    slideNumber={at + 1} slidesTotal={measuring ? 99 : slides.length} direction={way} continuation={!measuring && continuation} motion={motion && !flow}
    nextLabel={measuring ? 'Next: continue reading' : !slides[at + 1] ? 'Continue the journey' : slides[at + 1].chapter === slide.chapter ? 'Continue this chapter' : 'Next: ' + chapters[slides[at + 1].chapter].headline}
    previousNumber={measuring || flow ? undefined : previousNumber} measuring={measuring} />

  return (
    <div className="story-sequence" data-story-world={world} style={{ '--story-accent': accent } as CSSProperties}>
      <div ref={measure} className="story-measure" aria-hidden="true" inert>{allSlides(units).map((slide, at) => page(slide, at, true))}</div>
      <div className="story-deck" ref={deck} data-flow={flow || undefined} data-slide={index + 1} data-slide-total={slides.length}
        role="region" aria-label={`${name} case study slides`} tabIndex={flow ? undefined : 0}
        aria-describedby={flow ? undefined : `${world}-swipe-help`}
        onKeyDown={event => {
          if (event.repeat || interactive(event.target) || flow) return
          const direction = ['ArrowDown', 'ArrowRight', 'PageDown'].includes(event.key) ? 1
            : ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key) ? -1 : undefined
          if (direction) {
            if (step(direction)) event.preventDefault()
            else if (performance.now() >= busy.current) engaged.current = false
          }
        }}>
        <span className="story-sr" id={`${world}-swipe-help`}>Swipe or scroll to turn one slide. You can also use the arrow or page keys. Continue at the start or end to move between projects, or scroll outside the portfolio.</span>
        {flow ? slides.map((slide, at) => page(slide, at)) : (
          <>
            <span className="story-sr" role="status" aria-live="polite">Slide {index + 1} of {slides.length}: {active && chapters[active.chapter].headline}</span>
            <AnimatePresence initial={false} custom={{ way, continuation }}>{active && page(active, index)}</AnimatePresence>
          </>
        )}
      </div>
    </div>
  )
}
