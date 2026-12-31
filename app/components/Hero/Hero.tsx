import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { PointerEvent } from 'react'
import portrait from '../../assets/bojan.jpg'
import { profile } from '../../content'
import { ease } from '../../theme'
import { Content, Cta, Eyebrow, Glow, HeroArt, HeroFact, Intro, Letter, Mask, ProjectLinks, Section, Ticker, Title, Track, Word } from './Hero.styles'
import type { Point } from './Hero.types'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const [pos, setPos] = useState<Point>({ x: 500, y: -100 })

  const follow = (e: PointerEvent<HTMLElement>) => {
    if (reduceMotion) return
    const r = e.currentTarget.getBoundingClientRect()
    setPos({ x: e.clientX - r.left - 300, y: e.clientY - r.top - 300 })
  }

  const ticker = [...profile.ticker, ...profile.ticker]

  return (
    <Section id="top" onPointerMove={follow}>
      <HeroArt aria-hidden="true"><img src={portrait} alt="" data-depth /></HeroArt>
      <Glow animate={{ x: pos.x, y: pos.y }} transition={{ type: 'spring', stiffness: 40, damping: 20 }} aria-hidden="true" />
      <Content>
        <Eyebrow initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          {profile.title} · Digital.ai · Founder of CoachCub · Independent product creator
        </Eyebrow>
        <Title aria-label={profile.headline.join(' ')}>
          {profile.headline.map((word, i) => (
            <Mask key={word + i} aria-hidden="true">
              <Word
                $accent={word === 'moves'}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease }}
              >
                {Array.from(word).map((letter, j) => <Letter key={j}>{letter}</Letter>)}
              </Word>
            </Mask>
          ))}
        </Title>
        <Intro initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.8, ease }}>
          {profile.intro}
        </Intro>
        <HeroFact><strong>20</strong><span>years in UX, turning questions into useful products.</span></HeroFact>
        <Cta
          href="#work"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1, ease }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          See the work ↓
        </Cta>
        <ProjectLinks aria-label="Selected projects">
          <a href="#coachcub">CoachCub</a>
          <a href="#politicalmultiverse">Political Multiverse</a>
          <a href="#bk-charterline">BK Charterline</a>
        </ProjectLinks>
      </Content>
      <Ticker aria-hidden="true">
        <Track>
          {ticker.map((item, i) => (
            <span key={item + i}>{item}</span>
          ))}
        </Track>
      </Ticker>
    </Section>
  )
}
