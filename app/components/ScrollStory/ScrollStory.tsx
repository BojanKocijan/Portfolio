import { useRef, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { m, useScroll, useSpring, useTransform, type MotionStyle } from 'framer-motion'
import { chapterMotion as T } from '../../motionTokens'
import { useMotionOn } from '../../MotionRoot'
import './ScrollStory.css'

export interface ScrollChapter {
  label: string
  headline: string
  text?: string
  art?: { src: string; alt: string; caption: string; position?: string; product?: boolean }
  details?: ReactNode
}

type PageProps = {
  chapter: ScrollChapter; name: string; world: string; index: number; position: number; total: number
}
type LayerMotion = { photo?: MotionStyle; number?: MotionStyle; copy?: MotionStyle }

function ChapterPage({ chapter, name, world, index, position, total, pageRef, layers = {} }: PageProps & {
  pageRef?: RefObject<HTMLElement | null>; layers?: LayerMotion
}) {
  return (
    <article ref={pageRef} className="story-page" data-story-page={index + 1} data-photo={chapter.art ? 'true' : undefined}
      aria-labelledby={`${world}-chapter-${index}`}>
      {chapter.art && (
        <figure className="story-page-art" data-product-art={chapter.art.product ? "true" : undefined}>
          <m.img src={chapter.art.src} alt={chapter.art.alt} loading="lazy"
            style={{ objectPosition: chapter.art.position ?? 'center', ...layers.photo }} />
          <figcaption>{chapter.art.caption}</figcaption>
        </figure>
      )}
      <div className="story-page-chrome">
        <span>{name}</span>
        <span>Chapter {String(position).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        <progress aria-label={`${name} case study progress`} max={total} value={position} />
      </div>
      <m.div className="story-page-number" aria-hidden="true" style={layers.number}>{String(position).padStart(2, '0')}</m.div>
      <m.div className="story-page-copy" style={layers.copy}>
        <p className="story-page-label">{chapter.label}</p>
        <h3 id={`${world}-chapter-${index}`}>{chapter.headline}</h3>
        {chapter.text && <p className="story-page-summary">{chapter.text}</p>}
        {chapter.details && <div className="story-page-details">{chapter.details}</div>}
      </m.div>
    </article>
  )
}

function MovingChapter(props: PageProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // Native position is the source of truth; only the cinematic foreground and art settle a little behind it.
  const glide = useSpring(scrollYProgress, T.spring)
  const copyY = useTransform(glide, T.progress, T.textY)
  const copyOpacity = useTransform(scrollYProgress, T.progress, T.textOpacity)
  const numberY = useTransform(glide, [0, 0.5, 1], T.numberY)
  const numberScale = useTransform(glide, [0, 0.5, 1], T.numberScale)
  const photoY = useTransform(glide, [0, 1], T.photoY)
  const productY = useTransform(glide, T.progress, T.productY)
  const productOpacity = useTransform(scrollYProgress, T.progress, T.productOpacity)
  return <ChapterPage {...props} pageRef={ref} layers={{
    photo: props.chapter.art?.product ? { y: productY, opacity: productOpacity } : { y: photoY, scale: T.photoScale },
    number: { y: numberY, scale: numberScale },
    copy: { y: copyY, opacity: copyOpacity },
  }} />
}

export function ScrollStory({ world, name, accent, chapters, offset = 0, total = chapters.length }: {
  world: string; name: string; accent: string; chapters: ScrollChapter[]; offset?: number; total?: number
}) {
  const on = useMotionOn()
  const Page = on ? MovingChapter : ChapterPage
  return (
    <div className="story-sequence" data-story-world={world} style={{ '--story-accent': accent } as CSSProperties}>
      {chapters.map((chapter, i) => <Page chapter={chapter} name={name} world={world} index={i}
        position={offset + i + 1} total={total} key={`${chapter.label}-${chapter.headline}`} />)}
    </div>
  )
}
