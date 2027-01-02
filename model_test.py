from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
s=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome")
 p=b.new_page()
 p.on("console",lambda m:print(m.text[:400],flush=True) if m.type=="error" else None)
 p.on("requestfailed",lambda r:print("Network",r.url.split('?')[0][:160],r.failure))
 p.goto("http://127.0.0.1:%d/"%s.server_port)
 x=p.evaluate("""async()=>await new Promise((resolve,reject)=>{
 const w=new Worker("./inference.js",{type:"module"});
 w.onmessage=({data})=>{if(data.error)reject(Error(data.error));if(data.result)resolve(data.result)};
 w.onerror=e=>reject(Error(e.message));
 w.postMessage({messages:[{role:"user",content:"Reply with only the English name of the planet we live on."}],limit:24});
 setTimeout(()=>reject(Error("generation timed out")),220000);
 })""")
 print('REAL GENERATION:',repr(x))
 assert 'earth' in x.lower()
 b.close()
