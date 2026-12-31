import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { caseStudies, type CaseStudyData } from '../../content'
import { ease } from '../../theme'
import coachCubMontage from '../../assets/coachcub-montage.jpg'
import coachCubPoster from '../../assets/coachcub-overview.jpg'
import coachPlanner from '../../assets/coachcub-coach-planner.webp'
import coachGamePlan from '../../assets/coachcub-coach-game-plan.webp'
import coachGameNumbers from '../../assets/coachcub-coach-game-numbers.webp'
import playerTracker from '../../assets/coachcub-player-tracker.webp'
import parentTrainings from '../../assets/coachcub-parent-trainings.webp'
import parentGameDay from '../../assets/coachcub-parent-game-day.webp'
import playerBadges from '../../assets/coachcub-player-badges.webp'
import parentSeasonReport from '../../assets/coachcub-parent-season-report.webp'
import politicalHero from '../../assets/political-multiverse.webp'
import atticBefore from '../../assets/attic-before.webp'
import atticAfter from '../../assets/attic-after.webp'
import bathroomBefore from '../../assets/bathroom-before.webp'
import bathroomShower from '../../assets/bathroom-after-bath-shower.webp'
import bathroomVanity from '../../assets/bathroom-after-bath-vanity.webp'
import { projectVisual } from '../../projectVisuals'
import remodoDashboard from '../../assets/remodo-dashboard.webp'
import frankDashboard from '../../assets/frankbeam-demo-line-items.webp'
import frankInvoice from '../../assets/frankbeam-invoice-flow.webp'
import { ProjectBackdrop, useProjectOverview } from '../ProjectTransitions/ProjectTransitions'
import { GlyphStack } from '../GlyphStack/GlyphStack'
import { ScrollStory, type ScrollChapter } from '../ScrollStory/ScrollStory'
import {
  Badge, Chapters, Chip, Context, Fact, Fill, Index, Levels, Line, Name, navHeight, Note, ProductFrame, Rail, Role, RoomCaption, RoomChoice, RoomChoices, RoomFrame, RoomShowcase, RoomSwitch, SceneArt, SceneHead, SceneMetric, SceneStage, SceneVisual, Section, Tabs, Tagline, Track, Visit, Visual,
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
  return <Visual $accent={accent}><ProductFrame><img src={frankDashboard} alt="Actual FrankBeam demo invoice preview with illustrative line items" loading="lazy" /></ProductFrame><small>Actual FrankBeam demo · illustrative test invoice</small></Visual>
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
  const [room, setRoom] = useState<'bathroom' | 'attic'>('attic')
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
  return <Visual $accent={accent}><ProductFrame><img src={remodoDashboard} alt="Actual ReMoDo demo dashboard showing an empty sample workspace" loading="lazy" /></ProductFrame><small>Actual public demo · empty sample workspace</small></Visual>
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

const narrativeHeadlines: Record<CaseStudyData['id'], [string, string, string]> = {
  digitalai: ['Speed without losing control', 'Give designers more time to design', 'One governed workflow'],
  coachcub: ['Training had three disconnected stories', 'Start with the next training', 'Real development, not more screen time'],
  politicalmultiverse: ['Beyond fixed conclusions', 'Let people explore the consequences', 'Independent judgment, informed by evidence'],
  roomtransformations: ['A renovation is more than photographs', 'Show how the room gets there', 'Next: what happens before the result?'],
  remodo: ['Work is scattered across tools', 'One place to organise the renovation', 'Next: carry the work into payment'],
  frankbeam: ['From plan to payment, in fragments', 'Imagine the entire remodeling journey', 'A deliberate decision to move on'],
}

const journeyLabels: Record<CaseStudyData['id'], string[]> = {
  digitalai: ['01 · Foundation', '02 · Governance', '03 · Contribution', '04 · Evidence'],
  coachcub: ['01 · Plan', '02 · Court', '03 · Parents', '04 · Growth', '05 · Club beta'],
  politicalmultiverse: ['01 · History', '02 · Future', '03 · Evidence', '04 · Reflection'],
  roomtransformations: ['01 · Project', '02 · Costs', '03 · Results', '04 · Navigation'],
  remodo: ['01 · Plan', '02 · Budget', '03 · People', '04 · Tools'],
  frankbeam: ['01 · Work', '02 · Invoice', '03 · Payment', '04 · Product judgment'],
}

const coachCubProof: ScrollChapter['art'][] = [
  { src: coachPlanner, alt: 'Training planner with a sample youth session and an upcoming training', companion: { src: coachGamePlan, alt: 'Sample game plan with a starting lineup' }, caption: 'Public product preview · planning', product: true, screens: true },
  { src: playerTracker, alt: 'Sample player game-stat tracker with scoring and activity controls', companion: { src: coachGameNumbers, alt: 'Sample completed game with team and player numbers' }, caption: 'Public product preview · game activity', product: true, screens: true },
  { src: parentTrainings, alt: 'Sample parent view of upcoming trainings and practice ideas', companion: { src: parentGameDay, alt: 'Sample parent view of upcoming games and game-day details' }, caption: 'Public product preview · parent context', product: true, screens: true },
  { src: playerBadges, alt: 'CoachCub child mascot and milestone view', companion: { src: parentSeasonReport, alt: 'Sample parent season report with skills and milestones' }, caption: 'Public product preview · player progress', product: true, screens: true },
  { src: coachCubPoster, alt: 'CoachCub product overview with the app and its youth basketball identity', caption: 'CoachCub public beta · original product visual', product: true },
]

function narrativeFor(study: CaseStudyData): ScrollChapter[] {
  const [problemHeadline, purposeHeadline, outcomeHeadline] = narrativeHeadlines[study.id]
  const chapters: ScrollChapter[] = [
    { label: 'The problem', headline: problemHeadline, text: study.problem, art: study.id === 'digitalai' ? {src: projectVisual('digitalai')!.art, alt: 'Abstract geometric deployment paths', caption: 'Editorial illustration · not a product screenshot'} : study.id === 'roomtransformations' ? { src: atticBefore, alt: 'Original photograph of the unfinished attic before renovation', caption: 'Original photograph · before renovation' } : undefined },
    { label: 'The purpose', headline: purposeHeadline, text: study.why },
  ]
  study.steps.forEach((step, index) => {
    chapters.push({
      label: journeyLabels[study.id][index] ?? study.stepsHeading ?? 'Design decision',
      headline: step.title,
      text: step.text,
      art: study.id === 'coachcub'
        ? coachCubProof[index]
        : study.id === 'remodo' && index === 0
          ? { src: remodoDashboard, alt: 'Actual empty sample workspace in ReMoDo', caption: 'Actual public demo · empty sample workspace', product: true }
        : study.id === 'frankbeam' && index === 1
          ? { src: frankInvoice, alt: 'Actual FrankBeam five-step invoice creation flow', caption: 'Actual FrankBeam demo · invoice creation', product: true }
        : study.id === 'frankbeam' && index === 2
          ? { src: frankDashboard, alt: 'Actual FrankBeam demo invoice preview with illustrative line items', caption: 'Actual FrankBeam demo · illustrative test invoice', product: true }
        : study.id === 'roomtransformations' && index === 2
          ? { src: atticAfter, alt: 'Finished attic with vaulted white ceiling and living space', caption: 'Original photograph · attic transformation' }
          : study.id === 'politicalmultiverse' && index === 1
            ? { src: politicalHero, alt: 'Fictional contrasting city futures seen by three people', caption: 'Original fictional illustration · not evidence' }
            : undefined,
    })
  })
  if (study.security) chapters.push({
    label: 'Governance', headline: study.security.heading,
    detailItems: study.security.items.map(item => <dl key={item.title}><div><dt>{item.title}</dt><dd>{item.text}</dd></div></dl>),
  })
  if (study.comparison) chapters.push({
    label: 'Before and after', headline: study.comparison.heading,
    detailItems: study.comparison.rows.map(row => <ul className="story-compare" key={row.before}><li>{row.before} → {row.after}</li></ul>),
  })
  chapters.push({
    label: study.status === 'archived' ? 'The decision to stop' : 'The outcome',
    headline: outcomeHeadline,
    text: study.learning,
  })
  return chapters
}

export function CaseStudy({ study, chapter }: CaseStudyProps) {
  const overviewRef = useProjectOverview<HTMLDivElement>(study.id)
  const { accent } = study
  const story = narrativeFor(study)
  const remodeling = caseStudies.filter(item => item.status !== 'featured')
  const remodelingStories = remodeling.map(item => narrativeFor(item).length)
  const offset = chapter ? remodelingStories.slice(0, chapter - 1).reduce((a, b) => a + b, 0) : 0
  const total = chapter ? remodelingStories.reduce((a, b) => a + b, 0) : story.length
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
      <SceneStage data-scene={study.id} ref={overviewRef} tabIndex={0} aria-label={study.name + " project overview"}>
        {study.id === "digitalai" && <ProjectBackdrop world={study.id} />}
        <SceneHead>
          <Index $accent={accent}>{chapter ? (chapter === 1 ? '04 — Case study · Chapter 01' : `Chapter 0${chapter} · ${study.status === 'archived' ? 'Archived experiment' : 'Concept'}`) : `${study.index} — Case study`}</Index>
          <Name as={chapter && chapter > 1 ? 'h3' : 'h2'} id={chapter === 1 ? 'home-remodeling-title' : undefined} aria-label={chapter === 1 ? 'FrankBeam — Home Remodeling Ecosystem' : undefined} ref={nameRef}>{chapter === 1 ? <><GlyphStack text="FrankBeam" /><span className="case-subtitle"><GlyphStack text="Home Remodeling Ecosystem" /></span></> : chapter === 3 ? <><GlyphStack text='FrankBeam' /><span className='case-subtitle'><GlyphStack text='Contractor workflow' /></span></> : <GlyphStack text={study.name} />}</Name>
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
          <Fact $accent={accent}><span className="display-echo" aria-hidden="true"><GlyphStack text={study.scale.value} /></span><strong><GlyphStack text={study.scale.value} /></strong><span>{chapter === 1 ? 'Rooms in the original renovation gallery' : study.scale.label}</span></Fact>
          {study.url && (
            <Visit $accent={accent} href={study.url} target="_blank" rel="noopener noreferrer">
              {chapter === 1 ? 'Explore the original gallery' : study.linkLabel ?? `Visit ${study.url.replace('https://', '')}`} ↗
            </Visit>
          )}
        </SceneMetric>
      </SceneStage>
      <ScrollStory world={study.id} name={chapter ? `FrankBeam · ${study.name}` : study.name} accent={accent}
        chapters={story} offset={offset} total={total} />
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
