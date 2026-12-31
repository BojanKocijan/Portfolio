import { designForge } from '../../content'
import { ease } from '../../theme'
import { Reveal } from '../Reveal'
import { Actions, Coffee, CoffeeLink, Group, GroupTitle, HabitChips, Label, Law, Laws, Panel, Section, SkillChips, Stat, Stats, Support, SupportTitle, Text, Title } from './DesignForge.styles'

export function DesignForge() {
  return (
    <Section id="bk-charterline">
      <Panel>
        <Reveal>
          <Label>{designForge.label}</Label>
          <Title>{designForge.name}: {designForge.title}</Title>
          <Stats>
            {designForge.stats.map((s) => (
              <Stat key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </Stat>
            ))}
          </Stats>
          <Text>{designForge.text}</Text>
          <Text>{designForge.outcome}</Text>
          <Actions>
            <CoffeeLink
              href={designForge.coffee.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              {designForge.coffee.link}
            </CoffeeLink>
          </Actions>
        </Reveal>
        <div>
          <Group>
            <GroupTitle>Rules</GroupTitle>
            <Laws>
              {designForge.rules.map((rule) => (
                <Law
                  key={rule}
                  initial={false}
                >
                  {rule}
                </Law>
              ))}
            </Laws>
          </Group>
          <Group>
            <GroupTitle>Skills</GroupTitle>
            <SkillChips>
              {designForge.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </SkillChips>
          </Group>
          <Group>
            <GroupTitle>How the work stays accountable</GroupTitle>
            <HabitChips>
              {designForge.habits.map((habit) => (
                <span key={habit}>{habit}</span>
              ))}
            </HabitChips>
          </Group>
        </div>
        <Support>
          <Reveal>
            <SupportTitle>{designForge.coffee.title}</SupportTitle>
            <Coffee>{designForge.coffee.text}</Coffee>
          </Reveal>
        </Support>
      </Panel>
    </Section>
  )
}
