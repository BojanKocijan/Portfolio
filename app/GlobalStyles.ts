import { createGlobalStyle } from 'styled-components'
import { colors, fonts } from './theme'
import archivoLatin from './assets/fonts/archivo-latin.woff2'
import archivoLatinExt from './assets/fonts/archivo-latin-ext.woff2'

export const GlobalStyles = createGlobalStyle`
  /* The exact self-hosted Archivo variable face used by Political Multiverse.
     SIL OFL license is bundled next to the files; no new remote dependency. */
  @font-face {
    font-family: Archivo; font-style: normal; font-weight: 100 900;
    font-stretch: 62% 125%; font-display: swap;
    src: url('${archivoLatinExt}') format('woff2');
    unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
  }
  @font-face {
    font-family: Archivo; font-style: normal; font-weight: 100 900;
    font-stretch: 62% 125%; font-display: swap;
    src: url('${archivoLatin}') format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }

  *, *::before, *::after { box-sizing: border-box; }
  html {
    --portfolio-headline-font: ${fonts.headline};
    --portfolio-headline-tracking: -.034em;
    --portfolio-headline-word-space: .12em;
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
  h1, h2, h3 { text-wrap: balance; font-family: ${fonts.headline}; font-weight: 900; font-synthesis: none; word-spacing: var(--portfolio-headline-word-space); }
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
