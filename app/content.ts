export interface CaseStudyData {
  id: 'digitalai' | 'coachcub' | 'politicalmultiverse' | 'frankbeam' | 'roomtransformations' | 'remodo'
  index: string
  name: string
  url?: string
  linkLabel?: string
  note?: string
  role: string
  tagline: string
  accent: string
  problem: string
  why: string
  learning: string
  status?: 'featured' | 'concept' | 'archived'
  scale: { value: string; label: string }
  stepsHeading?: string
  steps: { title: string; text: string }[]
  security?: { heading: string; items: { title: string; text: string }[] }
  comparison?: { heading: string; rows: { before: string; after: string }[] }
}

export interface TimelineEntry {
  org: string
  role: string
  period: string
  place: string
  note: string
}

export const profile = {
  name: 'Bojan Kocijan',
  title: 'UX Manager',
  linkedin: 'https://www.linkedin.com/in/bojankocijan/',
  email: 'kocijan@gmail.com',
  headline: ['Imagination,', 'unlocked.'],
  intro:
    'AI gave me the freedom to turn the ideas in my head into experiences people can actually use.',
  ticker: [
    'Design systems',
    'Governance-first AI adoption',
    'Design thinking',
    'Agile delivery',
    'Research',
    'Clean handoff',
    'Team leadership',
  ],
}

export const about = {
  lead: 'I build things so people can do more with their lives, not spend more time managing technology.',
  body: [
    'Twenty years in UX taught me that a good interface is only part of the job. I start with the problem people actually have, then work backward from the change that would matter to them.',
    'My work spans enterprise design systems, youth sport, civic learning and responsible AI. Different audiences, one principle: technology should improve the quality of human decisions, not make them on our behalf.',
    'I use prototypes to make trade-offs visible, prefer direct evidence to confident assumptions, and stop investing when a direction no longer makes sense. Design is a discipline of choosing what not to build, too.',
  ],
  pillars: [
    { title: 'Design systems', text: 'Standards and components that scale across products and teams.' },
    { title: 'Governance-first AI', text: 'Adopting AI with guardrails, so speed never costs trust.' },
    { title: 'Research to handoff', text: 'Sharper research, cleaner handoff, real outcomes.' },
  ],
}

export const caseStudies: CaseStudyData[] = [
  {
    id: 'digitalai',
    index: '01',
    name: 'Digital.ai',
    note: 'Product details are anonymised under NDA.',
    role: 'UX Manager · Enterprise software',
    status: 'featured',
    tagline: 'More speed. No loss of human control.',
    accent: '#83edd0',
    scale: { value: '01', label: 'Shared quality bar for design' },
    problem:
      'AI could accelerate design work, but producing more faster didn’t answer the harder question: who owns the result, and how do teams keep a consistent quality bar?',
    why: 'I wanted to return the repetitive work to AI while keeping design judgment with the team. The first step was to give AI the same shared design system as the designers.',
    learning: 'The result was a governed prototype workflow: shared components, review and automated quality checks. Its lesson connects the whole journey: AI adoption is a change in how people work and take responsibility, not just a tool rollout.',
    stepsHeading: 'What I led',
    steps: [
      { title: 'AI inside the design system', text: 'My team adopted AI within the design system, automating repetitive work without asking designers to abandon their established components.' },
      { title: 'Governance first', text: 'Once AI could work with our components, it needed boundaries. I built a Claude Code plugin to help designers create production-grade prototypes safely, to one quality bar.' },
      { title: 'Shaping usage and contribution', text: 'Those boundaries created a way to guide both usage and contribution: a designer could solve a problem locally and feed the improvement back into shared patterns.' },
      { title: 'Measuring the impact', text: 'With a shared workflow in place, we measure how AI changes the work in our tools. The next question is whether the evidence justifies keeping the new approach.' },
    ],
    security: {
      heading: 'Security built in',
      items: [
        { title: 'AI never ships on its own', text: 'It can’t merge its own work or commit to main. Every change goes through a branch, a review and a human merge.' },
        { title: 'No leaks', text: 'Every commit is scanned for secrets, and mock data can’t contain real personal data.' },
        { title: 'A full audit trail', text: 'Everyone works with their own credentials, so every change traces back to a person.' },
        { title: 'Safe sharing', text: 'Previews are password-protected, so customers can see a prototype without access to the code.' },
        { title: 'Extra checks on risky changes', text: 'People approve the plan before code is written, and an independent AI reviewer checks the result. Weakening a test is blocked unless the commit explains why.' },
      ],
    },
    comparison: {
      heading: 'What improved',
      rows: [
        { before: 'Static Figma handoffs', after: 'Coded prototypes built from real design-system components' },
        { before: 'Accessibility checked by hand, if at all', after: 'Automated accessibility checks on every pull request in the UX prototypes' },
        { before: 'Each designer fixed the same bug separately', after: 'Shared patterns: a fix in one product is suggested in all of them' },
        { before: 'Design-system gaps found late by developers', after: 'Gaps fixed upstream in the design system, linked to the work tracker' },
        { before: 'Heavy AI sessions', after: 'Lighter AI sessions, at a fraction of the startup cost' },
      ],
    },
  },
  {
    id: 'coachcub',
    index: '02',
    name: 'CoachCub',
    url: 'https://coachcub.app',
    linkLabel: 'Explore CoachCub',
    role: 'Founder · Product & UX',
    status: 'featured',
    note: 'Public beta · Youth basketball first',
    tagline: 'Help children grow through sport.',
    accent: '#ff9d55',
    scale: { value: '03', label: 'Connected roles: coach, child, parent' },
    problem:
      'A volunteer coach plans a training, a parent sees only fragments of it, and a child wants to feel successful. These are parts of one experience, but the tools around them are often disconnected.',
    why: 'As a youth basketball coach, I wanted to make real training the centre of one shared journey. Every product decision should make the next session more meaningful for the people around the child.',
    stepsHeading: 'From training to development',
    steps: [
      { title: 'Prepare the next training', text: 'Start where the coach starts: age-appropriate exercises and session templates. Adapt the plan to the team so the next training has a practical purpose.' },
      { title: 'Carry the plan onto the court', text: 'The plan gives coaches a starting point for real training and games. Record the activity and game numbers in context, rather than managing progress in a separate system.' },
      { title: 'Give parents useful context', text: 'What happens on the court should not disappear when training ends. Invited parents can see sessions, game-day information and what to practise together.' },
      { title: 'Let children feel progress', text: 'The mascot makes development meaningful to the child, while the parent can follow skills and milestones. Leo’s story grows with the player and is designed to encourage real practice, not more screen time.' },
      { title: 'Learn with clubs first', text: 'The connected experience is now a public youth-basketball beta. Learning alongside youth teams comes before broader sports or commercial adoption.' },
    ],
    learning: 'The working beta connects the coach’s plan, the child’s real practice and parent participation in one journey. Success is the quality of real training and whether coaches return, not downloads or time in the app.',
  },
  {
    id: 'politicalmultiverse',
    index: '03',
    name: 'Political Multiverse',
    url: 'https://political-multiverse.com/',
    linkLabel: 'Explore Political Multiverse',
    role: 'Independent creator · Product & UX',
    status: 'featured',
    note: 'Multiverse in Politics / Dva puta, jedna odluka · Active development',
    tagline: 'What if we had chosen differently?',
    accent: '#9fc5ff',
    scale: { value: '06', label: 'Historical country journeys' },
    problem:
      'Political debates often begin with a conclusion. When facts, alternative possibilities and predictions blend together, it is hard to understand how decisions change daily life.',
    why: 'I wanted civic learning to invite independent judgment, not tell a reader what to believe. That meant starting with a documented moment and letting the reader explore what a decision might change.',
    stepsHeading: 'Turning information into an experience',
    steps: [
      { title: 'Make history interactive', text: 'A documented historical moment becomes a starting point for branching scenarios. The reader follows meaningful choices and their consequences for people, rather than memorising dates.' },
      { title: 'Explore possible futures', text: 'That same way of examining consequences carries into fictional futures. Institutions, work and technology become trade-offs the reader can weigh, rather than a predetermined prediction.' },
      { title: 'Separate evidence from imagination', text: 'Exploring alternatives is useful only if their status is clear. Documented claims link to sources; alternatives and future scenarios are explicitly illustrative, not facts or predictions.' },
      { title: 'Keep reflection independent', text: 'After following a story, the reader can reflect on their values with the civic compass. The Litmus Paper reconnects real documented actions and commitments to accountability.' },
    ],
    learning: 'The public web project connects choices, reflection and evidence in Serbian and English. Its goal is informed reasoning, never electoral advice, political profiling or a claim to predict reality.',
  },
  {
    id: 'roomtransformations',
    index: '04',
    name: 'Room Transformations',
    url: 'https://room-transformations-321fcdf4.base44.app/Gallery?project=697738c5b2dc91697e1d30d7',
    linkLabel: 'Open the prototype',
    role: 'Concept · Product & UX',
    status: 'concept',
    note: 'Exploratory prototype',
    tagline: 'Every room has a before and after.',
    accent: '#d6c4a4',
    scale: { value: '11', label: 'Rooms in the original renovation gallery' },
    problem:
      'A renovation is a collection of budgets, decisions, rooms and photos. When those are scattered, it is hard to understand what changed, what remains, and where the money went.',
    why: 'FrankBeam’s original vision was an end-to-end home-remodeling ecosystem. Room Transformations explored one part of that vision: make the before-and-after outcome visible, while retaining the decisions and costs behind it.',
    stepsHeading: 'What I explored',
    steps: [
      { title: 'One home for the project', text: 'The first design decision was to bring renovation tasks and decisions into one project, rather than make the homeowner reconstruct the story from scattered notes.' },
      { title: 'Budget in view', text: 'Once the work has context, its cost needs context too. Tracking costs alongside the tasks later informed the separate FrankBeam invoicing experiment.' },
      { title: 'Before-and-after gallery', text: 'The work and costs lead to an outcome people can see. Each room tells its transformation through original photographs, from the starting point to the finished result.' },
      { title: 'Keep navigation simple', text: 'Dashboard, Projects and Gallery keep that journey legible: understand the project, find the work and see the room change.' },
    ],
    learning: 'The real bathroom and attic photographs give the prototype a visual anchor. The next exploration asks what happens before that finished room exists: how to plan the work, budget and people in ReMoDo.',
  },
  {
    id: 'remodo',
    index: '05',
    name: 'ReMoDo',
    url: 'https://remodo.base44.app/Dashboard',
    linkLabel: 'Open the demo (choose View Demo)',
    note: 'Exploratory prototype · ReMoDo is a working name.',
    role: 'Concept · Product & UX',
    status: 'concept',
    tagline: 'Less administration. More time on the job.',
    accent: '#83c6e8',
    scale: { value: '01', label: 'Connected project workspace concept' },
    problem:
      'Renovation work involves projects, clients, contractors, budgets, materials and invoices. Switching between these records can hide the next decision and create extra administration.',
    why: 'Room Transformations made the outcome visible. ReMoDo explored the preceding planning layer of the FrankBeam vision: organise decisions, costs and work, and connect them to the people doing the job.',
    stepsHeading: 'What I explored',
    steps: [
      { title: 'Projects in one place', text: 'Start with a project and its tasks. A clear dashboard aims to make the next action visible without reconstructing the plan in several tools.' },
      { title: 'Clients and invoicing', text: 'A decision on the plan creates a financial consequence. Keep invoices and budgets connected to the specific client and project they belong to.' },
      { title: 'Contractors and workers', text: 'The same project also needs people to turn a plan into work. Organise contractors and workers alongside the job, not in an unrelated directory.' },
      { title: 'Tools for the job', text: 'Give those people relevant tools at the point of need: material calculations, subsidies, reports and support explored in the context of their work.' },
    ],
    learning: 'ReMoDo links the visual renovation story with planning, people and budgets. The next exploration follows work delivered into invoicing and payment. These are related concepts, not a claim of live technical integration.',
  },
  {
    id: 'frankbeam',
    index: '06',
    name: 'FrankBeam',
    role: 'Archived experiment · Product & UX',
    status: 'archived',
    note: 'No longer in active development',
    tagline: 'Connect the renovation plan to the work and the invoice.',
    accent: '#b7a2fa',
    scale: { value: '05', label: 'Steps in the demo invoice creation flow' },
    problem:
      'Renovation contractors have to plan projects, track work and costs, and invoice customers. Those activities often live in separate tools despite being part of the same job.',
    why: 'I envisioned a home-remodeling ecosystem from visual outcomes through project planning, costs, contractor work and payment. Room Transformations and ReMoDo explored earlier parts of the journey; one FrankBeam iteration narrowed in on mobile invoicing.',
    stepsHeading: 'What the experiment taught me',
    steps: [
      { title: 'Connect planning and execution', text: 'Start where ReMoDo’s planning concept leaves off: connect project tasks and costs with the work a contractor has actually delivered.' },
      { title: 'Carry the work into invoicing', text: 'Once work is delivered, turn that context into a mobile invoice. The experiment explored PDF generation and relevant Dutch VAT options.' },
      { title: 'Close the loop', text: 'After sending the invoice, the next decision is whether it needs attention. Make outstanding, overdue and paid invoices distinguishable within the planned renovation workflow.' },
      { title: 'Choose where to invest', text: 'A coherent product journey isn’t enough on its own. The invoicing market was already crowded, so I chose to redirect my limited time to projects with more opportunity to differentiate.' },
    ],
    learning: 'The end-to-end idea was worth exploring, but a crowded market and limited time made stopping a deliberate product decision. The lesson: not every valid problem is the right opportunity to pursue.',
  },
]

export const timeline: TimelineEntry[] = [
  {
    org: 'Digital.ai',
    role: 'User Experience Manager',
    period: 'Dec 2022 – Present',
    place: 'Hilversum, Netherlands',
    note: 'Design standards and prototyping, with a mature design system at the centre of how the teams work.',
  },
  {
    org: 'Digital.ai',
    role: 'Design Guild Lead',
    period: 'Mar 2022 – Dec 2022',
    place: 'Hilversum, Netherlands',
    note: 'Ran the design guild and set the standards other designers build on.',
  },
  {
    org: 'Digital.ai',
    role: 'Senior User Experience Designer',
    period: 'Dec 2020 – Mar 2022',
    place: 'Hilversum, Netherlands',
    note: 'Design standards and prototyping for enterprise software.',
  },
  {
    org: 'XebiaLabs',
    role: 'Senior UI/UX & Interaction Designer',
    period: 'Mar 2018 – Dec 2020',
    place: 'Hilversum, Netherlands',
    note: 'Synthesised needs from customers, stakeholders, architects and engineers, then rapidly iterated prototypes from concept to demo.',
  },
  {
    org: 'City Expert',
    role: 'UX Consultant & UX/UI Designer',
    period: 'Sep 2017 – Mar 2018',
    place: 'Belgrade, Serbia',
    note: 'Data-driven design: features shipped behind flags, tested with real users, then redesigned from the feedback.',
  },
  {
    org: 'CONDA Crowdinvesting',
    role: 'UX/UI Designer',
    period: 'Oct 2016 – Feb 2018',
    place: 'Serbia',
    note: 'White-label crowd-investing platform for an Austrian FinTech startup, validated with B2B users and platform owners.',
  },
  {
    org: 'Mercator-S',
    role: 'Lead Designer',
    period: 'Jun 2008 – Oct 2016',
    place: 'Serbia',
    note: 'Eight years as lead designer: the IDEA online shop, Super Kartica, and a Mailchimp e-commerce integration with the web store and Google Analytics.',
  },
]

export const recognition = {
  focus: ['Design systems', 'AI governance', 'Design thinking', 'Agile delivery', 'Prototyping', 'Design standards', 'UX research', 'Team leadership'],
  awards: [
    'First prize, animated film “The Bugs” (2004)',
    'Design nominations, Suncane skale festival (2006, 2008)',
  ],
  education: ['VISER, Bachelor’s degree in Computer Science'],
  languages: ['English (professional)', 'Serbian (native)', 'Dutch (A2 — civic integration exam passed)'],
  workAuthorization: 'EU long-term resident — authorized to work in the Netherlands without sponsorship.',
}

export const designForge = {
  coffee: {
    url: 'https://ko-fi.com/bojanforjelena',
    title: 'Support independent product craft',
    text: 'If BK Charterline’s approach resonates with you, you can support the work on Ko-fi.',
    link: 'Support BK Charterline on Ko-fi',
  },
  label: 'Independent project · Governance for AI collaboration',
  name: 'BK Charterline',
  title: 'Delegate the work. Keep the judgment.',
  text: 'I built BK Charterline because an AI assistant can produce more work without giving people more control. The challenge was not another prompt: it was a shared way to work, with consistent rules across sessions, clear handoffs and a human who decides what ships.',
  outcome: 'The framework combines reusable laws, product-craft skills and agent roles. Claude Code has hook-based safeguards; Codex can read the same rules through AGENTS.md and share handoffs and reviews. The daytime workflow has been tested. Unattended overnight reliability is not yet verified.',
  stats: [
    { value: '39', label: 'Laws' },
    { value: '9', label: 'Agents' },
    { value: '21', label: 'Skills' },
  ],
  rules: [
    'Agree scope before work',
    'Branch and issue before code',
    'Never push to the default branch',
    'People review and merge',
    'Small, reviewable changes',
    'Accessibility and evidence',
  ],
  skills: [
    'Design critique',
    'Developer handoff',
    'UX writing',
    'Figma craft',
    'UX research',
    'Feature workflow',
    'Project scaffold',
    'Frontend guide',
  ],
  habits: [
    'Consider edge cases before building',
    'Keep changes small and understandable',
    'Ask before consequential actions',
    'Verify, never guess',
    'Check for secrets before committing',
    'Protect human authority over the outcome',
  ],
}
