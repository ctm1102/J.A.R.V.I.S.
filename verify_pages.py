"""Smoke-test the published origin in a fresh disposable browser profile."""
from playwright.sync_api import sync_playwright,expect
from secrets import token_urlsafe
import time,os
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome")
 p=b.new_page()
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 for attempt in range(9):
  p.goto("https://ctm1102.github.io/J.A.R.V.I.S./?build="+os.environ['GITHUB_SHA'][:12]+"-"+str(attempt))
  if p.locator('#choose option[value=mini]').count():break
  time.sleep(10)
 pwtest=token_urlsafe(24)
 p.fill('#pass',pwtest)
 p.fill('#pass2',pwtest)
 p.click('#gateSubmit')
 expect(p.locator('#status')).to_have_text("ONLINE")
 p.click('[data-page=chat]')
 assert p.locator('#choose').input_value()=='mini'
 p.fill('#prompt','라인트레이서가 뭐야?')
 p.click('#sendbtn')
 expect(p.locator('#messages')).to_contain_text('센서로 선의 위치')
 print('LIVE JARVIS MINI PASS')
 p.select_option('#choose','rules')
 p.fill('#prompt','계산: 3*(7+6)')
 p.click('#sendbtn')
 expect(p.locator('#messages')).to_contain_text('계산 결과: 39')
 p.click('#learn summary')
 p.fill('#learnText','작전 브리핑 부탁해')
 p.select_option('#learnLabel','tasks')
 p.click('#teach .primary')
 expect(p.locator('#learnResult')).to_contain_text('학습 후 일정 목록')
 p.click('#lock')
 expect(p.locator('#gate')).to_be_visible()
 assert not errors, errors
 print('LIVE PAGES PASS')
 b.close()
