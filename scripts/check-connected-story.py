"""Check actual connected story sequence and public product evidence. Run after npm run build."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import functools, http.server, os, threading
root = Path(__file__).resolve().parents[1]
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root/'dist')))
threading.Thread(target=server.serve_forever, daemon=True).start()
out = Path(os.environ.get('PLAYER_SCREENSHOTS', '/tmp/portfolio-connected-story'))
out.mkdir(exist_ok=True, parents=True)
with sync_playwright() as pw:
    for width,height in [(320,568),(390,844),(1280,800)]:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE') or None, args=['--no-sandbox','--disable-dev-shm-usage','--single-process'])
        ctx = browser.new_context(viewport={'width':width,'height':height}, is_mobile=width<600, has_touch=width<600, device_scale_factor=1, reduced_motion='reduce')
        page = ctx.new_page(); errors=[]; page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto(f'http://127.0.0.1:{server.server_port}/', wait_until='networkidle')
        page.wait_for_timeout(300)
        page.screenshot(path=str(out/f'hero-{width}.png'))
        # Native title words must remain distinct and never wrap within a word
        # at standard 320/390/1280 viewports.
        gap_probe="""e=>{const words=[...e.querySelectorAll('.glyph-word')], pairs=[];for(let i=1;i<words.length;i++){const a=words[i-1].getBoundingClientRect(),b=words[i].getBoundingClientRect();if(Math.abs(a.top-b.top)<3)pairs.push((b.left-a.right)/parseFloat(getComputedStyle(words[i]).fontSize));} const split=words.filter(w=>{const r=document.createRange();r.selectNodeContents(w.querySelector('.glyph-native'));return [...r.getClientRects()].length>1;}).map(w=>w.textContent);return {pairs,split};}"""
        for heading in page.locator('h1, [data-scene] h2, [data-scene] h3').all():
            gap=heading.evaluate(gap_probe)
            assert all(x>=.10 for x in gap['pairs']),(width,'overview word gap',gap)
            assert not gap['split'],(width,'split overview title',gap)
        decks=page.locator('.story-sequence .story-deck')
        assert decks.count()==7
        proofs=set(); visited=0
        for deck in decks.all():
            world=deck.locator('..').get_attribute('data-story-world')
            deck.evaluate("(e)=>{e.scrollIntoView({block:'start',behavior:'instant'});e.dispatchEvent(new CustomEvent('portfolio-story-position',{detail:'first'}))}")
            deck.focus()
            total=int(deck.get_attribute('data-slide-total'))
            baseline=deck.locator('..').locator('.story-measure [data-story-unit]').evaluate_all("els=>els.map(e=>[e.closest('[data-story-chapter]').dataset.storyChapter,e.dataset.storyUnit,e.textContent.trim()])")
            actual=[]
            for n in range(total):
                active=deck.locator('.story-page[data-active=true]')
                active.locator('[data-screen-proof] img').evaluate_all("imgs=>Promise.all(imgs.map(i=>i.decode()))")
                gap=active.locator('h3').evaluate(gap_probe)
                assert all(x>=.10 for x in gap['pairs']),(width,world,n,'word gap',gap)
                assert not gap['split'],(width,world,n,'split headline word',gap)
                m=active.evaluate("""e=>{const c=e.querySelector('.story-page-copy').getBoundingClientRect(),h=e.querySelector('.story-page-chrome').getBoundingClientRect(),r=e.getBoundingClientRect(),a=e.querySelector('[data-screen-proof]'),cap=e.querySelector('.story-page-caption')?.getBoundingClientRect(); return {captionTop:cap?.top,chapter:e.dataset.storyChapter,copyTop:c.top,copyRight:c.right,copyBottom:c.bottom,chromeBottom:h.bottom,slideBottom:r.bottom,flow:e.parentElement.hasAttribute('data-flow'),next:e.querySelector('.story-swipe-hint').textContent,imgs:a?[...a.querySelectorAll('img')].map(i=>({width:i.getBoundingClientRect().width, height:i.getBoundingClientRect().height,top:i.getBoundingClientRect().top,bottom:i.getBoundingClientRect().bottom,right:i.getBoundingClientRect().right,left:i.getBoundingClientRect().left,src:i.currentSrc,loaded:i.complete&&i.naturalWidth>0})):[]}}""")
                assert not m['flow'] and m['copyTop']>=m['chromeBottom']-2 and m['copyBottom']<=m['slideBottom']+.1, (width,world,n,m)
                assert m['next'].strip(), (width,world,n,m)
                if m.get('captionTop') is not None: assert m['copyBottom']<=m['captionTop']+1,(width,world,n,'caption overlaps copy',m)
                actual+=active.locator('[data-story-unit]').evaluate_all("els=>els.map(e=>[e.closest('[data-story-chapter]').dataset.storyChapter,e.dataset.storyUnit,e.textContent.trim()])")
                if m['imgs']:
                    assert world=='coachcub'
                    assert len(m['imgs'])==2
                    for i in m['imgs']:
                        assert i['loaded'] and i['width']>45 and i['height']>90,(width,m)
                        if width<600:
                            assert i['bottom']<=m['copyTop']+5,(width,m)
                        else:
                            assert i['left']>=m['copyRight']-1,(width,m)
                        proofs.add(i['src'].rsplit('/',1)[1])
                    if m['chapter']=='3':
                        page.screenshot(path=str(out/f'coachcub-planning-{width}.png'))
                    if m['chapter']=='6':
                        page.screenshot(path=str(out/f'coachcub-progress-{width}.png'))
                visited+=1
                if n<total-1:
                    page.keyboard.press('ArrowDown');page.wait_for_timeout(280)
            assert actual==baseline,(width,world,'omitted/repeated text')
            print(width,world,total,'slides complete',flush=True)
        assert len(proofs)==8,(width,proofs)
        assert not errors,errors
        print(width,visited,'slides',len(proofs),'unique actual screenshot assets, no clipping or omitted content',flush=True)
        ctx.close();browser.close()
    # Animated continuations must preserve the illustration/number; chapter boundaries still use portal.
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage','--single-process'])
    ctx=browser.new_context(viewport={'width':320,'height':568},is_mobile=True,has_touch=True)
    page=ctx.new_page();page.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='networkidle')
    deck=page.locator('[data-story-world=digitalai] .story-deck');deck.evaluate("(e)=>e.scrollIntoView({block:'start',behavior:'instant'})");deck.focus()
    saw_portal=saw_continuation=False
    for _ in range(int(deck.get_attribute('data-slide-total'))-1):
        previous=deck.locator('.story-page[data-active=true]').get_attribute('data-story-chapter')
        page.keyboard.press('ArrowDown');page.wait_for_timeout(200)
        current=deck.locator('.story-page[data-active=true]'); chapter=current.get_attribute('data-story-chapter')
        if previous==chapter:
            assert current.locator('[data-portal]').count()==0
            saw_continuation=True
        else:
            assert current.locator('[data-portal]').count()==1
            saw_portal=True
        if saw_portal and saw_continuation: break
        page.wait_for_timeout(1250)
    assert saw_portal and saw_continuation
    print('Animated chapter boundaries retain numeral portal; same-chapter continuation does not restart the cut.',flush=True)
    ctx.close();browser.close()
