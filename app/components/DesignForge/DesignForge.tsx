import { designForge } from '../../content'
import { Reveal } from '../Reveal'
import { ScrollStory } from '../ScrollStory/ScrollStory'
import { Actions, Coffee, CoffeeLink, Group, GroupTitle, HabitChips, Label, Panel, Section, SkillChips, Stat, Stats, Support, SupportTitle, Title } from './DesignForge.styles'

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
        { label: 'The decisions', headline: 'Rules before code', details: <ul>{designForge.rules.map(rule => <li key={rule}>{rule}</li>)}</ul> },
        { label: 'Product craft', headline: 'Reusable skills', details: <Group><GroupTitle>Skills</GroupTitle><SkillChips>{designForge.skills.map(skill => <span key={skill}>{skill}</span>)}</SkillChips></Group> },
        { label: 'Accountability', headline: 'People retain authority', details: <Group><GroupTitle>How the work stays accountable</GroupTitle><HabitChips>{designForge.habits.map(habit => <span key={habit}>{habit}</span>)}</HabitChips></Group> },
        { label: 'The outcome', headline: 'A portable working method', text: designForge.outcome },
      ]} />
    </section>
  )
}
