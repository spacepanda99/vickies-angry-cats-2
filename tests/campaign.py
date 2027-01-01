"""Run with python tests/campaign.py after installing Playwright and Chromium.
Checks real Matter.js shots in an isolated local browser with a fixed frame clock.
"""
import functools
import http.server
import pathlib
import shutil
import threading
from playwright.sync_api import sync_playwright

# (launch angle in degrees, power tap in frames after launch)
SHOTS = [
    [(5,85)], [(30,35)], [(25,58)], [(-1,85)],
    [(22,0)], [(33,28),(25,58)], [(8,95)], [(10,58)],
    [(-1,85),(28,35)], [(37,35)], [(37,46),(0,75)], [(-1,85)],
    [(28,35)], [(16,58)], [(8,95),(28,35)], [(40,38)]
]

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def check_aim(page):
    toggle = page.get_by_role('button', name='Precision Aim')
    for expected in (False, True, False):
        page.reload()
        assert not toggle.is_visible()
        x, y, scale = page.evaluate("""() => {
          sfx.on=false; music.on=false; loadLevel(6);
          for(let i=0;i<240;i++)step();
          render(); placeFsButton();
          return [(SLING.x-cam.x)*worldScale,(SLING.y-cam.y)*worldScale,worldScale];
        }""")
        assert toggle.get_attribute('aria-pressed') == str(expected).lower()
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x-119*scale, y+14*scale)
        assert page.evaluate('render(); dragging && !!aimTrace') == expected
        page.mouse.move(x, y)
        page.mouse.up()
        toggle.click(timeout=3000)
        assert page.evaluate('precisionAim') != expected

    # Real pointer releases on either side of the gate change. Compare the
    # preview with the contact and velocity recorded by the live game.
    for level, blocked in [(7, True), (7, False), (12, False)]:
        x, y, scale = page.evaluate("""level => {
          frame=0; loadLevel(level-1);
          for(let i=0;i<240;i++)step();
          render();
          return [(SLING.x-cam.x)*worldScale,(SLING.y-cam.y)*worldScale,worldScale];
        }""", level)
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x-129*scale, y)
        page.evaluate("""() => {
          for(let i=0;i<25;i++)step();
          render();
          if (!snapStrain || bandSnapped || upBanner) throw Error('Band warning');
        }""")
        page.mouse.move(x-119*scale, y+14*scale)
        contacts = page.evaluate("""blocked => {
          step(); render();
          if (snapStrain || bandSnapped || !dragging) throw Error('Ease off');
          if (!aimTrace) throw Error('Precision Aim missing');
          const trace=tracePull();
          if(trace.crossings.length!==devices.filter(d=>d.type==='gate').length)
            throw Error('Missing gate');
          for(let i=0; i<144 && !!arrival(trace)!==blocked; i++) step();
          render();
          if(!!arrival(tracePull())!==blocked || score || flying.length ||
             devices.some(d=>d.flash)) throw Error('Aim preview');
          return trace.crossings.map(h=>h.at);
        }""", blocked)
        page.mouse.up()
        page.evaluate("""([contacts,blocked]) => {
          const c=flying[0], gates=devices.filter(d=>d.type==='gate');
          for(let t=1;t<=contacts.at(-1);t++){
            step();
            for(let i=0;i<gates.length;i++){
              if(t<=contacts[i] && !!c.game.contacts?.has(gates[i])!==(t===contacts[i]))
                throw Error('Gate arrival frame '+t+' expected '+contacts[i]);
            }
          }
          if((c.velocity.x<0)!==blocked) throw Error('Gate forecast');
        }""", [contacts, blocked])
    print('Band recovery, gate deflection and passage checks passed.')

def check(page):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script('window.requestAnimationFrame = () => 0')
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.evaluate('''() => {
      sfx.on=false; music.on=false;
      startIntro();
      for(let i=0;i<INTRO_LEN;i++){step(); if(i%30===0) render();}
      if(state!=='play'||levelIdx!==0) throw Error("Opening transition");
    }''')
    for level, shots in enumerate(SHOTS, 1):
        result = page.evaluate('''([level,shots])=>{
          let seed=level; Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
          frame=0; loadLevel(level-1);
          const count=coonsAlive();
          for(let i=0;i<144;i++){step();if(i===38)render();}
          if(count!==coonsAlive() || score!==0)throw Error('Unstable fort '+level);
          for(const [angle,tap] of shots){
            if(phase!=='aim'||state!=='play')break;
            const len=current==='cece'?121:130, a=angle*Math.PI/180;
            pull={x:-len*Math.cos(a), y:len*Math.sin(a)};launch();
            for(let i=0;i<610&&phase==='flying'&&state==='play';i++){
              if(i===tap)usePower();
              step();
              if(i===55 || i===82) render();
              if(!coonsAlive())break;
            }
            if(!coonsAlive())break;
          }
          for(let i=0;i<95&&state==='play';i++)step();
          render();
          return [state, coonsAlive(),devices.filter(d=>d.type==='fuse'&&d.body.game.dead).length];
        }''',[level,shots])
        print(level, result, flush=True)
        if result[0] != ('outro' if level == 16 else 'won'):
            errors.append(f'Level {level} {result}')
        if level in (2,10,16) and result[2] != 3:
            errors.append(f'Missing triple on {level}')
    # Follow the actual level 16 win through the ending to the
    # winner card. Also check skipping on a wide phone.
    page.evaluate("""() => {
      if(state!=='outro' || !bestStars[15]) throw Error('Missing victory');
      while(state==='outro' && outro.t<OUTRO_LEN) {
        step();
        if(!outro || outro.t%12===0)render();
      }
      if(state!=='levels' || !finale || outro) throw Error('Ending transition');
    }""")
    original_size = page.viewport_size
    page.set_viewport_size({'width':896,'height':414})
    page.evaluate("""() => {
      resize(); startOutro();
      for(let i=0;i<60;i++)step();
      render();
    }""")
    page.mouse.click(830, 389)
    page.evaluate("step(); if(!outro || outro.t<END_CARD*60) throw Error('Skip must land on the winner card'); for(let i=0;i<90;i++)step(); render()")
    page.screenshot(path='/tmp/claude-0/s/232458722187/scratchpad/winner.png')
    page.mouse.click(830, 389)
    assert page.evaluate("state==='levels' && !!finale && !outro && !!bestStars[15]")
    page.set_viewport_size(original_size)
    print('Closing cartoon, skip and saved win passed.')
    check_aim(page)
    assert not errors,errors
    # Replay shot metadata and state snapshots without contacting Firebase.
    page.evaluate("""() => {
      let shot;
      duel={game:1,turn:0,seat:0,room:{child:()=>({set:s=>{shot=s}})}};
      loadLevel(9);
      const gate=devices.find(d=>d.type==='gate');
      const signal=gatePhase(gate);
      duelShoot('baby',{x:-115,y:45},false);
      frame+=81; duel.seat=1;duel.shotId=null;
      duelOnShot(shot);
      if(gatePhase(gate)!==signal || phase!=='flying') throw Error('Gate timing');
      loadLevel(2);
      devices[0].ball.game.on=true;
      const ball=duelWorld();
      loadLevel(2);duelApplyBodies({turn:0,l0:'cleo',b0:ball.w,gone0:ball.gone},true);
      if(!devices[0].ball.game.on) throw Error('Hoist reset');
      loadLevel(1);
      Composite.remove(engine.world,devices[0].body);
      const fuses=duelWorld();
      loadLevel(1);duelApplyBodies({turn:0,l0:'baby',b0:fuses.w,gone0:fuses.gone},true);
      if(!devices[0].body.game.dead||devices[1].body.game.dead) throw Error('Fuse state');
      duel=null;
    }""")

if __name__=='__main__':
    root=pathlib.Path(__file__).resolve().parents[1]
    with http.server.ThreadingHTTPServer(('127.0.0.1',0), functools.partial(Quiet,directory=root)) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
            check(browser.new_page(viewport={'width':960,'height':540}))
            browser.close()
