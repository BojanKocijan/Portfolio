import { useReducedMotion } from 'framer-motion'
import { ease } from '../../theme'
import { Wrap } from './Reveal.styles'
import type { RevealProps } from './Reveal.types'

export function Reveal({ children, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion()
  return (
    <Wrap
      initial={reduceMotion ? false : { opacity: 1, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </Wrap>
  )
}
