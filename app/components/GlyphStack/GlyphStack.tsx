import { useLayoutEffect, useRef, useState } from 'react'
import './GlyphStack.css'

type Mark = { value: string; x: number }
type Shape = { width: number; height: number; baseline: number; family: string; size: number; weight: string; style: string; marks: Mark[] }

/**
 * Political Multiverse's BigLetters layers effects inside SVG glyph clipPaths.
 * Here native text remains the accessible/layout source, and a translated
 * preceding glyph is clipped strictly to the next glyph's own shape.
 * Canvas alpha masks follow that pattern for arbitrary native font glyphs without duplicating text in the DOM. Nothing casts a shadow outside letters.
 */
function measureWord(word: HTMLElement): Shape | null {
  const native = word.querySelector<HTMLElement>('.glyph-native')
  const baseline = word.querySelector<HTMLElement>('.glyph-baseline')
  const node = native?.firstChild
  if (!(node instanceof Text) || !baseline) return null
  const box = word.getBoundingClientRect()
  const width = word.offsetWidth, height = word.offsetHeight
  if (!width || !height || !box.width || !box.height) return null
  const sx = box.width / width, sy = box.height / height
  const css = getComputedStyle(native!)
  const size = parseFloat(css.fontSize)
  if (!size) return null
  const range = document.createRange()
  const marks: Mark[] = []
  let at = 0, line: number | undefined
  for (const value of Array.from(node.textContent ?? '')) {
    range.setStart(node, at); at += value.length; range.setEnd(node, at)
    const rect = range.getBoundingClientRect()
    // A very long word can break at high zoom; native text remains readable,
    // but do not paint a shadow across different lines.
    if (line !== undefined && Math.abs(rect.top - line) > 2) return null
    line = rect.top
    marks.push({ value, x: (rect.left - box.left) / sx })
  }
  if (marks.length < 2) return null
  return { width, height, baseline: (baseline.getBoundingClientRect().top - box.top) / sy,
    family: css.fontFamily, size, weight: css.fontWeight, style: css.fontStyle, marks }
}

const OCCLUSION = { reach: 0.145, drop: 0.025, soft: 0.024, core: 0.09, opacity: 0.52, coreOpacity: 0.24 }

function Cast({ shape }: { shape: Shape }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const pad = Math.ceil(shape.size * 0.15)
  const width = shape.width + pad * 2, height = shape.height + pad * 2
  useLayoutEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ratio = Math.min(1.5, window.devicePixelRatio || 1)
    canvas.width = Math.ceil(width * ratio)
    canvas.height = Math.ceil(height * ratio)
    const result = canvas.getContext('2d')
    const scratch = document.createElement('canvas')
    scratch.width = canvas.width; scratch.height = canvas.height
    const layer = scratch.getContext('2d')
    if (!result || !layer) return
    const font = `${shape.style} ${shape.weight} ${shape.size}px ${shape.family}`
    layer.scale(ratio, ratio)
    layer.font = font; layer.textBaseline = 'alphabetic'
    for (let i = 0; i < shape.marks.length - 1; i++) {
      const previous = shape.marks[i], receiving = shape.marks[i + 1]
      layer.globalCompositeOperation = 'source-over'
      layer.clearRect(0, 0, width, height)
      // The preceding glyph's own silhouette, displaced by the light's direction.
      layer.fillStyle = `rgba(8,16,26,${OCCLUSION.opacity})`
      layer.shadowColor = layer.fillStyle
      layer.shadowBlur = shape.size * OCCLUSION.soft * ratio
      layer.fillText(previous.value, pad + previous.x + shape.size * OCCLUSION.reach,
        pad + shape.baseline + shape.size * OCCLUSION.drop)
      layer.shadowBlur = 0; layer.shadowColor = 'transparent'
      layer.fillStyle = `rgba(8,16,26,${OCCLUSION.coreOpacity})`
      layer.fillText(previous.value, pad + previous.x + shape.size * OCCLUSION.core, pad + shape.baseline)
      // Equivalent to Multiverse's glyph clipPath: discard every shadow pixel outside
      // the actual receiving glyph, including the spaces and background.
      layer.globalCompositeOperation = 'destination-in'
      layer.fillStyle = '#fff'
      layer.fillText(receiving.value, pad + receiving.x, pad + shape.baseline)
      result.drawImage(scratch, 0, 0)
    }
  }, [shape, pad, width, height])
  return <canvas ref={ref} className="glyph-stack-shadow" aria-hidden="true"
    style={{ inset: `-${pad}px auto auto -${pad}px`, width, height }} />
}

export function GlyphStack({ text, plain = false }: { text: string; plain?: boolean }) {
  const host = useRef<HTMLSpanElement>(null)
  const [shapes, setShapes] = useState<(Shape | null)[]>([])
  useLayoutEffect(() => {
    const element = host.current
    if (!element || plain) return
    const words = Array.from(element.querySelectorAll<HTMLElement>(':scope > .glyph-word'))
    let alive = true
    const measure = () => {
      if (!alive) return
      const next = words.map(measureWord)
      setShapes(current => JSON.stringify(current) === JSON.stringify(next) ? current : next)
    }
    measure()
    const observer = new ResizeObserver(measure)
    words.forEach(word => observer.observe(word))
    document.fonts?.addEventListener('loadingdone', measure)
    return () => { alive = false; observer.disconnect(); document.fonts?.removeEventListener('loadingdone', measure) }
  }, [text, plain])
  let wordIndex = 0
  return <span className="glyph-stack" ref={host}>
    {text.split(/(\s+)/).map((part, i) => {
      if (!part || /^\s+$/.test(part)) return part
      const index = wordIndex++
      const shape = shapes[index]
      return <span className="glyph-word" key={i}>
        <span className="glyph-native">{part}</span><span className="glyph-baseline" aria-hidden="true" />
        {!plain && shape && <Cast shape={shape} />}
      </span>
    })}
  </span>
}
