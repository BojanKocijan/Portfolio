import { createGlobalStyle } from 'styled-components'
import { colors, fonts } from './theme'

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  html {
    --portfolio-safe-top: env(safe-area-inset-top, 0px);
    --portfolio-safe-bottom: env(safe-area-inset-bottom, 0px);
    --portfolio-nav-offset: calc(57px + var(--portfolio-safe-top));
    scroll-behavior: smooth; scroll-padding-top: var(--portfolio-nav-offset);
    scroll-snap-type: y proximity;
    -webkit-text-size-adjust: 100%; -webkit-tap-highlight-color: transparent;
  }
  @media (max-width: 600px) { html { --portfolio-nav-offset: calc(89px + var(--portfolio-safe-top)); } }
  main > section:not([data-case]):not(#home-remodeling), main [data-scene] {
    scroll-snap-align: start;
    scroll-snap-stop: normal;
    min-height: calc(100svh - var(--portfolio-nav-offset));
  }
  body {
    color-scheme: dark;
    margin: 0;
    background: ${colors.bg};
    color: ${colors.text};
    font-family: ${fonts.body};
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
    overflow-x: clip; /* Unlike hidden, clip does not create an ancestor scroll container for sticky navigation. */
    font-size: 17px;
  }
  section[id] { scroll-margin-top: 0; }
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
  html[data-motion="off"] { scroll-behavior: auto; scroll-snap-type: none; }
  html[data-motion="off"] img[data-depth] { animation: none !important; transform: none !important; }
  html[data-motion="off"] *, html[data-motion="off"] *::before, html[data-motion="off"] *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; scroll-snap-type: none; }
    img[data-depth] { animation: none !important; transform: none !important; }
    *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
  }
`
