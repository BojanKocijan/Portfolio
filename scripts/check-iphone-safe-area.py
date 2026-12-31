"""Run after npm run build; requires Python Playwright and Chromium (CHROMIUM_EXECUTABLE optional).
Uses actual Chromium CDP safe-area override and touch events. Not an iOS Safari hardware test."""
from pathlib import Path
import functools, http.server, os, threading
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root/'dist')))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'

def get_metrics(deck):
    return deck.evaluate("""e=>{ const r=e.getBoundingClientRect(), h=document.querySelector('[data-portfolio-nav]').getBoundingClientRect(), v=visualViewport, c=e.querySelector('.story-page[data-active=true] .story-page-copy')?.getBoundingClientRect();
      return {slide:+e.dataset.slide,total:+e.dataset.slideTotal,flow:e.hasAttribute('data-flow'),top:r.top,bottom:r.bottom,header:h.bottom,headerHeight:h.height,padding:parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop),scrollY:scrollY,visualHeight:v.height,visualOffset:v.offsetTop,copyTop:c?.top,copyBottom:c?.bottom}}""")

def swipe(page, cdp, deck, forward, slow=False):
    box=deck.bounding_box()
    x=int(box['x']+box['width']/2)
    y1=int(box['y']+box['height']*(.72 if forward else .28))
    y2=y1+(-80 if forward else 80) if slow else int(box['y']+box['height']*(.28 if forward else .72))
    cdp.send('Input.dispatchTouchEvent', {'type':'touchStart','touchPoints':[{'x':x,'y':y1}]})
    moves=40 if slow else 8
    for i in range(1,moves+1):
        cdp.send('Input.dispatchTouchEvent', {'type':'touchMove','touchPoints':[{'x':x,'y':y1+(y2-y1)*i/moves}]})
        page.wait_for_timeout(5 if slow else 16)
    cdp.send('Input.dispatchTouchEvent', {'type':'touchEnd','touchPoints':[]})

def check_geometry(m):
    assert not m['flow'], m
    assert abs(m['header']-m['padding']) <= 1, m
    assert abs(m['top']-m['header']) <= 2, m
    assert abs(m['bottom']-(m['visualHeight']+m['visualOffset'])) <= 2, m
    assert m['headerHeight'] >= 135, m
    assert m['copyBottom'] <= m['bottom'] and m['copyTop'] >= m['header'], m

with sync_playwright() as pw:
    for reduced in (False, True):
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE') or None, args=['--no-sandbox','--disable-dev-shm-usage','--single-process'])
        ctx = browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=1,reduced_motion='reduce' if reduced else 'no-preference')
        page=ctx.new_page()
        errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
        cdp=ctx.new_cdp_session(page)
        cdp.send('Emulation.setSafeAreaInsetsOverride', {'insets':{'top':47,'bottom':34,'left':0,'right':0}})
        page.goto(url,wait_until='networkidle');page.wait_for_timeout(180)
        deck=page.locator('.story-sequence[data-story-world=politicalmultiverse] .story-deck')
        deck.evaluate("(e)=>e.scrollIntoView({block:'start',behavior:'instant'})");page.wait_for_timeout(200)
        m=get_metrics(deck);check_geometry(m);print('safe inset, reduced',reduced,'initial',m,flush=True)
        swipe(page,cdp,deck,True,slow=True);page.wait_for_timeout(300 if reduced else 1500)
        after=get_metrics(deck);check_geometry(after)
        assert after['slide']==m['slide']+1 and abs(after['scrollY']-m['scrollY'])<=2, (m,after)
        print('slow swipe passed',after,flush=True)
        # Simulate the size change of a browser toolbar: update viewport height while on slide 2.
        for height,direction in [(760,True),(844,False)]:
            page.set_viewport_size({'width':390,'height':height});page.wait_for_timeout(250)
            before=get_metrics(deck);check_geometry(before)
            swipe(page,cdp,deck,direction);page.wait_for_timeout(300 if reduced else 1500)
            after=get_metrics(deck);check_geometry(after)
            assert after['slide']==before['slide']+(1 if direction else -1), (height,before,after)
            assert abs(after['scrollY']-before['scrollY'])<=2, (height,before,after)
            print('toolbar-height viewport change',height,'passed',after,flush=True)
        # Simulate WebKit's proximity snap stopping a little short. A near deck is
        # deliberately aligned on the gesture, not bypassed or trapped in partial view.
        override=page.add_style_tag(content='html { scroll-snap-type: none !important; }')
        page.evaluate("window.scrollTo({top:window.scrollY-40,behavior:'instant'})");page.wait_for_timeout(200)
        prior=get_metrics(deck)
        assert 35<=prior['top']-prior['header']<=45, prior
        swipe(page,cdp,deck,True);page.wait_for_timeout(300 if reduced else 1500)
        after=get_metrics(deck);check_geometry(after)
        assert after['slide']==prior['slide']+1 and 35<=after['scrollY']-prior['scrollY']<=45, (prior,after)
        print('near-aligned 40px capture settled to deck',after,flush=True)
        swipe(page,cdp,deck,False);page.wait_for_timeout(300 if reduced else 1500)
        override.evaluate('(e)=>e.remove()')
        # Reading the first and last slide must still let the document move naturally.
        deck.focus()
        page.keyboard.press('ArrowUp');page.wait_for_timeout(300 if reduced else 1500)
        assert get_metrics(deck)['slide']==1
        before=get_metrics(deck);swipe(page,cdp,deck,False);page.wait_for_timeout(900)
        after=get_metrics(deck)
        assert after['slide']==1 and after['scrollY']<before['scrollY'], ('upward boundary',before,after)
        deck.evaluate("(e)=>e.scrollIntoView({block:'start',behavior:'instant'})");page.wait_for_timeout(200)
        total=get_metrics(deck)['total'];deck.focus()
        for _ in range(total-1): page.keyboard.press('ArrowDown');page.wait_for_timeout(300 if reduced else 1500)
        before=get_metrics(deck);assert before['slide']==total
        swipe(page,cdp,deck,True);page.wait_for_timeout(2850 if not reduced else 900)
        after=get_metrics(deck)
        assert after['slide']==total and after['scrollY']>before['scrollY'], ('downward boundary',before,after)
        print('both touch boundaries navigated to project overview; reduced',reduced,flush=True)
        assert not errors,errors
        browser.close()
    # Very short visual viewport must render all text in normal flow.
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox','--disable-dev-shm-usage','--single-process'])
    ctx=browser.new_context(viewport={'width':320,'height':320},is_mobile=True,has_touch=True,device_scale_factor=1,reduced_motion='reduce')
    page=ctx.new_page();cdp=ctx.new_cdp_session(page)
    cdp.send('Emulation.setSafeAreaInsetsOverride', {'insets':{'top':47,'bottom':34,'left':0,'right':0}})
    page.goto(url,wait_until='networkidle');page.wait_for_timeout(200)
    deck=page.locator('.story-sequence[data-story-world=digitalai] .story-deck')
    assert deck.get_attribute('data-flow') is not None
    content=deck.locator('[data-story-unit]').all_text_contents()
    expected=deck.locator('..').locator('.story-measure [data-story-unit]').all_text_contents()
    assert content==expected and len(content)>0
    print('extreme short safe-area viewport preserved every detail',len(content),flush=True)
    browser.close()
