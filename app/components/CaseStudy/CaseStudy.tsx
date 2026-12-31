import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, RefObject } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import type { CaseStudyData } from '../../content'
import { ease } from '../../theme'
import roomBefore from '../../assets/room-before.jpg'
import roomAfter from '../../assets/room-after.jpg'
import { Reveal } from '../Reveal'
import {
  After, Arrow, Badge, Block, Chapters, Chip, Compare, Comparison, ComparisonHead, Context, Fill, Grid, Handle, Index, Levels, Line, Name, navHeight, Note, Photo, Rail, Range, Role, Section, Statuses, Step, Tabs, Tag, Tagline, Track, Visit, Visual, Wide, WideSteps,
} from './CaseStudy.styles'
import type { CaseStudyProps } from './CaseStudy.types'

const viewport = { once: true, margin: '-60px' }

function DigitalAiVisual({ accent }: { accent: string }) {
  const stages = [
    { label: 'AI drafts the change', status: 'Automated' },
    { label: 'Rules check what ships', status: 'Governed' },
    { label: 'Team contributes back', status: 'Shared' },
  ]
  return (
    <Visual $accent={accent} aria-hidden="true">
      <small>Illustrative · AI in the design system</small>
      {stages.map((st, i) => (
        <Line
          key={st.label}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ delay: i * 0.18, duration: 0.6, ease }}
        >
          <span>{st.label}</span>
          <Chip $accent={accent}>{st.status}</Chip>
        </Line>
      ))}
      <Tabs>
        <span>Usage</span>
        <span>Contribution</span>
        <span>Impact</span>
      </Tabs>
    </Visual>
  )
}

function CoachCubVisual({ accent }: { accent: string }) {
  return (
    <Visual $accent={accent} aria-hidden="true">
      <small>Illustrative · season progress</small>
      <Levels>
        <span>Rookie</span>
        <span>Dribbler</span>
        <span>Playmaker</span>
        <span>Diploma</span>
      </Levels>
      <Track>
        <Fill
          $accent={accent}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 0.72 }}
          viewport={viewport}
          transition={{ duration: 1.6, ease }}
        />
      </Track>
      <Badge
        $accent={accent}
        initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={viewport}
        transition={{ delay: 1.2, type: 'spring', stiffness: 200, damping: 12 }}
      >
        Next: Diploma
      </Badge>
    </Visual>
  )
}

function PoliticalMultiverseVisual({ accent }: { accent: string }) {
  const stages = [
    { label: 'A historical milestone', status: 'Documented' },
    { label: 'A different decision', status: 'Explore' },
    { label: 'Possible consequences', status: 'Illustrative' },
  ]
  return (
    <Visual $accent={accent} aria-hidden="true">
      <small>Illustrative · a civic learning journey</small>
      {stages.map((stage, i) => (
        <Line
          key={stage.label}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ delay: i * 0.18, duration: 0.6, ease }}
        >
          <span>{stage.label}</span>
          <Chip $accent={accent}>{stage.status}</Chip>
        </Line>
      ))}
      <Tabs>
        <span>History</span>
        <span>Future</span>
        <span>Evidence</span>
      </Tabs>
    </Visual>
  )
}

function FrankBeamVisual({ accent }: { accent: string }) {
  const lines = [
    { label: 'ReMoDo project plan', rate: 'Plan' },
    { label: 'Tasks, costs and delivered work', rate: 'Track' },
    { label: 'FrankBeam contractor invoice', rate: 'Invoice' },
  ]
  return (
    <Visual $accent={accent} aria-hidden="true">
      <small>Archived concept · planning to payment</small>
      {lines.map((l, i) => (
        <Line
          key={l.label}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ delay: i * 0.18, duration: 0.6, ease }}
        >
          <span>{l.label}</span>
          <Chip $accent={accent}>{l.rate}</Chip>
        </Line>
      ))}
      <Statuses>
        <span>Outstanding</span>
        <span>Overdue</span>
        <span>Paid</span>
      </Statuses>
    </Visual>
  )
}

function RoomVisual({ accent }: { accent: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduceMotion = useReducedMotion()
  const [pos, setPos] = useState(50)
  const intro = useRef<{ stop: () => void } | null>(null)

  useEffect(() => {
    if (!inView || reduceMotion) return
    intro.current = animate(8, 50, { duration: 1.6, ease, onUpdate: setPos })
    return () => intro.current?.stop()
  }, [inView, reduceMotion])

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    intro.current?.stop()
    setPos(Number(e.target.value))
  }

  return (
    <Visual $accent={accent}>
      <small>House, Hilversum · 2025 · drag to compare</small>
      <Compare ref={ref}>
        <Photo
          src={roomBefore}
          alt="Living room before the renovation, with a dark leather corner sofa and a brick wall with a wood stove"
          loading="lazy"
        />
        <After animate={{ clipPath: `inset(0 0% 0 ${pos}%)` }} transition={{ duration: 0 }}>
          <Photo
            src={roomAfter}
            alt="The same living room after the renovation, with a herringbone floor, a blue corner sofa and a large window"
            loading="lazy"
          />
        </After>
        <Tag>Before</Tag>
        <Tag $right>After</Tag>
        <Range type="range" min={0} max={100} value={pos} onChange={onChange} aria-label="Compare before and after" />
        <Handle animate={{ left: `${pos}%` }} transition={{ duration: 0 }} aria-hidden="true" />
      </Compare>
      <Tabs aria-hidden="true">
        <span>Dashboard</span>
        <span>Gallery</span>
        <span>Projects</span>
      </Tabs>
    </Visual>
  )
}

function RemodoVisual({ accent }: { accent: string }) {
  const projects = [
    { label: 'Kitchen', progress: 0.8 },
    { label: 'Bathroom', progress: 0.55 },
    { label: 'Roof', progress: 0.3 },
  ]
  return (
    <Visual $accent={accent} aria-hidden="true">
      <small>Illustrative · project dashboard</small>
      {projects.map((p, i) => (
        <Line
          key={p.label}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ delay: i * 0.18, duration: 0.6, ease }}
        >
          <span>{p.label}</span>
          <Track>
            <Fill
              $accent={accent}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: p.progress }}
              viewport={viewport}
              transition={{ duration: 1.4, delay: 0.3 + i * 0.18, ease }}
            />
          </Track>
        </Line>
      ))}
      <Tabs>
        <span>Projects</span>
        <span>Invoices</span>
        <span>Workers</span>
        <span>Reports</span>
      </Tabs>
    </Visual>
  )
}

const visuals = {
  digitalai: DigitalAiVisual,
  coachcub: CoachCubVisual,
  politicalmultiverse: PoliticalMultiverseVisual,
  frankbeam: FrankBeamVisual,
  roomtransformations: RoomVisual,
  remodo: RemodoVisual,
}

function usePassed(ref: RefObject<HTMLElement | null>, offset: number) {
  const [passed, setPassed] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setPassed(!entry.isIntersecting && entry.boundingClientRect.top < offset),
      { rootMargin: `-${offset}px 0px 0px 0px` },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, offset])
  return passed
}

export function CaseStudy({ study, chapter }: CaseStudyProps) {
  const { accent } = study
  const VisualComponent = visuals[study.id]
  const nameRef = useRef<HTMLHeadingElement>(null)
  const showContext = usePassed(nameRef, navHeight)
  return (
    <Section id={study.index === '01' ? 'work' : study.id} data-chapter={chapter} $accent={accent}>
      <Rail aria-hidden="true">
        <Context
          $accent={accent}
          initial={false}
          animate={{ opacity: showContext ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <strong>{study.index} — {study.name}</strong> <span>· {study.role}</span>
        </Context>
      </Rail>
      <Grid>
        <div>
          <Reveal>
            <Index $accent={accent}>{chapter ? (chapter === 1 ? '04 — Case study · Chapter 01' : `Chapter 0${chapter} · ${study.status === 'archived' ? 'Archived experiment' : 'Concept'}`) : `${study.index} — Case study`}</Index>
            <Name as={chapter && chapter > 1 ? 'h3' : 'h2'} id={chapter === 1 ? 'home-remodeling-title' : undefined} ref={nameRef}>{chapter === 1 ? 'FrankBeam — Home Remodeling Ecosystem' : chapter === 3 ? 'FrankBeam: contractor workflow' : study.name}</Name>
            <Role>{chapter === 1 ? 'Room Transformations · Visual outcome · Archived umbrella vision' : study.role}</Role>
            {study.note && <Note>{study.note}</Note>}
            {chapter === 1 && <Chapters aria-label="Home remodeling chapters"><a href="#roomtransformations">01 Room Transformations</a><a href="#remodo">02 ReMoDo</a><a href="#frankbeam">03 FrankBeam</a></Chapters>}
            <Tagline>{chapter === 1 ? 'One remodeling journey: visual outcome, planning, delivery and payment.' : study.tagline}</Tagline>
            {study.url && (
              <Visit
                $accent={accent}
                href={study.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                {study.linkLabel ?? `Visit ${study.url.replace('https://', '')}`} ↗
              </Visit>
            )}
          </Reveal>
        </div>
        <div>
          <Reveal>
            <Block>
              <h3>The problem</h3>
              <p>{study.problem}</p>
            </Block>
            <br />
            <Block>
              <h3>Why I built it</h3>
              <p>{study.why}</p>
            </Block>
          </Reveal>
          <br />
          <Reveal>
            <VisualComponent accent={accent} />
          </Reveal>
        </div>
      </Grid>
      <Wide>
        <div>
          <Block>
            <h3>{study.stepsHeading ?? 'What I designed'}</h3>
          </Block>
          <WideSteps $columns={4}>
            {study.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <Step $accent={accent}>
                  <strong>{s.title}</strong>
                  <span>{s.text}</span>
                </Step>
              </Reveal>
            ))}
          </WideSteps>
        </div>
        <Reveal>
          <Block>
            <h3>{study.status === 'archived' ? 'Why I moved on' : 'What I learned'}</h3>
            <p>{study.learning}</p>
          </Block>
        </Reveal>
        {study.security && (
          <div>
            <Block>
              <h3>{study.security.heading}</h3>
            </Block>
            <WideSteps $columns={3}>
              {study.security.items.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.08}>
                  <Step $accent={accent}>
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </Step>
                </Reveal>
              ))}
            </WideSteps>
          </div>
        )}
        {study.comparison && (
          <div>
            <Block>
              <h3>{study.comparison.heading}</h3>
            </Block>
            <ComparisonHead $accent={accent} aria-hidden="true">
              <span>Before</span>
              <span>After</span>
            </ComparisonHead>
            <Comparison $accent={accent}>
              {study.comparison.rows.map((r, i) => (
                <Reveal key={r.before} delay={i * 0.08}>
                  <li>
                    <div>
                      <small>Before</small>
                      <span>{r.before}</span>
                    </div>
                    <Arrow $accent={accent} aria-hidden="true">→</Arrow>
                    <div>
                      <small>After</small>
                      <span>{r.after}</span>
                    </div>
                  </li>
                </Reveal>
              ))}
            </Comparison>
          </div>
        )}
      </Wide>
    </Section>
  )
}

export function RemodelingCaseStudy({ studies }: { studies: CaseStudyData[] }) {
  return (
    <section id="home-remodeling" aria-labelledby="home-remodeling-title">
      {studies.map((study, index) => <CaseStudy key={study.id} study={study} chapter={index + 1} />)}
    </section>
  )
}
