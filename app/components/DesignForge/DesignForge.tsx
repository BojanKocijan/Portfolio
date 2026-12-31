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
        { label: 'The framework', headline: 'Laws, agents and skills', detailItems: designForge.stats.map(s => <Stat key={s.label}><strong>{s.value}</strong><span>{s.label}</span></Stat>) },
        { label: 'The purpose', headline: 'A shared way to work', text: designForge.text, art: {src:projectVisual('charterline')!.art,alt:'Abstract Neo Deco governance architecture',caption:'Editorial illustration · governance architecture'} },
        { label: 'The decisions', headline: 'Rules before code', detailItems: designForge.rules.map(rule => <ul key={rule}><li>{rule}</li></ul>) },
        { label: 'Product craft', headline: 'Reusable skills', detailHeading: 'Skills', detailItems: designForge.skills.map(skill => <SkillChips key={skill}><span>{skill}</span></SkillChips>) },
        { label: 'Accountability', headline: 'People retain authority', detailHeading: 'How the work stays accountable', detailItems: designForge.habits.map(habit => <HabitChips key={habit}><span>{habit}</span></HabitChips>) },
        { label: 'The outcome', headline: 'A portable working method', text: designForge.outcome },
        { label: 'Support', headline: designForge.coffee.title, text: designForge.coffee.text, detailItems: [<CoffeeLink key='coffee' href={designForge.coffee.url} target='_blank' rel='noopener noreferrer'>{designForge.coffee.link}</CoffeeLink>] },
      ]} />
    </section>
  )
}
