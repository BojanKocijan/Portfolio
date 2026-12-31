"""Actual hero, reduced motion and forced-colors glyph shadow checks after npm run build."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import threading,functools,http.server,os
root=Path(__file__).resolve().parents[1]
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(root/'dist')))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 for width,height,forced in [(1440,900,'none'),(390,844,'none'),(320,568,'none'),(390,844,'active')]:
  browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage','--single-process'])
  page=browser.new_page(viewport={'width':width,'height':height},reduced_motion='reduce',forced_colors=forced,device_scale_factor=1)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(url,wait_until='networkidle');page.wait_for_timeout(400)
  hero=page.locator('h1')
  text=' '.join(hero.inner_text().split())
  assert text=='Imagination, unlocked.',text
  assert hero.evaluate("e=>getComputedStyle(e).fontFamily.includes('Archivo') && getComputedStyle(e).fontWeight==='900'")
  assert hero.evaluate("e=>document.fonts.check('900 48px Archivo')")
  assert hero.evaluate("e=>getComputedStyle(e).textShadow")=='none'
  stats=hero.locator('.glyph-stack-shadow').evaluate_all("""canvases=>canvases.map(c=>{const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
     let max=0,count=0;for(let i=3;i<data.length;i+=4){max=Math.max(max,data[i]);if(data[i]>3)count++}return{max,count,total:c.width*c.height,display:getComputedStyle(c).display}})""")
  assert len(stats)==2,stats
  assert all(s['max']<=80 and s['count']<s['total']*.14 for s in stats),stats
  assert sum(s['count'] for s in stats)>0,stats
  if forced=='active': assert all(s['display']=='none' for s in stats),stats
  else: assert all(s['display']!='none' for s in stats)
  assert not errors,errors
  print('PASS native title, narrow opacity/area, no background text-shadow, reduced/forced colors',width,forced,stats,flush=True)
  browser.close()
