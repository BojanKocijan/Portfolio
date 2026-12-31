import { designForge } from '../../content'
import { Reveal } from '../Reveal'
import { ScrollStory } from '../ScrollStory/ScrollStory'
import { Actions, Coffee, CoffeeLink, HabitChips, Label, Panel, Section, SkillChips, Stat, Stats, Support, SupportTitle, Title } from './DesignForge.styles'

export function DesignForge() {
  return (
    <section id="bk-charterline">
      <Section data-scene="charterline">
        <Panel>
          <Reveal>
            <Label>{designForge.label}</Label>
            <Title>{designForge.name}: {designForge.title}</Title>
            <Stats>
              {designForge.stats.map((s) => <Stat key={s.label}><strong>{s.value}</strong><span>{s.label}</span></Stat>)}
            </Stats>
          </Reveal>
          <Support>
            <SupportTitle>{designForge.coffee.title}</SupportTitle>
            <Coffee>{designForge.coffee.text}</Coffee>
            <Actions>
              <CoffeeLink href={designForge.coffee.url} target="_blank" rel="noopener noreferrer">{designForge.coffee.link}</CoffeeLink>
            </Actions>
          </Support>
        </Panel>
      </Section>
      <ScrollStory world="charterline" name={designForge.name} accent="#b7c5ff" chapters={[
        { label: 'The purpose', headline: 'A shared way to work', text: designForge.text },
        { label: 'The decisions', headline: 'Rules before code', detailItems: designForge.rules.map(rule => <ul key={rule}><li>{rule}</li></ul>) },
        { label: 'Product craft', headline: 'Reusable skills', detailHeading: 'Skills', detailItems: designForge.skills.map(skill => <SkillChips key={skill}><span>{skill}</span></SkillChips>) },
        { label: 'Accountability', headline: 'People retain authority', detailHeading: 'How the work stays accountable', detailItems: designForge.habits.map(habit => <HabitChips key={habit}><span>{habit}</span></HabitChips>) },
        { label: 'The outcome', headline: 'A portable working method', text: designForge.outcome },
      ]} />
    </section>
  )
}
