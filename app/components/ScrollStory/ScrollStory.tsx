import type { CSSProperties, ReactNode } from 'react'
import './ScrollStory.css'

export interface ScrollChapter {
  label: string
  headline: string
  text?: string
  art?: { src: string; alt: string; caption: string; position?: string; product?: boolean }
  details?: ReactNode
}

export function ScrollStory({ world, name, accent, chapters, offset = 0, total = chapters.length }: {
  world: string; name: string; accent: string; chapters: ScrollChapter[]; offset?: number; total?: number
}) {
  return (
    <div className="story-sequence" data-story-world={world} style={{ '--story-accent': accent } as CSSProperties}>
      {chapters.map((chapter, i) => (
        <article className="story-page" data-story-page={i + 1} data-photo={chapter.art ? 'true' : undefined}
          key={`${chapter.label}-${chapter.headline}`} aria-labelledby={`${world}-chapter-${i}`}>
          {chapter.art && (
            <figure className="story-page-art" data-product-art={chapter.art.product ? "true" : undefined}>
              <img src={chapter.art.src} alt={chapter.art.alt} loading="lazy"
                style={{ objectPosition: chapter.art.position ?? 'center' }} />
              <figcaption>{chapter.art.caption}</figcaption>
            </figure>
          )}
          <div className="story-page-chrome">
            <span>{name}</span>
            <span>Chapter {String(offset + i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
            <progress aria-label={`${name} case study progress`} max={total} value={offset + i + 1} />
          </div>
          <div className="story-page-number" aria-hidden="true">{String(offset + i + 1).padStart(2, '0')}</div>
          <div className="story-page-copy">
            <p className="story-page-label">{chapter.label}</p>
            <h3 id={`${world}-chapter-${i}`}>{chapter.headline}</h3>
            {chapter.text && <p className="story-page-summary">{chapter.text}</p>}
            {chapter.details && <div className="story-page-details">{chapter.details}</div>}
          </div>
        </article>
      ))}
    </div>
  )
}
