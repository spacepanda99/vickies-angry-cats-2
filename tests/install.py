"""Test the sequel under a Pages-style path with a simulated deployment."""
import functools
import http.server
import pathlib
import shutil
import tempfile
import threading
from playwright.sync_api import sync_playwright

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    root=pathlib.Path(__file__).resolve().parents[1]
    site=pathlib.Path(tmp)/'vickies-angry-cats-2'
    shutil.copytree(root,site,ignore=shutil.ignore_patterns('.git','tools'))
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=tmp))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    ctx=pw.chromium.launch_persistent_context(str(pathlib.Path(tmp)/'test-profile'),executable_path=shutil.which('chromium'),viewport={'width':900,'height':540})
    page=ctx.new_page()
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    url=f'http://127.0.0.1:{server.server_port}/{site.name}/'
    page.goto(url)
    page.wait_for_function('navigator.serviceWorker.controller !== null',timeout=20000)
    session=ctx.new_cdp_session(page)
    session.send("Page.enable")
    manifest=session.send('Page.getAppManifest')
    print('Manifest',manifest['url'],manifest['errors'],flush=True)
    assert not manifest['errors']
    issues=session.send('Page.getInstallabilityErrors')['installabilityErrors']
    print('Installability',issues,flush=True)
    assert not issues
    page.evaluate("localStorage.setItem('vickiesAngryCats2.stars',JSON.stringify({0:3}))")
    js=site/'sequel.js'
    js.write_text(js.read_text()+"\nwindow.newLevel=true;")
    page.goto(url+'index.html')
    assert page.evaluate('window.newLevel && bestStars[0]===3')
    page.evaluate("loadLevel(1);navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='release-ready')window.sawRelease=true})")
    js.write_text(js.read_text()+"\nwindow.resumedUpdate=true;")
    page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    page.wait_for_function("window.sawRelease === true",timeout=15000)
    assert page.evaluate("state==='play' && !window.resumedUpdate")
    with page.expect_navigation(timeout=15000):
        page.evaluate("state='menu'")
    assert page.evaluate('window.resumedUpdate && bestStars[0]===3')
    ctx.set_offline(True)
    page.goto(url+'index.html')
    assert page.evaluate("window.resumedUpdate && LEVELS.length===16 && bestStars[0]===3")
    assert not errors, errors
    print("Launch, resume, game deferral, offline and save tests passed.")
    ctx.close()
    server.shutdown()
