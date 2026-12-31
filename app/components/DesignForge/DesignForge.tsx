import hook from '../../assets/charterline-hook.webp'
import workflow from '../../assets/charterline-workflow.webp'
import { projectVisual } from '../../projectVisuals'
import { designForge } from '../../content'
import { ProjectBackdrop, useProjectOverview } from '../ProjectTransitions/ProjectTransitions'
import { Reveal } from '../Reveal'
import { GlyphStack } from '../GlyphStack/GlyphStack'
import { ScrollStory } from '../ScrollStory/ScrollStory'
import { CoffeeLink, HabitChips, Label, Panel, Section, SkillChips, Stat, Title } from './DesignForge.styles'

export function DesignForge() {
  const overviewRef = useProjectOverview<HTMLElement>("charterline")
  return (
    <section id="bk-charterline">
      <Section data-scene="charterline" ref={overviewRef} tabIndex={0} aria-label="BK Charterline project overview">
        <ProjectBackdrop world="charterline" />
        <Panel>
          <Reveal>
            <Label>{designForge.label}</Label>
            <Title><GlyphStack text={`${designForge.name}: ${designForge.title}`} /></Title>
          </Reveal>
        </Panel>
      </Section>
      <ScrollStory world="charterline" name={designForge.name} accent="#b7c5ff" chapters={[
        { label: 'The problem', headline: 'A shared way to work', text: designForge.text, art: {src:hook,alt:'Published Charterline terminal example showing the human-only merge and conventional-commit safeguards',caption:'Actual BK Charterline public website · safeguards'} },
        { label: 'The framework', headline: 'A framework instead of a prompt', text: 'Start by making expectations reusable: clear laws, named agent roles and skills that travel with the work.', art: {src:projectVisual('charterline')!.art,alt:'Published framework showing laws, agent roles, skills and knowledge guides',caption:'Actual BK Charterline public website · framework'}, detailItems: designForge.stats.map(s => <Stat key={s.label}><strong>{s.value}</strong><span>{s.label}</span></Stat>) },
        { label: 'The decisions', headline: 'Agree the rules before code', text: 'The framework becomes useful when the team agrees who decides, what can change and how that change is reviewed.', detailItems: designForge.rules.map(rule => <ul key={rule}><li>{rule}</li></ul>) },
        { label: 'Product craft', headline: 'Turn the rules into craft', text: 'With the boundaries in place, reusable skills guide the practical work from research to development.', detailHeading: 'Skills', detailItems: designForge.skills.map(skill => <SkillChips key={skill}><span>{skill}</span></SkillChips>) },
        { label: 'Accountability', headline: 'Keep judgment with people', text: 'Good craft still needs accountable decisions. These habits make the review and handoff part of the same workflow.', detailHeading: 'How the work stays accountable', detailItems: designForge.habits.map(habit => <HabitChips key={habit}><span>{habit}</span></HabitChips>) },
        { label: 'The outcome', headline: 'A portable working method', text: designForge.outcome, art: {src:workflow,alt:'Published real workflow example: draft, build, independent review and human merge',caption:'Actual BK Charterline public website · reviewed change'} },
        { label: 'Support', headline: designForge.coffee.title, text: designForge.coffee.text, detailItems: [<CoffeeLink key='coffee' href={designForge.coffee.url} target='_blank' rel='noopener noreferrer'>{designForge.coffee.link}</CoffeeLink>] },
      ]} />
    </section>
  )
}
