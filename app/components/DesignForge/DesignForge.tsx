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
          <Text>{designForge.text}</Text>
          <Text>{designForge.outcome}</Text>
          <Stats>
            {designForge.stats.map((s) => (
              <Stat key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </Stat>
            ))}
          </Stats>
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
              {designForge.rules.map((rule, i) => (
                <Law
                  key={rule}
                  initial={{ opacity: 0, x: 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease }}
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
