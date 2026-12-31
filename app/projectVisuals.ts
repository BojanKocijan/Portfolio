import { caseStudies, designForge } from './content'
import digital from './assets/digital-ai-editorial.svg'
import charterline from './assets/charterline-framework.webp'
import cub from './assets/coachcub-montage.jpg'
import political from './assets/political-multiverse.webp'
import attic from './assets/attic-after.webp'
import remodo from './assets/remodo-dashboard.webp'
import frank from './assets/frankbeam-demo-line-items.webp'

const art = { digitalai: digital, coachcub: cub, politicalmultiverse: political,
  roomtransformations: attic, remodo, frankbeam: frank }
const ground = { digitalai: '#081817', coachcub: '#21130f', politicalmultiverse: '#0a101c',
  roomtransformations: '#1c1917', remodo: '#101b25', frankbeam: '#15141c' }
const label = { digitalai: 'Editorial illustration · not a product screenshot', coachcub: 'CoachCub original mascots',
  politicalmultiverse: 'Original fictional illustration · not evidence', roomtransformations: 'Original renovation photograph',
  remodo: 'Actual public demo · empty sample workspace', frankbeam: 'Actual FrankBeam demo · illustrative test invoice' }
const cases = caseStudies.map(s => ({ world:s.id, title:s.name, tagline:s.tagline, accent:s.accent,
  art:art[s.id], ground:ground[s.id], caption:label[s.id] }))
export const projectVisuals = [...cases.slice(0,3), {
  world:'charterline', title:designForge.name, tagline:designForge.title, accent:'#b7c5ff',
  art:charterline, ground:'#0c111a', caption:'Actual BK Charterline public website · framework',
}, ...cases.slice(3)]
export const projectVisual = (world:string) => projectVisuals.find(p=>p.world===world)

/** Each forward cut poses the next human problem rather than showing a gallery label. */
export const projectBridge = (world:string) => ({
  digitalai: 'How can teams move faster without losing control?',
  coachcub: 'How can one better practice help a child grow?',
  politicalmultiverse: 'What if better decisions mattered beyond the court?',
  charterline: 'Who stays in charge when AI writes the code?',
  roomtransformations: 'Could a visual story make a renovation easier to understand?',
  remodo: 'A finished room still hides the decisions that built it.',
  frankbeam: 'How do we connect work delivered to a clear invoice?',
} as Record<string,string>)[world]
