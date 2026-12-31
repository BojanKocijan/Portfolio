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
  headline: ['Design', 'that', 'moves', 'people', 'forward.'],
  intro:
    'I lead design systems and governance-first AI adoption. I build products that help people learn, make better decisions and regain time for life.',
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
      'AI could accelerate design work, but speed alone did not answer who owns the result, how teams share consistent components, or whether changes meet the quality bar.',
    why: 'I wanted designers to spend less time on repetitive work and more time on understanding problems, while keeping responsibility with the people who make product decisions.',
    learning: 'The result was a governed prototype workflow using the design system, review and automated quality checks. The lesson: adoption is not a tool rollout; it is a change in how a team works and takes responsibility.',
    stepsHeading: 'What I led',
    steps: [
      { title: 'AI inside the design system', text: 'My team adopted AI in the design system to automate repetitive work.' },
      { title: 'Governance first', text: 'I built a Claude Code plugin that lets designers ship production-grade prototypes with AI, safely and to one quality bar.' },
      { title: 'Shaping usage and contribution', text: 'Governance let me influence how our components are used and how the team contributes to them.' },
      { title: 'Measuring the impact', text: 'We measure how AI changes the work in our tools, so decisions rest on evidence, not opinion.' },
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
      'Volunteer coaches need a simple way to plan age-appropriate training. Parents want to understand progress, and children need encouragement, not more time on a screen. These experiences are often disconnected.',
    why: 'As a youth basketball coach, I wanted to connect the work on the court to the child’s sense of progress. The aim is to make the next training feel meaningful for the whole team.',
    stepsHeading: 'From training to development',
    steps: [
      { title: 'Make preparation easier', text: 'Start with age-appropriate exercises and training templates, then adapt a session to the actual team.' },
      { title: 'Connect the people around a child', text: 'Coaches plan and record skills; invited parents follow progress; children see milestones through their mascot.' },
      { title: 'Play through sport, not the phone', text: 'Leo’s story grows with the player. The game-like experience is designed to motivate real practice rather than replace it.' },
      { title: 'Learn with clubs first', text: 'The beta is a chance to learn alongside youth teams before making assumptions about broader sports or commercial adoption.' },
    ],
    learning: 'The working beta connects training plans, skill development and parent participation. The lesson is to judge it by the quality of real training and whether coaches return, not downloads or time in the app.',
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
      'Political debates often begin with a fixed conclusion. Historical events, alternative possibilities and predictions are easily confused, leaving little room to question assumptions or understand how decisions shape daily life.',
    why: 'I wanted an experience where people can understand history by making choices, follow their consequences, and then examine the evidence themselves. Civic learning should invite independent judgment, not tell a reader what to believe.',
    stepsHeading: 'Turning information into an experience',
    steps: [
      { title: 'Make history interactive', text: 'Branching scenarios connect historical context with meaningful decisions and consequences for people, rather than a list of dates.' },
      { title: 'Explore possible futures', text: 'Fictional scenarios invite the reader to weigh trade-offs about institutions, work, technology and the years ahead.' },
      { title: 'Separate evidence from imagination', text: 'Documented claims link to sources; alternatives and future scenarios are labelled as illustrative, not facts or predictions.' },
      { title: 'Keep reflection independent', text: 'A civic compass helps readers reflect on their values. The Litmus Paper connects documented actions and commitments to accountability.' },
    ],
    learning: 'The public web project brings civic stories, reflection and evidence together in Serbian and English. Its goal is informed reasoning, not electoral advice, political profiling or a claim that the stories predict reality.',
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
    scale: { value: '03', label: 'Explored areas: dashboard, gallery, projects' },
    problem:
      'A renovation is a collection of budgets, decisions, rooms and photos. When those are scattered, it is hard to understand what changed, what remains, and where the money went.',
    why: 'FrankBeam’s original vision was an end-to-end home-remodeling ecosystem. Room Transformations explored one part of that vision: make the before-and-after outcome visible, while retaining the decisions and costs behind it.',
    stepsHeading: 'What I explored',
    steps: [
      { title: 'One home for the project', text: 'Organise renovation decisions and tasks in one place instead of scattered notes.' },
      { title: 'Budget in view', text: 'Track costs alongside the work. That idea later shaped the separate FrankBeam invoicing experiment.' },
      { title: 'Before-and-after gallery', text: 'Let each room tell its transformation visually, from the first photo to the finished result.' },
      { title: 'Keep navigation simple', text: 'Dashboard, Gallery and Projects give the prototype three clear areas to explore.' },
    ],
    learning: 'The original photographs show real bathroom and attic conversions. This exploration connects that visual story with the broader FrankBeam vision; ReMoDo looked at the planning side, and the contractor workflow looked at invoices and payment.',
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
    why: 'ReMoDo explored the planning layer of the broader FrankBeam vision: give the homeowner a place to organise decisions, costs and work, and connect that context to the contractors doing it.',
    stepsHeading: 'What I explored',
    steps: [
      { title: 'Projects in one place', text: 'Bring tasks and a clear project dashboard together to make the next action visible.' },
      { title: 'Clients and invoicing', text: 'Keep invoices and budgets connected to the client and project they belong to.' },
      { title: 'Contractors and workers', text: 'Organise the people involved in a job alongside the work rather than in a separate directory.' },
      { title: 'Tools for the job', text: 'Explore material calculations, subsidies, reports and support as relevant contextual tools.' },
    ],
    learning: 'This concept connects the visual renovation story with planning, people and budgets. The broader FrankBeam vision also explored the contractor side, from work delivered to invoicing and payment. These were related explorations, not a claim of live technical integration.',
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
    scale: { value: '01', label: 'Connected planning-to-payment concept' },
    problem:
      'Renovation contractors have to plan projects, track work and costs, and invoice customers. Those activities often live in separate tools despite being part of the same job.',
    why: 'FrankBeam was intended to be the entire home-remodeling ecosystem: visual outcomes, project planning, costs, contractor work and payments. Room Transformations and ReMoDo explored parts of the vision. I also narrowed one iteration towards mobile invoicing, linking the work a contractor delivers with payment.',
    stepsHeading: 'What the experiment taught me',
    steps: [
      { title: 'Connect planning and execution', text: 'Build on the renovation project planning explored in ReMoDo: connect the project, tasks and costs with the work a contractor actually delivers.' },
      { title: 'Carry the work into invoicing', text: 'Explore turning work and costs into a mobile invoice, with PDF generation and relevant Dutch VAT options.' },
      { title: 'Close the loop', text: 'Make outstanding, overdue and paid invoices easy to distinguish within the planned renovation workflow.' },
      { title: 'Choose where to invest', text: 'The invoicing market was already crowded. I chose to redirect my limited time towards projects where I saw more opportunity to differentiate.' },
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
  workAuthorization: 'EU long-term resident — authorized to work in the Netherlands without sponsorship. Eligible for facilitated EU mobility, subject to local requirements.',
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
