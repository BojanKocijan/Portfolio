import styled, { keyframes } from 'styled-components'
import { m } from 'framer-motion'
import { colors, fonts } from '../../theme'

const pulse = keyframes`
  50% { opacity: 0.45; }
`

export const Section = styled.section<{ $accent: string }>`
  position: relative; isolation: isolate; overflow: clip;
  padding-bottom: clamp(64px, 9vw, 130px);
  border-top: 1px solid ${colors.line};
  --case-ink: ${({ $accent }) => $accent};
  &[data-case="digitalai"] { background: #081817; }
  &[data-case="coachcub"] { background: #21130f; }
  &[data-case="politicalmultiverse"] { background: #0a101c; }
  &[data-case="roomtransformations"] { background: #1c1917; }
  &[data-case="remodo"] { background: #101b25; }
  &[data-case="frankbeam"] { background: #15141c; }
`

export const navHeight = 57
const gutter = 'clamp(20px, 5vw, 72px)'

export const Rail = styled.div`
  position: sticky; top: ${navHeight}px; z-index: 20;
  height: 0; pointer-events: none;
  @media (max-width: 600px) { display: none; }
`

export const Context = styled(m.div)<{ $accent: string }>`
  padding: 10px ${gutter}; background: #090d13e8; backdrop-filter: blur(14px);
  border-bottom: 1px solid ${colors.line}; font: 600 .95rem ${fonts.display};
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  strong { color: ${({ $accent }) => $accent}; }
  span { color: ${colors.muted}; }
`

export const SceneStage = styled.div`
  position: relative; isolation: isolate; overflow: clip;
  display: grid; align-items: center; gap: clamp(26px, 5vw, 56px);
  padding: clamp(48px, 8vw, 108px) ${gutter};
  min-height: min(760px, 80svh);
  grid-template-areas: 'head' 'visual' 'metric';

  @media (min-width: 900px) {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    grid-template-areas: 'head visual' 'metric visual';
    column-gap: clamp(40px, 7vw, 140px);
  }

  &[data-scene="digitalai"] {
    background: radial-gradient(ellipse at 75% 40%, #16463d, transparent 63%),
      repeating-linear-gradient(90deg, transparent 0 79px, #48aba312 80px);
  }

  &[data-scene="coachcub"] {
    grid-template-areas: 'head' 'art' 'metric';
    padding-bottom: 0;
    background: radial-gradient(ellipse at 75% 6%, #613217, #21130f 66%);
    @media (min-width: 900px) {
      grid-template-areas: 'head metric' 'art art';
      grid-template-columns: 2fr 1fr;
    }
  }

  &[data-scene="politicalmultiverse"] {
    min-height: max(660px, 85svh); align-items: end;
    grid-template-areas: 'head' 'metric';
    @media (min-width: 900px) {
      grid-template-areas: 'head metric'; grid-template-columns: 2fr 1fr;
    }
  }

  &[data-scene="roomtransformations"] {
    min-height: 0; grid-template-areas: 'head' 'visual' 'metric';
    @media (min-width: 900px) { grid-template-areas: 'head metric' 'visual visual'; grid-template-columns: 2fr 1fr; }
  }

  &[data-scene="remodo"] {
    background: radial-gradient(ellipse at 75%, #254459, transparent 65%),
      repeating-linear-gradient(0deg, transparent 0 49px, #8cb8d413 50px);
  }

  &[data-scene="frankbeam"] { opacity: .94; padding-block: 48px; }
  @media (min-width: 900px) {
    &[data-scene="frankbeam"], &[data-scene="remodo"] {
      min-height: calc(100dvh - var(--portfolio-nav-offset));
      padding-block: 40px;
      gap: 24px clamp(40px, 7vw, 140px);
    }
  }
`

export const SceneHead = styled.div`
  grid-area: head; min-width: 0; position: relative; z-index: 2;
  [data-scene="politicalmultiverse"] & { align-self: end; padding-top: clamp(100px, 25vh, 360px); }
  @media (min-width: 900px) { [data-scene="politicalmultiverse"] & { padding-top: 0; } }
`

export const SceneArt = styled.figure`
  grid-area: art; position: relative; overflow: clip; margin: 0;
  [data-scene="coachcub"] & {
    margin-inline: calc(-1 * ${gutter}); height: clamp(240px, 50vw, 690px);
    &::after { content: ''; position: absolute; inset: 0; background: linear-gradient(0deg, #21130fa0, transparent 20%, transparent 85%, #21130f60); }
  }

  [data-scene="politicalmultiverse"] & {
    position: absolute; inset: 0; z-index: -1;
    &::after { content: ''; position: absolute; inset: 0;
      background: linear-gradient(90deg, #081020f2, #08102099 48%, #08102012 100%),
        linear-gradient(0deg, #0a101c 0%, #0a101cc0 26%, transparent 65%);
    }
  }

  img { position: absolute; inset: -5% 0; width: 100%; height: 110%; object-fit: cover; object-position: center; }
  figcaption { position: absolute; right: ${gutter}; top: 24px; z-index: 1; background: #080e19e6; border-radius: 6px; padding: 8px 12px; color: #e9f1fb; font-size: .86rem; }
  @media (max-width: 600px) {
    [data-scene="coachcub"] & { img { object-fit: contain; inset: 0; height: 100%; } height: 56vw; min-height: 200px; }
    [data-scene="politicalmultiverse"] & { img { object-position: 54% top; height: 76%; inset: 0; } &::after { background: linear-gradient(0deg, #0a101c 14%, #0a101ce3 44%, #0a101c38 88%), linear-gradient(90deg, #0a101c66, transparent); } }
    figcaption { font-size: .78rem; right: 12px; top: 12px; max-width: 80%; }
  }
`

export const SceneVisual = styled.div`
  grid-area: visual; min-width: 0; position: relative;
  [data-scene="roomtransformations"] & { margin-inline: calc(-1 * ${gutter}); }
`

export const SceneMetric = styled.div`
  grid-area: metric; position: relative; z-index: 2;
  [data-scene="coachcub"] & { padding-block: 22px; }
  [data-scene="politicalmultiverse"] & { align-self: end; }
  @media (min-width: 900px) { [data-scene="coachcub"] &, [data-scene="politicalmultiverse"] &, [data-scene="roomtransformations"] & { justify-self: end; } }
`

export const Story = styled.div`
  display: grid; gap: 30px;
  padding: 0 0 38px; border-bottom: 1px solid ${colors.line};
  @media (min-width: 720px) { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 60px; }
`

export const Wide = styled.div`
  position: relative; max-width: 1440px;
  margin: clamp(36px, 7vw, 90px) auto 0;
  padding-inline: ${gutter}; display: grid; gap: clamp(36px, 6vw, 80px);

  [data-case="coachcub"] & > div:nth-child(2) { max-width: 900px; margin-inline: auto; }
`

export const Index = styled.p<{ $accent: string }>`
  font-family: ${fonts.display};
  color: ${({ $accent }) => $accent};
  font-weight: 600;
  margin-bottom: 16px;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`

export const Name = styled.h2`
  font-family: ${fonts.headline};
  font-weight: 900;
  font-size: clamp(3.1rem, 9.5vw, 9rem);
  line-height: 1;
  letter-spacing: var(--portfolio-headline-tracking);
  overflow-wrap: break-word;
  [data-scene="frankbeam"] & { font-size: clamp(2.8rem, 5.2vw, 6.7rem); }
  > .case-subtitle { display: block; margin-top: .18em; font-size: .45em; line-height: 1.15; letter-spacing: -.02em; }
  @media (max-width: 390px) {
    font-size: clamp(2.55rem, 11vw, 3.2rem);
    [data-scene="frankbeam"] & { font-size: clamp(2.55rem, 11vw, 3.2rem); }
  }

  @media (min-width: 960px) {
    font-size: clamp(4rem, 7.6vw, 9rem);
    [data-scene="frankbeam"] & { font-size: clamp(3.2rem, 5.2vw, 6.7rem); }
  }
`

export const Role = styled.p`
  margin-top: 16px;
  color: ${colors.muted};
`

export const Tagline = styled.p`
  margin-top: 24px;
  font-family: ${fonts.display};
  font-size: clamp(1.45rem, 2.8vw, 2.4rem);
  font-weight: 600;
  line-height: 1.35;
  max-width: 25ch;
`

export const Visit = styled(m.a)<{ $accent: string }>`
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  margin-top: 32px;
  padding: 14px 26px;
  border-radius: 999px;
  border: 1px solid ${({ $accent }) => $accent};
  background: ${({ $accent }) => $accent};
  color: #090d13;
  font-weight: 700;
  text-decoration: none;
`

export const Block = styled.div`
  h3 {
    font-size: 0.85rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${colors.muted};
    margin-bottom: 10px;
  }

  p {
    font-size: clamp(1.05rem, 1.5vw, 1.2rem);
    max-width: 65ch;
    color: ${colors.text};
  }
`

export const Steps = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 14px;
  counter-reset: step;
`

export const WideSteps = styled(Steps)<{ $columns: number }>`
  > li {
    height: 100%;
    align-content: start;
  }

  @media (min-width: 720px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1200px) {
    grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  }
`

export const Step = styled.li<{ $accent: string }>`
  counter-increment: step;
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  padding: clamp(16px, 4vw, 20px);
  border-top: 1px solid ${colors.line};
  border-radius: 0;
  background: transparent;

  &::before {
    content: counter(step, decimal-leading-zero);
    color: ${({ $accent }) => $accent};
    font-family: ${fonts.display};
    font-size: clamp(3.2rem, 6vw, 5.5rem);
    line-height: 1;
    letter-spacing: -0.08em;
    font-weight: 700;
  }

  strong {
    font-family: ${fonts.display};
    font-size: 1.1rem;
  }

  span {
    color: ${colors.muted};
  }
`

const comparisonColumns = 'minmax(0, 1fr) 40px minmax(0, 1.15fr)'

export const ComparisonHead = styled.div<{ $accent: string }>`
  display: none;

  @media (min-width: 600px) {
    display: grid;
    grid-template-columns: ${comparisonColumns};
    gap: 20px;
    padding: 0 22px 10px;
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${colors.muted};

    span:last-child {
      grid-column: 3;
      color: ${({ $accent }) => $accent};
    }
  }
`

export const Comparison = styled.ul<{ $accent: string }>`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;

  li {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
    padding: clamp(16px, 4vw, 20px);
    border: 1px solid ${colors.line};
    border-radius: 18px;
    background: ${colors.surface};
    transition: border-color 0.3s;

    @media (min-width: 600px) {
      grid-template-columns: ${comparisonColumns};
      align-items: center;
      gap: 20px;
      padding: 20px 22px;
    }
  }

  li:hover {
    border-color: ${({ $accent }) => $accent}55;
  }

  li > div {
    display: grid;
    gap: 4px;
  }

  small {
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${colors.muted};

    @media (min-width: 600px) {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
  }

  li > div:first-of-type span {
    color: ${colors.muted};
    font-size: 0.95rem;
  }

  li > div:last-of-type small {
    color: ${({ $accent }) => $accent};
  }

  li > div:last-of-type span {
    font-family: ${fonts.display};
    font-size: 1.05rem;
    font-weight: 600;
  }
`

export const Arrow = styled.span<{ $accent: string }>`
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${({ $accent }) => $accent}22;
  color: ${({ $accent }) => $accent};
  font-weight: 700;
  transform: rotate(90deg);

  @media (min-width: 600px) {
    width: 40px;
    height: 40px;
    transform: none;
  }
`

export const Visual = styled.div<{ $accent: string }>`
  padding: clamp(18px, 5vw, 28px);
  border: 1px solid ${({ $accent }) => $accent}55;
  border-radius: 24px;
  background: #121b26db;
  box-shadow: 0 24px 70px #0005;
  display: grid;
  gap: 18px;

  small {
    color: ${colors.muted};
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-size: 0.72rem;
  }
`

export const Levels = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.9rem;
  color: ${colors.muted};
`

export const Track = styled.div`
  flex: 1;
  min-width: 80px;
  height: 14px;
  border-radius: 999px;
  background: #39495b;
  overflow: hidden;
`

export const Fill = styled(m.div)<{ $accent: string }>`
  height: 100%;
  width: 100%;
  border-radius: inherit;
  background: ${({ $accent }) => $accent};
  transform-origin: 0 50%;
`

export const Badge = styled(m.div)<{ $accent: string }>`
  justify-self: start;
  padding: 10px 18px;
  border-radius: 999px;
  background: ${({ $accent }) => $accent};
  color: ${colors.bg};
  font-family: ${fonts.display};
  font-weight: 700;
`

export const Line = styled(m.div)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  background: #202c38;
  font-size: 0.95rem;
`

export const Chip = styled.span<{ $accent: string }>`
  padding: 4px 12px;
  border-radius: 999px;
  background: ${({ $accent }) => $accent}33;
  color: ${({ $accent }) => $accent};
  font-size: 0.8rem;
  font-weight: 600;
`

export const Statuses = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;

  span {
    padding: 6px 14px;
    border-radius: 999px;
    border: 1px solid ${colors.line};
    font-size: 0.8rem;
  }

  span:nth-child(2) {
    animation: ${pulse} 2s ease-in-out infinite;
    border-color: #ff919b;
    color: #ff919b;
  }

  span:nth-child(3) {
    border-color: ${colors.accent};
    color: ${colors.accent};
  }
`

export const RoomShowcase = styled.div`
  display: grid;
  min-width: 0;
  background: linear-gradient(140deg, #251d17, #171412 75%);
  border-block: 1px solid #6b5b4b;
  @media (min-width: 900px) { grid-template-columns: minmax(0, 3.2fr) minmax(0, 1fr); align-items: center; }
`

export const RoomSwitch = styled.div<{ $accent: string }>`
  grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 12px;
  padding: clamp(14px, 3vw, 26px) clamp(18px, 5vw, 72px); border-bottom: 1px solid #6b5b4b;
  button { flex: 0 1 auto; min-height: 48px; padding: 8px 18px; border: 1px solid #6b5b4b; border-radius: 2rem; background: #171412; color: #fff; font: 600 1rem ${fonts.display}; cursor: pointer; }
  button[aria-pressed="true"] { color: #171412; background: ${({ $accent }) => $accent}; border-color: ${({ $accent }) => $accent}; }
`

export const RoomFrame = styled.figure`
  position: relative; margin: 0; width: 100%; min-width: 0; min-height: 0; overflow: hidden; aspect-ratio: 4 / 3;
  background: #100e0d;
  img { display: block; width: 100%; height: 100%; object-fit: contain; }
`

export const RoomCaption = styled.figcaption`
  position: absolute; bottom: 18px; left: 18px;
  padding: 8px 14px; border-radius: 6px; background: #0c0b09ec; color: #fff;
  font-size: .9rem; font-weight: 600;
`

export const RoomChoices = styled.div`
  padding: clamp(18px, 2.4vw, 36px); min-width: 0; display: grid; align-content: center; gap: 14px;
  p { color: #f7f0e5; font: 600 clamp(1.4rem, 3vw, 2.4rem)/1.1 ${fonts.display}; letter-spacing: -.04em; }
  small { color: #d6c7bb; font-size: .9rem; }
  @media (max-width: 899px) { grid-template-columns: repeat(2, minmax(0, 1fr)); p, small { grid-column: 1 / -1; } }
`

export const RoomChoice = styled.button<{ $accent: string }>`
  display: grid; gap: 8px; min-width: 0; border: 2px solid #6b5b4b; border-radius: 8px;
  padding: 5px; background: #241e19; color: #fff; cursor: pointer; font: inherit;
  text-align: left;
  img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: contain; background: #130f0d; border-radius: 4px; }
  span { padding: 2px 6px 6px; font-size: .95rem; font-weight: 600; }
  &[aria-pressed="true"] { border-color: ${({ $accent }) => $accent}; background: #48392a; }
`

export const Tabs = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;

  span {
    padding: 6px 14px;
    border-radius: 999px;
    border: 1px solid ${colors.line};
    font-size: 0.8rem;
  }

  span:first-child {
    background: ${colors.text};
    color: ${colors.bg};
  }
`

export const Note = styled.p`
  margin-top: 8px;
  max-width: 34ch;
  color: ${colors.muted};
  font-size: 0.9rem;
  font-style: italic;
`

export const Fact = styled.div<{ $accent: string }>`
  position: relative; isolation: isolate; display: grid;
  gap: 6px;
  margin-top: 0;

  .display-echo {
    position: absolute; z-index: -1; pointer-events: none; user-select: none;
    right: -0.37em; top: -.23em; max-width: none;
    font: 900 clamp(16rem, 34vw, 36rem)/.8 ${fonts.headline};
    letter-spacing: -.105em; color: ${({ $accent }) => $accent}; opacity: .14;
    @media (max-width: 899px) { right: -.2em; }
  }

  strong {
    color: ${({ $accent }) => $accent};
    font-family: ${fonts.headline};
    font-size: clamp(7rem, 17.5vw, 17rem);
    @media (min-width: 900px) { [data-scene="frankbeam"] &, [data-scene="remodo"] & { font-size: clamp(7rem, 12vw, 17rem); } }
    font-weight: 900;
    line-height: 0.88;
    letter-spacing: -0.085em;
  }

  > span:not(.display-echo) { font-size: 1rem; color: ${colors.muted}; max-width: 28ch; }
`

export const ProductFrame = styled.figure`
  display: grid;
  gap: 8px;
  margin: 0;
  overflow: hidden;

  img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 16px;
  }

  figcaption {
    font-size: 0.9rem;
    color: ${colors.muted};
  }
`

export const Chapters = styled.nav`
  display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px;
  a { display: inline-flex; align-items: center; min-height: 44px; padding: 8px 12px; border: 1px solid ${colors.line}; border-radius: 8px; color: ${colors.text}; text-decoration: none; font-size: .9rem; font-weight: 600; }
  a:hover { border-color: ${colors.accent}; color: ${colors.accent}; }
`
