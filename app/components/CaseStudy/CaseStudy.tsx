import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import type { CaseStudyData } from '../../content'
import { ease } from '../../theme'
import coachCubMontage from '../../assets/coachcub-montage.jpg'
import coachCubPoster from '../../assets/coachcub-overview.jpg'
import politicalHero from '../../assets/political-multiverse.webp'
import atticBefore from '../../assets/attic-before.webp'
import atticAfter from '../../assets/attic-after.webp'
import bathroomBefore from '../../assets/bathroom-before.webp'
import bathroomShower from '../../assets/bathroom-after-bath-shower.webp'
import bathroomVanity from '../../assets/bathroom-after-bath-vanity.webp'
import { Reveal } from '../Reveal'
import {
  Arrow, Badge, Block, Chapters, Chip, Comparison, ComparisonHead, Context, Fact, Fill, Index, Levels, Line, Name, navHeight, Note, ProductFrame, Rail, Role, RoomCaption, RoomChoice, RoomChoices, RoomFrame, RoomShowcase, RoomSwitch, SceneArt, SceneHead, SceneMetric, SceneStage, SceneVisual, Section, Statuses, Step, Story, Tabs, Tagline, Track, Visit, Visual, Wide, WideSteps,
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
    <Visual $accent={accent}>
      <ProductFrame>
        <img src={coachCubPoster} alt="CoachCub player creation preview with a basketball mascot" loading="lazy" />
        <figcaption>CoachCub product preview · player identity</figcaption>
      </ProductFrame>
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
    <Visual $accent={accent}>
      <ProductFrame>
        <img src={politicalHero} alt="Illustration of two contrasting possible city futures seen by three fictional people" loading="lazy" />
        <figcaption>Original fictional scene · illustrative, not evidence</figcaption>
      </ProductFrame>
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
  type View = { src: string; title: string; alt: string }
  const rooms: Record<'bathroom' | 'attic', { caption: string; detail: string; views: View[] }> = {
    bathroom: {
      caption: 'A new bathroom',
      detail: 'Three original photographs show the conversion to a bathroom with a bath, shower and double vanity.',
      views: [
        { src: bathroomBefore, title: 'Before · Original room', alt: 'Room before conversion into the bathroom, with a window, radiator, timber ceiling and display shelves' },
        { src: bathroomShower, title: 'After · Bath and shower', alt: 'Finished bathroom with a freestanding bath, copper-toned shower fittings and wood-look floor' },
        { src: bathroomVanity, title: 'After · Bath and vanity', alt: 'Finished bathroom showing a double vanity, mirror, freestanding bath and frosted window' },
      ],
    },
    attic: {
      caption: 'A new living space',
      detail: 'Two original photographs show the attic after removal of the low ceiling, roof insulation, plaster and renewed electricity.',
      views: [
        { src: atticBefore, title: 'Before · Old attic', alt: 'Unrenovated attic with low ceiling, old carpet and unfinished partition' },
        { src: atticAfter, title: 'After · Finished attic', alt: 'Finished attic with white walls and vaulted ceiling, wood-look floor and living space' },
      ],
    },
  }
  const [room, setRoom] = useState<'bathroom' | 'attic'>('bathroom')
  const [selected, setSelected] = useState(1)
  const { caption, detail, views } = rooms[room]
  const active = views[selected]

  return (
    <RoomShowcase>
      <RoomSwitch role="group" aria-label="Choose a renovation example" $accent={accent}>
        <button type="button" aria-pressed={room === 'bathroom'} onClick={() => { setRoom('bathroom'); setSelected(1) }}>01 Bathroom</button>
        <button type="button" aria-pressed={room === 'attic'} onClick={() => { setRoom('attic'); setSelected(1) }}>02 Attic</button>
      </RoomSwitch>
      <RoomFrame>
        <img src={active.src} alt={active.alt} loading="lazy" />
        <RoomCaption>{active.title} · Original photograph</RoomCaption>
      </RoomFrame>
      <RoomChoices role="group" aria-label="Compare original renovation photographs">
        <p>{caption}</p>
        <small>{detail} Photographs show different viewpoints.</small>
        {views.map((view, i) => (
          <RoomChoice key={view.src} type="button" $accent={accent} aria-pressed={selected === i} onClick={() => setSelected(i)}>
            <img src={view.src} alt="" loading="lazy" />
            <span>{view.title}</span>
          </RoomChoice>
        ))}
      </RoomChoices>
    </RoomShowcase>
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
      <small>Illustrative · project dashboard concept</small>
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
    <Section id={study.index === '01' ? 'work' : study.id} data-chapter={chapter} data-case={study.id} $accent={accent}>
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
      <SceneStage data-scene={study.id}>
        <SceneHead>
          <Index $accent={accent}>{chapter ? (chapter === 1 ? '04 — Case study · Chapter 01' : `Chapter 0${chapter} · ${study.status === 'archived' ? 'Archived experiment' : 'Concept'}`) : `${study.index} — Case study`}</Index>
          <Name as={chapter && chapter > 1 ? 'h3' : 'h2'} id={chapter === 1 ? 'home-remodeling-title' : undefined} aria-label={chapter === 1 ? 'FrankBeam — Home Remodeling Ecosystem' : undefined} ref={nameRef}>{chapter === 1 ? <>FrankBeam<span>Home Remodeling Ecosystem</span></> : chapter === 3 ? 'FrankBeam: contractor workflow' : study.name}</Name>
          <Tagline>{chapter === 1 ? 'One remodeling journey: visual outcome, planning, delivery and payment.' : study.tagline}</Tagline>
          <Role>{chapter === 1 ? 'Room Transformations · Visual outcome · Archived umbrella vision' : study.role}</Role>
          {study.note && <Note>{study.note}</Note>}
            {chapter === 1 && <Chapters aria-label="Home remodeling chapters"><a href="#roomtransformations">01 Room Transformations</a><a href="#remodo">02 ReMoDo</a><a href="#frankbeam">03 FrankBeam</a></Chapters>}
        </SceneHead>
        {study.id === 'coachcub' ? (
          <SceneArt>
            <img src={coachCubMontage} alt="CoachCub basketball mascots celebrating as a team" loading="lazy" data-depth />
          </SceneArt>
        ) : study.id === 'politicalmultiverse' ? (
          <SceneArt>
            <img src={politicalHero} alt="Fictional contrasting city futures seen by three people" loading="lazy" data-depth />
            <figcaption>Original fictional scene · illustrative, not evidence</figcaption>
          </SceneArt>
        ) : (
          <SceneVisual>
            <VisualComponent accent={accent} />
          </SceneVisual>
        )}
        <SceneMetric>
          <Fact $accent={accent}><span className="display-echo" aria-hidden="true">{study.scale.value}</span><strong>{study.scale.value}</strong><span>{chapter === 1 ? 'Connected explorations: visual outcome, planning, contractor workflow' : study.scale.label}</span></Fact>
          {study.url && (
            <Visit $accent={accent} href={study.url} target="_blank" rel="noopener noreferrer">
              {chapter === 1 ? 'Explore the original gallery' : study.linkLabel ?? `Visit ${study.url.replace('https://', '')}`} ↗
            </Visit>
          )}
        </SceneMetric>
      </SceneStage>
      <Wide>
        <Story>
          <Block><h3>The problem</h3><p>{study.problem}</p></Block>
          <Block><h3>Why I built it</h3><p>{study.why}</p></Block>
        </Story>
        {study.id === 'coachcub' && <CoachCubVisual accent={accent} />}
        <div>
          <Block>
            <h3>{study.stepsHeading ?? 'What I designed'}</h3>
          </Block>
          <WideSteps $columns={4}>
            {study.steps.map((s) => (
              <Step key={s.title} $accent={accent}>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </Step>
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
              {study.security.items.map((s) => (
                <Step key={s.title} $accent={accent}>
                  <strong>{s.title}</strong>
                  <span>{s.text}</span>
                </Step>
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
              {study.comparison.rows.map((r) => (
                  <li key={r.before}>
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
