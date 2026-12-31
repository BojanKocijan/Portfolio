import { createGlobalStyle } from 'styled-components'
import { colors, fonts } from './theme'

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; -webkit-tap-highlight-color: transparent; }
  body {
    color-scheme: dark;
    margin: 0;
    background: ${colors.bg};
    color: ${colors.text};
    font-family: ${fonts.body};
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
    font-size: 17px;
  }
  section[id] { scroll-margin-top: 72px; }
  @media (max-width: 600px) { section[id] { scroll-margin-top: 104px; } }
  h1, h2, h3, p, figure { margin: 0; }
  h1, h2, h3 { text-wrap: balance; }
  p, li { overflow-wrap: break-word; }
  a { color: inherit; }
  ::selection { background: ${colors.accent}; color: ${colors.bg}; }
  :focus-visible { outline: 2px solid ${colors.accent}; outline-offset: 4px; }
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      @keyframes editorial-depth {
        from { transform: translate3d(0, -4%, 0) scale(1.05); }
        to { transform: translate3d(0, 4%, 0) scale(1.05); }
      }
      img[data-depth] { animation: editorial-depth linear both; animation-timeline: view(); animation-range: entry 0% exit 100%; }
    }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    img[data-depth] { animation: none !important; transform: none !important; }
    *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
  }
`
