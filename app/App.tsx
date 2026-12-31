import { MotionConfig } from 'framer-motion'
import { caseStudies } from './content'
import { GlobalStyles } from './GlobalStyles'
import { About } from './components/About'
import { CaseStudy } from './components/CaseStudy'
import { Contact } from './components/Contact'
import { DesignForge } from './components/DesignForge'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Recognition } from './components/Recognition'
import { ScrollProgress } from './components/ScrollProgress'
import { Timeline } from './components/Timeline'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <GlobalStyles />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        {caseStudies.filter((study) => study.status === 'featured').map((study) => (
          <CaseStudy key={study.id} study={study} />
        ))}
        <DesignForge />
        {caseStudies.filter((study) => study.status !== 'featured').map((study) => (
          <CaseStudy key={study.id} study={study} />
        ))}
        <Timeline />
        <About />
        <Recognition />
        <Contact />
      </main>
    </MotionConfig>
  )
}
