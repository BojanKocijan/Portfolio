# Project knowledge: Portfolio

## 1. Purpose
Animated personal portfolio for Bojan Kocijan, UX Manager at Digital.ai. Showcases an anonymised Digital.ai case study (AI adoption and governance in the design system), two current independent projects (CoachCub, Political Multiverse), BK Charterline (formerly Design Forge), one FrankBeam Home Remodeling Ecosystem case with three clearly anchored chapters (Room Transformations, ReMoDo and archived FrankBeam) and the career timeline from LinkedIn.

## 2. Users
Hiring managers, design leaders and peers reviewing Bojan's work.

## 3. Stack
Vite + React 19 + TypeScript, styled-components, Framer Motion. Dev port 5174 (strict).

## 4. Components
Hero, CaseStudy, Timeline, About, DesignForge, Recognition, Contact, Reveal, ScrollProgress. All in `app/components/`, four files each.

## 5. UI library
None. Custom styled-components with tokens in `app/theme.ts`.

## 6. Data layer
Mocks only: static typed content in `app/content.ts`. No backend, no database.

## 7. Decisions
- No metrics on case studies (owner decision). Do not invent numbers.
- Digital.ai work is under NDA: name the company, but never product names, customers, screens or internal data. Its visual stays abstract and it has no external link (issue #59).
- Digital.ai case study: security and before/after blocks carry no product names and no numbers. Accessibility claim covers the UX prototypes only, and the guardrail hook is not claimed for every designer's machine (issue #61).
- Owner's photo asset in `src/images/aboutMe.*` is a family photo: never use it on the public page.
- The old Gatsby 2 starter was removed with owner approval. The site no longer uses Gatsby.
- Deployed to GitHub Pages via .github/workflows/pages.yml: https://bojankocijan.github.io/Portfolio/
- Gate tier lowered via `skip gates` at owner's request (issue #38).
- Ko-fi support remains one existing plain link, "Support BK Charterline on Ko-fi", with neutral copy. No Ko-fi widget script: the owner chose against the floating button (issue #67).
- Design Forge was renamed BK Charterline (2026-10-07). The panel component is still `DesignForge`; renaming the folder is a separate refactor. Its stats were verified in its maintained site source on 31 Dec 2026: 39 laws, 9 agents, 21 skills. Update them as releases change (issue #69). The repository is currently private and its old public Pages URL returned 404; the portfolio does not link to either.

- Editorial visual system is dark-first across the entire portfolio: immersive product art, project-specific backgrounds and accents, art-deco-inspired dimensional display typography, verified oversized numbers and readable short explanations. Native scroll-view CSS parallax on decorative images only where supported, static fallback and no parallax under reduced-motion. CoachCub montage and overview poster and Political Multiverse world hero are first-party public product assets; verified 31 Dec 2026 and copied unchanged. Fictional art is visibly labelled; enterprise work uses abstract illustrations only. Room Transformations uses the two previously owner-approved authentic renovation photos in separate selectable frames rather than a misleading aligned split.
- FrankBeam was the envisioned end-to-end remodeling ecosystem; Room Transformations and ReMoDo were related explorations. The portfolio presents them as one unified case, not a claim of live product integration. Existing chapter anchors are preserved. Case studies lead with the actual problem and why Bojan chose it, the design choices, and what was learned; distinguish public beta/current development, concepts, and archived experiments. No invented outcomes or metrics. FrankBeam was the umbrella vision for remodeling, including visual outcomes, planning/work tracking and contractor invoicing/payment. Room Transformations and ReMoDo explored parts of it; no live integration claimed. It is archived, not a current founder focus: the invoicing market was crowded and Bojan redirected his limited time (issue #73).

- CoachCub narrative proof uses eight first-party feature-preview screenshots published at `coachcub.app` (source repository `sports-training-ui/public/images/features/dark/`), resized intact as local WebP files. They show sample workflows, not customer metrics. Case study stages follow preparation → real activity → parent context → player development → beta learning. Other stories link problem, decision, evidence and learning. Pagination within a chapter retains the same image and numeral rather than repeating a cinematic chapter cut.

## 8. Open questions
- None.

## 9. GitHub Issues repo
BojanKocijan/Portfolio
