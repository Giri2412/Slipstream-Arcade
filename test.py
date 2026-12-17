from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 browser=pw.chromium.launch(args=['--no-sandbox'])
 for width,height in [(1440,900),(390,844)]:
  page=browser.new_page(viewport=dict(width=width,height=height))
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(Path('index.html').resolve().as_uri())
  page.wait_for_timeout(200)
  assert page.evaluate('document.body.scrollWidth<=innerWidth')
  page.screenshot(path=f'/tmp/{width}.png')
  page.click('#action')
  page.evaluate('target=angle+dir*.04;tap()')
  assert page.evaluate('points===200 && dir===-1')
  page.evaluate('lock=0;tap()')
  assert page.evaluate('chain===0 && miss===1')
  page.evaluate('end=performance.now()-1')
  page.fill('#tag','Ace!')
  page.click('form button:last-of-type')
  page.wait_for_selector('dialog',state='hidden')
  page.reload()
  assert 'ACE' in page.inner_text('#board')
  for i in range(1,6):
   page.click(f"#g{i}")
   page.click("#action")
   assert page.locator("#grid button").count()==(3 if i==4 else 9)
   page.click("#grid button:first-child")
   page.evaluate("end=performance.now()-1")
   page.click("#skip")
   page.wait_for_selector("dialog",state="hidden")
   assert page.evaluate("document.body.scrollWidth<=innerWidth")
  assert not errors,errors
  print(width,'PASS')
 browser.close()
