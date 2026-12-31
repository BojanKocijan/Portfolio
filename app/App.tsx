import { ProjectTransitionProvider } from './components/ProjectTransitions/ProjectTransitions'
import { MotionRoot } from './MotionRoot'
import { caseStudies } from './content'
import { GlobalStyles } from './GlobalStyles'
import { About } from './components/About'
import { CaseStudy, RemodelingCaseStudy } from './components/CaseStudy'
import { Contact } from './components/Contact'
import { DesignForge } from './components/DesignForge'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Recognition } from './components/Recognition'
import { ScrollProgress } from './components/ScrollProgress'
import { Timeline } from './components/Timeline'

export function App() {
  return (
    <MotionRoot>
      <ProjectTransitionProvider>
      <GlobalStyles />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        {caseStudies.filter((study) => study.status === 'featured').map((study) => (
          <CaseStudy key={study.id} study={study} />
        ))}
        <DesignForge />
        <RemodelingCaseStudy studies={caseStudies.filter((study) => study.status !== 'featured')} />
        <Timeline />
        <About />
        <Recognition />
        <Contact />
      </main>
    </ProjectTransitionProvider>
    </MotionRoot>
  )
}
