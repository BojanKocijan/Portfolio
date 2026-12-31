from playwright.sync_api import sync_playwright
import json,time,sys,threading,functools,http.server,os
from pathlib import Path
root=Path(__file__).resolve().parents[1] if Path(__file__).resolve().parent.name=='scripts' else Path(__file__).resolve().parent
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(root/'dist')))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
output=Path(os.environ.get('PLAYER_SCREENSHOTS','/tmp/portfolio-player-shots'));output.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
    for width,height,reduce in [(320,568,False),(390,844,False),(1440,900,False),(320,568,True),(390,844,True)]:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE') or None, args=['--no-sandbox','--disable-dev-shm-usage','--single-process'])
        mobile=width<600
        context=browser.new_context(viewport={'width':width,'height':height},is_mobile=mobile,has_touch=mobile,reduced_motion='reduce' if reduce else 'no-preference',device_scale_factor=1)
        p=context.new_page()
        errors=[]
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.goto(url,wait_until='networkidle')
        p.wait_for_function("document.querySelector('.story-deck') !== null")
        p.wait_for_timeout(200)
        d=p.locator('.story-sequence[data-story-world="digitalai"] .story-deck')
        d.evaluate("(e)=>e.scrollIntoView({block:'start',behavior:'instant'})")
        p.wait_for_timeout(300)
        metrics=lambda deck: deck.evaluate("""e=>{ const a=e.querySelector('.story-page[data-active=true]'), c=a?.querySelector('.story-page-copy'),h=a?.querySelector('.story-page-chrome'),r=e.getBoundingClientRect(),ar=a?.getBoundingClientRect(),cr=c?.getBoundingClientRect(),hr=h?.getBoundingClientRect();return {index: e.dataset.slide,total:e.dataset.slideTotal,flow:e.hasAttribute('data-flow'),top:r.top,bottom:r.bottom,header:document.querySelector('header').getBoundingClientRect().bottom,viewport:innerHeight,copyTop:cr?.top,copyBottom:cr?.bottom,chromeBottom:hr?.bottom,slideBottom:ar?.bottom,copyText:c?.innerText};}""")
        print(width,height,'reduce',reduce,'initial',metrics(d),flush=True)
        if not reduce:
            capture_world='politicalmultiverse'
            photo_deck=p.locator('.story-sequence[data-story-world="'+capture_world+'"] .story-deck')
            # Navigate one real touch gesture or a wheel burst, no document motion.
            prior=int(d.get_attribute('data-slide'))
            before_scroll=p.evaluate('scrollY')
            d.focus()
            b=d.bounding_box()
            if mobile:
                cdp=context.new_cdp_session(p)
                x=int(b['x']+b['width']/2); y1=int(b['y']+b['height']*.75); y2=int(b['y']+b['height']*.25)
                cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y1}]})
                for k in range(1,7):
                    cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':y1+(y2-y1)*k/6}]})
                cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
            else:
                p.mouse.move(b['x']+b['width']/2,b['y']+b['height']/2)
                for _ in range(5):p.mouse.wheel(0,120)
            p.wait_for_timeout(200)
            print('transition',metrics(d),'portal',d.locator('[data-portal]').count(),flush=True)
            assert int(d.get_attribute('data-slide'))==prior+1,('did not advance',width,metrics(d))
            p.wait_for_timeout(600)
            mask=d.locator('[data-portal]').last
            if mask.count(): print('portal sample',mask.evaluate("e=>({opacity:getComputedStyle(e).opacity,transform:getComputedStyle(e).transform})"),flush=True)
            p.screenshot(path=str(output/f'transition-{width}.png'))
            p.wait_for_timeout(800)
            m=metrics(d); print('settled',m,flush=True)
            assert abs(m['top']-m['header'])<=24,('page moved',width,m)
            assert abs(p.evaluate('scrollY')-before_scroll)<=2, ('document moved',width)
            assert m['copyBottom']<=m['slideBottom'] and m['copyTop']>=m['chromeBottom']-2,('clipped',width,m)
            d.focus();p.keyboard.press('ArrowUp');p.wait_for_timeout(1500)
            assert int(d.get_attribute('data-slide'))==prior, ('reverse failed',width)
            # actual photo chapter, take screenshot and verify portal image on arriving at photo scene.
            photo_deck.evaluate("(e)=>e.scrollIntoView({block:'start',behavior:'instant'})")
            photo_deck.focus()
            target=photo_deck.locator('.story-page[data-active=true]')
            for _ in range(8):
                if target.get_attribute('data-photo')=='true': break
                p.keyboard.press('ArrowDown');p.wait_for_timeout(1450)
            assert target.get_attribute('data-photo')=='true'
            p.screenshot(path=str(output/f'photo-{width}.png'))
            p.keyboard.press('ArrowUp');p.wait_for_timeout(1450)
            p.keyboard.press('ArrowDown');p.wait_for_timeout(320)
            mask=photo_deck.locator('.story-page[data-active=true] [data-portal]')
            effect=mask.evaluate("e=>({opacity:parseFloat(getComputedStyle(e).opacity),transform:getComputedStyle(e).transform,background:getComputedStyle(e.firstElementChild).backgroundImage})")
            print('photo mask',effect,flush=True)
            assert effect['opacity']>.1 and 'matrix(' in effect['transform'] and 'political-multiverse-' in effect['background'], effect
            p.screenshot(path=str(output/f'photo-cut-{width}.png'))
            p.wait_for_timeout(1200)
            assert float(mask.evaluate("e=>getComputedStyle(e).opacity"))<.01
            print('photo page',metrics(photo_deck),flush=True)
        else:
            decks=p.locator('.story-sequence .story-deck')
            for n in range(decks.count()):
                deck=decks.nth(n)
                deck.evaluate("(e)=>{e.scrollIntoView({block:'start',behavior:'instant'}); e.dispatchEvent(new CustomEvent('portfolio-story-position',{detail:'first'}))}");deck.focus();p.wait_for_timeout(300)
                world=deck.locator('..').get_attribute('data-story-world')
                total=int(deck.get_attribute('data-slide-total'))
                print('reduced world',world,total,flush=True)
                baseline=deck.locator('..').locator('.story-measure [data-story-unit]').evaluate_all("els=>els.map(e=>[e.closest('[data-story-chapter]').dataset.storyChapter,e.dataset.storyUnit,e.textContent.trim()])")
                expected_headings=deck.locator('..').locator('.story-measure .story-detail-heading').all_text_contents()
                visited_headings=set()
                visited=[]
                for i in range(total):
                    m=metrics(deck)
                    assert not m['flow'], ('unexpected flow',width,world,m)
                    assert int(m['index'])==i+1, ('wrong index',width,world,m)
                    assert m['copyBottom']<=m['slideBottom']+.1 and m['copyTop']>=m['chromeBottom']-2,('overlap',width,world,m)
                    active=deck.locator('.story-page[data-active=true]')
                    assert active.locator('[data-portal]').count()==0
                    assert active.locator('.story-page-copy').evaluate("e=>getComputedStyle(e).transform")=='none'
                    visited_headings.update(active.locator('.story-detail-heading').all_text_contents())
                    visited += active.locator('[data-story-unit]').evaluate_all("els=>els.map(e=>[e.closest('[data-story-chapter]').dataset.storyChapter,e.dataset.storyUnit,e.textContent.trim()])")
                    if i<total-1:
                        p.keyboard.press('ArrowDown');p.wait_for_timeout(270)
                assert visited_headings==set(expected_headings), ('missing detail heading',world,width)
                assert visited==baseline, ('missing, duplicate, or changed unit',world,width)
                # Outward wheel advances to the next project overview (or ordinary scroll after the last project).
                before=deck.evaluate("()=>scrollY")
                b=deck.bounding_box();p.mouse.move(b['x']+b['width']/2,b['y']+b['height']/2);p.mouse.wheel(0,320)
                p.wait_for_timeout(350)
                after=deck.evaluate("()=>scrollY")
                print('boundary exit',world,before,after,flush=True)
                assert after>before,('scroll trap',world,width,before,after)
                # Navigate back to first slide and ensure outward wheel returns to the current overview.
                deck.evaluate("(e)=>e.scrollIntoView({block:'start',behavior:'instant'})");deck.focus()
                for _ in range(total-1): p.keyboard.press('ArrowUp');p.wait_for_timeout(270)
                assert deck.get_attribute('data-slide')=='1'
                before=deck.evaluate("()=>scrollY")
                b=deck.bounding_box();p.mouse.move(b['x']+b['width']/2,b['y']+b['height']/2);p.mouse.wheel(0,-320)
                p.wait_for_timeout(350)
                assert deck.evaluate("()=>scrollY")<before,('reverse scroll trap',world,width)
            assert not errors, errors
        print('errors',errors,flush=True)
        assert not errors,errors
        context.close()
        browser.close()
