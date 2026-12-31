/** A right-hand glyph casts leftward onto its predecessor, only along the
 * receiver's right-facing contours. Inputs are RGBA alpha masks at actual
 * canvas pixel resolution. Feather inward, keep the anti-aliased exterior clear,
 * and use max compositing so neighbouring casts cannot stack into dark shapes. */
export function applyRightEdgeOcclusion(receiver: Uint8ClampedArray, potential: Uint8ClampedArray,
  output: Uint8ClampedArray, width: number, height: number, feather: number, opacity: number) {
  const sigma = Math.max(.65,feather)
  const cutoff = Math.ceil(sigma*2.7)
  for (let y=0;y<height;y++) {
    let depth=0
    for (let x=width-1;x>=0;x--) {
      const i=(y*width+x)*4
      const mask=receiver[i+3]/255
      if (mask<.7) { depth=0; continue }
      const d=depth++
      if (d>=cutoff || !potential[i+3]) continue
      // Stay inside the actual ink. One soft contact band, no solid duplicate.
      const inward = Math.exp(-(((d+.35)/sigma)**2))
      const interior = Math.min(1,(mask-.7)/.3)
      const alpha = Math.round(255*opacity*inward*interior*(potential[i+3]/255))
      if (alpha<=output[i+3]) continue
      output[i]=8; output[i+1]=16; output[i+2]=26; output[i+3]=alpha
    }
  }
}
