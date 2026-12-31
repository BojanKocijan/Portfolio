import { useLayoutEffect, useRef, useState } from 'react'
import { applyRightEdgeOcclusion } from './edgeOcclusion'
import './GlyphStack.css'

type Mark = { value: string; x: number }
type Shape = { width: number; height: number; baseline: number; family: string; size: number; weight: string; style: string; marks: Mark[] }

/**
 * Political Multiverse's BigLetters layers effects inside SVG glyph clipPaths.
 * Here native text remains the accessible/layout source. The NEXT glyph casts
 * left onto only the PREVIOUS glyph's right-facing, inward-feathered edge.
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

// Slightly deeper than the reference, but only a very narrow soft contact
// shadow. No second solid glyph, core silhouette or background text-shadow.
const OCCLUSION = { reach: .06, drop: .008, blur: .032, feather: .034, opacity: .31 }

function Cast({ shape }: { shape: Shape }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const pad = Math.ceil(shape.size * .12)
  const width = shape.width + pad * 2, height = shape.height + pad * 2
  useLayoutEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ratio = Math.min(1.5, window.devicePixelRatio || 1)
    canvas.width = Math.ceil(width * ratio)
    canvas.height = Math.ceil(height * ratio)
    const result = canvas.getContext('2d', { willReadFrequently: true })
    const scratch = document.createElement('canvas')
    scratch.width = canvas.width; scratch.height = canvas.height
    const layer = scratch.getContext('2d', { willReadFrequently: true })
    if (!result || !layer) return
    const font = `${shape.style} ${shape.weight} ${shape.size}px ${shape.family}`
    layer.scale(ratio, ratio)
    layer.font = font; layer.textBaseline = 'alphabetic'
    const baseline = pad + shape.baseline
    for (let i = 0; i < shape.marks.length - 1; i++) {
      const receiving = shape.marks[i], caster = shape.marks[i + 1]
      // Limit readback to this one receiving glyph's rectangle (not the whole word).
      const metric = layer.measureText(receiving.value)
      const left = Math.max(0, Math.floor((pad + receiving.x - metric.actualBoundingBoxLeft) * ratio) - 2)
      const right = Math.min(canvas.width, Math.ceil((pad + receiving.x + metric.actualBoundingBoxRight) * ratio) + 2)
      const top = Math.max(0, Math.floor((baseline - metric.actualBoundingBoxAscent) * ratio) - 2)
      const bottom = Math.min(canvas.height, Math.ceil((baseline + metric.actualBoundingBoxDescent) * ratio) + 2)
      const w = right-left, h = bottom-top
      if (w <= 0 || h <= 0) continue
      layer.clearRect(0, 0, width, height)
      layer.fillStyle = '#fff'
      layer.shadowBlur = 0; layer.shadowColor = 'transparent'
      layer.fillText(receiving.value, pad + receiving.x, baseline)
      const receiver = layer.getImageData(left,top,w,h)
      layer.clearRect(0,0,width,height)
      // Right-hand glyph displaced a little to the LEFT. Blur measures only
      // its proximity to the receiving edge; its whole silhouette is never painted.
      layer.shadowColor = 'rgba(255,255,255,.8)'
      layer.shadowBlur = shape.size * OCCLUSION.blur * ratio
      layer.fillText(caster.value, pad + caster.x - shape.size * OCCLUSION.reach,
        baseline + shape.size * OCCLUSION.drop)
      const potential = layer.getImageData(left,top,w,h)
      const output = result.getImageData(left,top,w,h)
      applyRightEdgeOcclusion(receiver.data,potential.data,output.data,w,h,
        shape.size * OCCLUSION.feather * ratio,OCCLUSION.opacity)
      result.putImageData(output,left,top)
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
