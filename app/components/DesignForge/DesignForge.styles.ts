import styled from 'styled-components'
import { m } from 'framer-motion'
import { colors, fonts } from '../../theme'

export const Section = styled.section`
  position:relative; isolation:isolate; display:grid; align-items:center;
  padding: clamp(40px, 7vw, 85px) clamp(20px, 5vw, 72px);
  min-height:calc(100dvh - var(--portfolio-nav-offset));
  background: radial-gradient(ellipse at 85% 12%,#243149 0%, transparent 58%), repeating-linear-gradient(90deg, transparent 0 89px,#40537019 90px), #0c111a;
  border-top: 1px solid ${colors.line};
  overflow: clip;
`

export const Panel = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0;
  border: 0;
  background: transparent;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 40px;
  > * { min-width: 0; }

  @media (min-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
  }
`

export const Label = styled.p`
  font-size: 0.85rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${colors.accent};
  margin-bottom: 20px;
`

export const Title = styled.h2`
  font-family: ${fonts.headline};
  font-weight: 900;
  font-size: clamp(2.9rem, 6vw, 6rem);
  line-height: 1.08;
  letter-spacing: var(--portfolio-headline-tracking);
  @media (max-width: 390px) { font-size: clamp(2.15rem, 11vw, 2.9rem); }
`

export const Text = styled.p`
  margin-top: 20px;
  color: ${colors.muted};
  font-size: 1.1rem;
  max-width: 56ch;
`

export const Link = styled(m.a)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 14px 26px;
  border-radius: 999px;
  background: ${colors.accent};
  color: ${colors.bg};
  font-weight: 600;
  text-decoration: none;
`

export const NumbersLink = styled.a`
  display: inline-block;
  margin-top: 16px;
  color: ${colors.accent};
  font-weight: 600;
  text-underline-offset: 4px;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
`

export const CoffeeLink = styled(m.a)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 14px 26px;
  border: 1px solid ${colors.accent};
  border-radius: 999px;
  color: ${colors.accent};
  font-weight: 600;
  text-decoration: none;
`

export const Support = styled.div`
  padding-top: 40px;
  border-top: 1px solid ${colors.line};

  @media (min-width: 900px) {
    grid-column: 1 / -1;
  }
`

export const SupportTitle = styled.h3`
  font-family: ${fonts.headline};
  font-weight: 900;
  font-size: clamp(1.4rem, 2.4vw, 2rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  max-width: 30ch;
`

export const Coffee = styled.p`
  margin-top: 12px;
  color: ${colors.muted};
  font-size: 1rem;
  max-width: 64ch;
`

export const Laws = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
  counter-reset: law;
`

export const Law = styled(m.li)`
  counter-increment: law;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border-top: 1px solid ${colors.line};
  border-radius: 0;
  background: transparent;
  font-family: ${fonts.display};

  &::before {
    content: counter(law, decimal-leading-zero);
    color: ${colors.accent};
    font-size: 0.85rem;
  }
`

export const Stats = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px 32px;
  margin-top: 32px;
`

export const Stat = styled.div`
  strong {
    display: block;
    font-family: ${fonts.headline};
    font-weight: 900;
    font-size: clamp(2.4rem, 7vw, 6rem);
    line-height: 0.95;
    letter-spacing: -0.075em;
    color: ${colors.accent};
  }

  span {
    color: ${colors.muted};
    font-size: 1rem;
  }
`

export const Group = styled.div`
  & + & {
    margin-top: 28px;
  }
`

export const GroupTitle = styled.h3`
  margin-bottom: 14px;
  font-size: 0.85rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${colors.muted};
`

export const SkillChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  span {
    padding: 8px 16px;
    border: 1px solid ${colors.line};
    border-radius: 999px;
    background: ${colors.bg};
    font-size: 0.9rem;
  }
`

export const HabitChips = styled(SkillChips)`
  span {
    border-color: ${colors.accent}55;
    color: ${colors.accent};
    background: ${colors.accent}12;
  }

  span::before {
    content: '✓';
    margin-right: 8px;
  }
`
