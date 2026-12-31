import assert from 'node:assert/strict'
import { applyRightEdgeOcclusion } from '../app/components/GlyphStack/edgeOcclusion.ts'
const w=28,h=13
const blank=()=>new Uint8ClampedArray(w*h*4)
const pixel=(x,y)=>(y*w+x)*4+3
const draw=(a,x0,x1,y0,y1,alpha=255)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)a[pixel(x,y)]=alpha}
const receiver=blank(),potential=blank(),out=blank()
draw(receiver,4,19,3,9);draw(potential,0,w-1,0,h-1)
applyRightEdgeOcclusion(receiver,potential,out,w,h,2,.31)
assert.ok(out[pixel(19,5)]>out[pixel(18,5)]&&out[pixel(18,5)]>out[pixel(17,5)],'smooth right-to-left feather')
assert.equal(out[pixel(4,5)],0,'no shadow on left edge of previous glyph')
assert.equal(out[pixel(20,5)],0,'never outside receiving ink')
assert.equal(out[pixel(19,2)],0)
assert.ok(Math.max(...Array.from(out).filter((_,i)=>i%4===3))<=Math.round(255*.31))
const first=out.slice();applyRightEdgeOcclusion(receiver,potential,out,w,h,2,.31);assert.deepEqual(first,out,'does not double-darken')
const loop=blank(),rightCaster=blank(),loopOut=blank()
draw(loop,3,21,2,10);draw(loop,8,15,4,8,0);draw(rightCaster,19,27,0,12)
applyRightEdgeOcclusion(loop,rightCaster,loopOut,w,h,2,.31)
assert.equal(loopOut[pixel(7,6)],0,'a distant interior hole does not receive shadow')
assert.ok(loopOut[pixel(21,6)]>0)
const antialias=blank(),aa=blank()
draw(antialias,10,12,4,6,150)
applyRightEdgeOcclusion(antialias,potential,aa,w,h,2,.31)
assert.ok(aa.every(x=>x===0),'anti-aliased exterior untouched')
console.log('PASS next-to-previous direction, feather, mask/no background, holes, opacity cap, no overlap accumulation')
