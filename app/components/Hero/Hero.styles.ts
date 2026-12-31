import styled, { css, keyframes } from 'styled-components'
import { m } from 'framer-motion'
import { colors, fonts } from '../../theme'

const scroll = keyframes`
  to { transform: translateX(-50%); }
`

export const Section = styled.section`
  position: relative;
  min-height: calc(100svh - 64px);
  background: #090d13;
  display: flex;
  flex-direction: column;
  overflow: clip;
  padding: 0 clamp(20px, 5vw, 72px);
`

export const Glow = styled(m.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(58, 105, 166, 0.16), rgba(241, 134, 64, 0.08) 45%, transparent 70%);
  filter: blur(40px);
  pointer-events: none;

  @media (max-width: 700px) {
    width: 380px;
    height: 380px;
    filter: blur(28px);
  }
`

export const Content = styled.div`
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(50px, 8vw, 92px) 0 64px;
  max-width: 1280px;
  width: 100%;
  margin: auto;
`

export const Eyebrow = styled(m.p)`
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  border: 1px solid ${colors.line};
  border-radius: 999px;
  color: ${colors.muted};
  font-size: 0.9rem;
  margin-bottom: 32px;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${colors.accent};
  }
`

export const Title = styled.h1`
  font-family: ${fonts.headline};
  font-size: clamp(3.4rem, 8vw, 8.5rem);
  font-weight: 900;
  line-height: 0.98;
  letter-spacing: var(--portfolio-headline-tracking);
  max-width: 12ch;
  @media (max-width: 390px) { font-size: clamp(2.42rem, 12.4vw, 3.4rem); max-width: 100%; }
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.25em;
`

export const Mask = styled.span`
  display: inline-block;
  overflow: hidden;
  padding: 0 0.08em 0.19em 0;
`

export const Word = styled(m.span)<{ $accent: boolean }>`
  display: inline-block;
  letter-spacing: var(--portfolio-headline-tracking);
  ${({ $accent }) =>
    $accent &&
    css`
      color: ${colors.accent};
    `}
`

export const Intro = styled(m.p)`
  max-width: min(620px, 70%);
  margin-top: 26px;
  @media (max-width: 680px) { max-width: 100%; }
  font-size: clamp(1.05rem, 2vw, 1.3rem);
  color: ${colors.muted};
`

export const Cta = styled(m.a)`
  align-self: flex-start;
  margin-top: 28px;
  padding: 16px 28px;
  min-height: 52px;
  border-radius: 999px;
  background: ${colors.accent};
  color: ${colors.bg};
  font-weight: 600;
  text-decoration: none;
`

export const Ticker = styled.div`
  position: relative;
  margin: 0 calc(-1 * clamp(20px, 5vw, 72px));
  border-block: 1px solid ${colors.line};
  overflow: hidden;
  white-space: nowrap;
`

export const Track = styled.div`
  display: inline-flex;
  width: max-content;
  animation: ${scroll} 28s linear infinite;

  span {
    padding: 18px 28px;
    font-family: ${fonts.display};
    font-size: 1.05rem;
    color: ${colors.muted};
  }

  span::after {
    content: '✦';
    margin-left: 56px;
    color: ${colors.accent};
  }
`

export const HeroFact = styled.div`
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin-top: 32px;
  color: ${colors.muted};

  strong {
    color: ${colors.text};
    font-family: ${fonts.headline};
    font-weight: 900;
    font-size: clamp(4rem, 10vw, 7.5rem);
    line-height: 0.9;
    letter-spacing: -0.07em;
  }

  span { max-width: 26ch; font-size: 1.05rem; }
`

export const ProjectLinks = styled.nav`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 24px;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 8px 14px;
    border-radius: 12px;
    border: 1px solid ${colors.line};
    background: ${colors.surface};
    color: ${colors.text};
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
  }

  a:hover { border-color: ${colors.accent}; color: ${colors.accent}; }
`

export const HeroArt = styled.div`
  position: absolute;
  overflow: clip;
  inset: 0 0 0 36%;
  pointer-events: none;
  opacity: 0.76;

  img {
    width: 100%;
    height: 110%;
    object-fit: cover;
    object-position: 70% 38%;
    filter: grayscale(1) brightness(.77);
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, #090d13 0%, #090d1388 42%, transparent 75%),
      linear-gradient(0deg, #090d13 0%, transparent 38%, #090d1340 100%);
  }

  @media (max-width: 680px) {
    inset: 0 0 auto;
    height: min(440px, 64vw);
    opacity: .43;
    &::after { background: linear-gradient(0deg, #090d13, #090d1340 80%), linear-gradient(90deg, #090d13aa, transparent); }
  }
`

export const Letter = styled.span`
  display: inline-block;
  margin-right: -0.033em;
`
