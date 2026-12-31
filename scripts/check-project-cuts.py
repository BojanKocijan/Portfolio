"""Actual Chromium wheel / touch / reduced-motion project cut test. Run after npm run build."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import threading,functools,http.server,os
root=Path(__file__).resolve().parents[1]
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(root/'dist')))
threading.Thread(target=server.serve_forever,daemon=True).start()
out=Path(os.environ.get('PLAYER_SCREENSHOTS','/tmp/portfolio-identity-preview'));out.mkdir(exist_ok=True)
def move(page,context,element,direction,mobile):
 b=element.bounding_box();x=int(b['x']+b['width']*.50)
 if mobile:
  cdp=context.new_cdp_session(page)
  header=page.locator('[data-portfolio-nav]').bounding_box()['height']
  top=max(header+8,b['y']+12);bottom=min(page.viewport_size['height']-12,b['y']+b['height']-12)
  y1=int(top+(bottom-top)*(.77 if direction>0 else .23));y2=int(top+(bottom-top)*(.23 if direction>0 else .77))
  cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y1}]})
  for i in range(1,9):
   cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':y1+(y2-y1)*i/8}]})
   page.wait_for_timeout(16)
  cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});cdp.detach()
 else:
  page.mouse.move(x,int(max(150,min(b['y']+b['height']/2,page.viewport_size['height']-50))))
  for _ in range(5):page.mouse.wheel(0,direction*90)
def mask_probe(page,world,width):
 cut=page.locator(f'[data-project-transition={world}]')
 mask=cut.locator(f'[data-project-mask={world}]')
 assert mask.count()==1, ('missing real SVG mask',world,width)
 metrics=mask.evaluate("""e=>{const box=e.viewBox.baseVal,g=e.querySelector('[data-mask-letters]');const rect=e.querySelector('rect[mask]');
    return {width:box.width,height:box.height,zoom:+e.dataset.zoom,mask:rect?.getAttribute('mask'),lines:[...g.querySelectorAll('text')].map(t=>{const b=t.getBBox();return {text:t.textContent,x:b.x,y:b.y,w:b.width,h:b.height}})}}""")
 assert metrics['mask'].startswith('url(#') and metrics['zoom']>=16,metrics
 assert all(l['x']>=-2 and l['x']+l['w']<=metrics['width']+2 and l['y']>=-2 and l['y']+l['h']<=metrics['height']+2 for l in metrics['lines']), ('clipped title before zoom',metrics)
 art=cut.locator('.project-cut-art')
 assert art.evaluate('e=>e.complete&&e.naturalWidth>0'),('destination art not loaded',world)
 hold=mask.locator('[data-mask-letters]').get_attribute('transform')
 assert hold and 'scale(' in hold,hold
 page.evaluate("""world=>{const m=document.querySelector('[data-project-mask="'+world+'"]'),g=m.querySelector('[data-mask-letters]');
  const samples=[];window.maskTrace=samples;const capture=()=>{const t=g.getAttribute('transform')||'';samples.push({scale:Number(t.split('scale(')[1]?.split(')')[0]),opacity:Number(getComputedStyle(m).opacity),transform:t});};capture();
  const observer=new MutationObserver(capture);observer.observe(g,{attributes:true,attributeFilter:['transform']});setTimeout(()=>observer.disconnect(),3500);}""",world)
 page.screenshot(path=str(out/f'project-mask-hold-{world}-{width}.png'))
 # Observe actual transform frames rather than racing the final frame with a
 # screenshot. This remains reliable on slow devices and under CI load.
 page.wait_for_timeout(2600)
 samples=page.evaluate('window.maskTrace')
 visible=max((x['scale'] for x in samples if x['opacity']>.08),default=0)
 peak=max((x['scale'] for x in samples),default=0)
 assert visible>4 and peak>=metrics['zoom']*.90,('visible glyph zoom must expand before the image fills',metrics,visible,peak)
 print('actual SVG mask hold/zoom',world,width,metrics,'visible max',visible,'peak',peak,flush=True)

with sync_playwright() as pw:
 for w,h,reduce in [(390,844,False),(1440,900,False),(320,568,True),(390,844,True)]:
  mobile=w<600
  browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage','--single-process'])
  ctx=browser.new_context(viewport={'width':w,'height':h},is_mobile=mobile,has_touch=mobile,reduced_motion='reduce' if reduce else 'no-preference',device_scale_factor=1)
  p=ctx.new_page();errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='networkidle');p.wait_for_timeout(400)
  d=p.locator('[data-story-world=politicalmultiverse] .story-deck')
  cover=p.locator('[data-scene=charterline]')
  d.evaluate("(e)=>{e.scrollIntoView({block:'start',behavior:'instant'});e.dispatchEvent(new CustomEvent('portfolio-story-position',{detail:'last'}))}")
  p.wait_for_timeout(300)
  assert d.get_attribute('data-slide')==d.get_attribute('data-slide-total')
  move(p,ctx,d,1,mobile)
  if not reduce:
   p.wait_for_timeout(700)
   cut=p.locator('[data-project-transition=charterline]')
   assert cut.count()==1,('missing chapter transition',w)
   assert 'BK Charterline' in ' '.join(cut.inner_text().split()), cut.inner_text()
   mask_probe(p,'charterline',w)
   p.wait_for_timeout(1000)
  else: p.wait_for_timeout(400);assert not p.locator('[data-project-transition]').count()
  assert cover.evaluate("e=>document.activeElement===e"),('not landed cover',w,p.evaluate('document.activeElement?.outerHTML.slice(0,200)'))
  assert abs(cover.bounding_box()['y']-p.locator('[data-portfolio-nav]').bounding_box()['height'])<=3
  p.screenshot(path=str(out/f'charterline-cover-{w}.png'))
  # Continue through cover: if longer than one viewport, first read to its bottom.
  cover.evaluate("(e)=>e.scrollIntoView({block:'end',behavior:'instant'})");p.wait_for_timeout(450)
  move(p,ctx,cover,1,mobile);p.wait_for_timeout(550)
  bk=p.locator('[data-story-world=charterline] .story-deck')
  assert bk.evaluate("e=>document.activeElement===e"),('not landed BK deck',w,p.evaluate('document.activeElement?.outerHTML.slice(0,200)'))
  assert bk.get_attribute('data-slide')=='1'
  # Reverse to cover, then previous project's final slide.
  move(p,ctx,bk,-1,mobile);p.wait_for_timeout(550)
  assert cover.evaluate("e=>document.activeElement===e")
  cover.evaluate("(e)=>e.scrollIntoView({block:'start',behavior:'instant'})");p.wait_for_timeout(350)
  move(p,ctx,cover,-1,mobile)
  if not reduce:
   p.wait_for_timeout(700);mask_probe(p,'politicalmultiverse',w);p.wait_for_timeout(1000)
  else:p.wait_for_timeout(500)
  assert d.evaluate("e=>document.activeElement===e"),('reverse did not return to previous deck',w)
  assert d.get_attribute('data-slide')==d.get_attribute('data-slide-total')
  assert not errors,errors
  print('PASS project cut, reverse, overview continuation, no duplicate; viewport',w,h,'reduced',reduce,flush=True)
  da=p.locator('[data-scene=digitalai]');da.evaluate("(e)=>e.scrollIntoView({block:'start',behavior:'instant'})");p.wait_for_timeout(500);p.screenshot(path=str(out/f'digital-ai-cover-{w}.png'))
  if w==1440 and not reduce:
   # Each forward destination uses different title words, original artwork and actual zoom.
   worlds=['digitalai','coachcub','politicalmultiverse','charterline','roomtransformations','remodo','frankbeam']
   for source,target in zip(worlds,worlds[1:]):
    deck=p.locator(f'[data-story-world={source}] .story-deck')
    deck.evaluate("(e)=>{e.scrollIntoView({block:'start',behavior:'instant'});e.dispatchEvent(new CustomEvent('portfolio-story-position',{detail:'last'}))}")
    p.wait_for_timeout(300);move(p,ctx,deck,1,False);p.wait_for_timeout(700)
    mask_probe(p,target,w);p.wait_for_timeout(1000)
    assert p.locator(f'[data-scene={target}]').evaluate('e=>document.activeElement===e'),target
   print('PASS every distinct forward project mask + landing',flush=True)
  browser.close()
