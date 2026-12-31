'use strict';

// Raccoon workshop. All coordinates here are local to the fort, like hut() and shelf().
function workshopLevels() {
  const C = ['cece','baby','cleo'], B = ['baby','cleo','cece'], H = ['cleo','cece','baby'];
  const stage = (name, cats, build, options = {}) => ({name, cats, build, ...options});
  const device = (lv, type, x, y, props = {}) => lv.devices.push({type, x, y, ...props});
  const turbo = (lv, x) => device(lv, 'turbo', x, 802);
  const fan = (lv, x) => device(lv, 'fan', x, 800);
  const bumper = (lv, x, y, vx, vy) => device(lv, 'bumper', x, y, {vx, vy});
  const gate = (lv, x, y, h, offset = 0, redFrames = 64) => device(lv, 'gate', x, y, {h, offset, redFrames});
  // The glass fuses are sensors. Each one triggers a blast at the other end of its cable.
  function fuse(lv, x, y, tx, ty, color = '#ff557f') {
    device(lv, 'fuse', x, y, {tx:tx + FORT_X, ty, color});
  }
  function triplet(lv, x, tx, y = 566, spacing = 150) {
    for (let i = 0; i < 3; i++) {
      const cy = y + (i - 1) * spacing;
      fuse(lv, x, cy, tx, cy, ['#ff557f','#ffc132','#34e4fb'][i]);
      coon(lv, tx, shelf(lv, tx, cy + 38, 135), false, true);
    }
  }
  function fort(lv, x, base = GROUND, mat = 'glass', armored = false) {
    const top = hut(lv, x, base, 174, 108, mat, 'wood');
    coon(lv, x, base, false, armored);
    return top;
  }
  function pins(lv, x, n) {
    for (let i = 0; i < n; i++) book(lv, x + i*59, 96 + i*10);
  }
  const night = {night:true};
  return [
    stage('Rocket Alley', C, lv => {
      loot(lv, 890, 365, 'goldfish'); turbo(lv, 625); pins(lv, 820, 5);
      const top = fort(lv, 1230);
      coon(lv, 1230, top); catnip(lv, 1110, GROUND);
      coon(lv, 1380, GROUND); sunbeam(lv, 460, 180);
    }),
    stage('Triple Trouble', B, lv => {
      triplet(lv, 801, 1270);
    }),
    stage('Up & Over', H, lv => {
      shelf(lv, 638, 480, 294);
      block(lv, 'stone', 976, 738, 70, 164);
      device(lv, 'crane', 1125, 543);
      coon(lv, 1125, GROUND, false, true); catnip(lv, 1190, GROUND);
      coon(lv, 1360, GROUND);
      dangle(lv,'feather',577,498,72);
    }),
    stage('Pinball Panic', C, lv => {
      bumper(lv, 790, 762, 18,-13);
      bumper(lv, 1140, 506, 19,7);
      const top = fort(lv, 1450, shelf(lv,1450,712,220));
      coon(lv,1450,top); catnip(lv,1396,top);
    }),
    stage('Blown Away', H, lv => {
      fan(lv, 820); shelf(lv, 1180, 609, 184);
      floatie(lv, 1240, 523); catnip(lv, 1180, 609);
      robovac(lv, 1050, 1490);
    }, {bird:true}),
    stage('The Claw', B, lv => {
      device(lv,'crane',1190,548);
      swingBasket(lv, 995, 291, 300); swingBasket(lv, 1390, 274, 282);
      pins(lv, 920, 4); catnip(lv, 1170, GROUND); fort(lv,1310);
      turbo(lv, 622);
    }),
    stage('Laser Laundry', C, lv => {
      turbo(lv, 665); gate(lv, 947, 625, 380, 0, 48);
      pins(lv, 1050, 4); catnip(lv,1300,GROUND);
      const top = fort(lv, 1418,GROUND,'wood',true);
      coon(lv,1418,top); mug(lv,1484,top);
    }),
    stage('The Jackhammer', H, lv => {
      shelf(lv, 700, 486, 280); bumper(lv, 1130, 442, 10,22);
      const roof = fort(lv, 1300, GROUND, 'wood');
      coon(lv,1300,roof,true); catnip(lv,1220,roof);
      fuse(lv,990,736,1300,628);
    }),
    stage('Warp Speed', C, lv => {
      loot(lv, 947, 596, 'goldfish'); turbo(lv, 575); portal(lv, 810, 754, 1140, 469);
      shelf(lv, 947, 596, 130);
      // A low split can clear the portal and catch a ride under the shelf.
      book(lv,895,96); turbo(lv,1020);
      const top = fort(lv, 1390, shelf(lv,1390,627,234), 'wood');
      coon(lv,1390,top); catnip(lv,1330,top);
      robovac(lv, 1200, 1530);
    }),
    stage('Split Decision', B, lv => {
      gate(lv, 618, 560, 228, 38);
      triplet(lv, 885, 1370, 562, 172);
      bumper(lv, 764, 757, 18,-7);
    }),
    stage('Cyclone Circus', H, lv => {
      loot(lv, 1080, 358, 'goldfish'); fan(lv, 745); bubble(lv, 1120, 503, 140);
      swingBasket(lv, 1390, 293, 270);
      coon(lv, 1130, 534); robovac(lv, 910, 1450);
      bumper(lv, 1510, 709,-19, -6);
    }),
    stage('The Gauntlet', C, lv => {
      turbo(lv, 630); gate(lv, 843, 701, 224);
      gate(lv, 1090, 701, 224, 26);
      ramp(lv, [[1150,820],[1330,694],[1330,820]]);
      const roof = fort(lv,1500, shelf(lv,1500,664,218),'wood',true);
      coon(lv,1500,roof); catnip(lv,1439,roof);
      fuse(lv,1000,444,1500,616);
    }),
    stage('Neon Arcade', B, lv => {
      bumper(lv, 810, 730, 18,-13); bumper(lv, 1210, 430, 12,18);
      fuse(lv, 1020, 532, 1420, 533);
      lookout(lv, 1420, shelf(lv,1420,570,154));
      robovac(lv, 1090, 1480); lamp(lv, 1000, GROUND);
    }, night),
    stage('Midnight Express', H, lv => {
      loot(lv, 1250, 393, 'goldfish'); fan(lv,710); portal(lv,997,440,1270,700);
      gate(lv, 1090, 664, 294);
      swingBasket(lv, 1430, 285, 250);
      const roof = fort(lv,1450,GROUND,'glass',true);
      catnip(lv,1385,roof); lamp(lv,1230,GROUND);
    }, {night:true, goggles:true}),
    stage('Kitchen Chaos', C, lv => {
      turbo(lv, 610); gate(lv, 875, 626, 370);
      robovac(lv, 1000, 1350); lamp(lv, 1480, GROUND);
      floatie(lv,1150,544); lookout(lv,1440,shelf(lv,1440,524,164));
      fuse(lv, 858, 491, 1310, 492);
    }, {night:true, fridge:true}),
    stage('Project Nine Lives', B, lv => {
      gate(lv, 686, 536, 358);
      turbo(lv, 556);
      const roof = fort(lv, 1370, GROUND, 'stone',true);
      const crown = hut(lv,1370,roof,215,136,'wood','stone');
      coon(lv,1370,roof,true); lookout(lv,1370,crown);
      fuse(lv,907,396,1370,481); fuse(lv,907,562,1370,612,'#ffc132');
      fuse(lv,907,728,1370,765,'#34e4fb');
      lamp(lv,1190,GROUND); catnip(lv,1250,GROUND);
    }, {night:true, goggles:true, mech:true})
  ];
}

let devices = [];
function installWorkshop(lv) {
  aimTrace = null;
  devices = lv.devices;
  if (LEVELS[levelIdx].mech) {
    const boss = bodies().find(b=>b.game?.boss);
    Body.setStatic(boss,true);
    boss.game.shield = true;
  }
  gateClockOffset = 0;
  for (const d of devices) {
    d.x += FORT_X;
    if (d.type === 'crane') {
      d.ball = makeBlock({mat:'yarnball', x:d.x, y:d.y, r:53, ball:true});
      Composite.add(engine.world, d.ball);
    }
    if (d.type !== 'fuse') continue;
    const b = Bodies.circle(d.x,d.y,33,{isStatic:true,isSensor:true,collisionFilter:{mask:0}});
    b.game = {kind:'fuse'};
    d.body = b;
    Composite.add(engine.world,b);
  }
}

// A gate cycles every 144 frames. The countdown lamps show how long the current phase lasts.
let gateClockOffset = 0;
const gatePhase = (d, ahead=0) => (frame + gateClockOffset + d.offset + ahead) % 144;
const gateClosed = (d, ahead=0) => gatePhase(d,ahead)<d.redFrames;
function runWorkshop(ghost, crossings, flightFrame) {
  if (!ghost) for (const d of devices) {
    if (d.flash > 0) d.flash--;
    if (d.type === 'crane' && !d.ball.game.on) {
      // A locked hoist. The network snapshot already packs the 'on' bit.
      Body.setPosition(d.ball, {x:d.x,y:d.y});
      Body.setVelocity(d.ball, {x:0,y:0});
      Sleeping.set(d.ball,true);
    }
  }
  for (const c of ghost ? [ghost] : flying) {
    const g = c.game, p = c.position;
    if (g.dead || g.done) continue;
    if (g.rocket > 0) {
      g.rocket--;
      if (c.velocity.x > 1) Body.setVelocity(c,{x:24,y:c.velocity.y});
      if (!ghost && frame%2 === 0) particles.push({type:'star',x:p.x-g.r,y:p.y+rand(-20,20),vx:-5,vy:rand(-1,1),s:rand(4,11),rot:0,vr:.15,color:pick(['#ff813b','#fff69e']),life:16,max:16});
    }
    for (const d of devices) {
      const dx = p.x-d.x, dy = p.y-d.y;
      if (ghost && (d.type==='crane' || d.type==='fuse')) continue;
      if (d.type === 'crane') {
        if (!d.ball.game.on && Math.abs(dx)<g.r+6 && p.y>285 && dy < -38) {
          d.ball.game.on=true; Sleeping.set(d.ball,false);
          addScore(500,p,'SNIP!'); sparkle(p,15); sfx.snap();
        }
        continue;
      }
      if (d.type === 'fan') {
        if (Math.abs(dx)<94 && dy<0 && dy>-403) {
          // Heavy CeCe skims the draft. A slow cat gets a push out of the column.
          g.windTicks=(g.windTicks||0)+1;
          const heavy=g.type==='cece';
          const vx=heavy ? Math.max(10,c.velocity.x) :
            (g.windTicks>15 && Math.abs(c.velocity.x)<5 ? 5 : c.velocity.x);
          const vy=heavy ? Math.max(-2.8,c.velocity.y-.46) : Math.max(-15,c.velocity.y-1.95);
          Body.setVelocity(c,{x:vx,y:vy});
        } else g.windTicks=0;
        continue;
      }
      if (d.type === 'fuse') {
        // The expanding head-shake ring can trip a pair of nearby switches.
        const reach=g.shake===42 ? 210 : g.r+33;
        if (d.body.game.dead || Math.hypot(dx,dy)>reach) continue;
        kill(d.body); d.flash = 23;
        if(LEVELS[levelIdx].mech && !devices.some(o=>o.type==='fuse'&&!o.body.game.dead)) {
          for(const b of bodies()) if(b.game?.kind==='coon'){
            b.game.shield=false; kill(b); sparkle(b.position,18);
          }
          addScore(3500,{x:d.x+300,y:482},'OVERLOAD!');
        }
        const dest = {x:d.tx,y:d.ty};
        for (const b of bodies()) if (b.game?.goggles && Vector.magnitude(Vector.sub(b.position,dest))<210) blindCoon(b);
        blast(dest,levelIdx===14?246:123,14, g.type==='baby' && powerUsed ? 520 : 260);
        sparkle(d,15); sparkle(dest,24); sfx.thud(.9);
        particles.push({type:'ring',...dest,vx:0,vy:0,s:125,life:22,max:22});
        addScore(750,d,'ZAP!');
        if (devices.filter(o=>o.type==='fuse' && o.flash>0).length===3) {
          addScore(6000,{x:d.x+110,y:525},'TRIPLE ZAP!');
          for(const o of devices) if (o.type==='fuse') sparkle(o,24);
          sfx.ding();
        }
        continue;
      }
      if (!g.contacts) g.contacts = new Set();
      let touch = false;
      if (d.type==='turbo') touch = Math.abs(dx)<84 && dy > -g.r-21;
      if (d.type==='bumper') touch = Math.hypot(dx,dy)<g.r+46;
      if (d.type==='gate') touch = Math.abs(dx)<g.r+5 && Math.abs(dy)<d.h/2+g.r;
      if (!touch) { g.contacts.delete(d); continue; }
      if (g.contacts.has(d)) continue;
      g.contacts.add(d);
      if (d.type==='gate') {
        if (ghost) { crossings.push({gate:d,at:flightFrame}); continue; }
        if (!gateClosed(d)) continue;
      }
      if (!ghost) { d.flash=14; sparkle(p,8); }
      if (d.type==='turbo') {
        g.rocket=38;
        Body.setVelocity(c,{x:24,y:-1.6});
        Body.setAngularVelocity(c, g.type === 'cece' ? .35 : 0);
        if (!ghost) sfx.tone('sawtooth',100,860,.35,.075);
      } else if (d.type==='bumper') {
        g.rocket=0;
        Body.setVelocity(c,{x:d.vx,y:d.vy}); if (!ghost) sfx.ding();
      } else {
        g.rocket=0;
        popups.push({x:d.x,y:Math.max(360,p.y-80),text:'Deflected!',life:52,big:true});
        Body.setVelocity(c,{x:-5,y:-8});
        sfx.tone('square',750,85,.23,.07);
      }
    }
  }
}

// Workshop artwork: powder-coated steel, luminous glass, chunky outlines.
const iron = '#282341';
function steelPanel(x,y,w,h,r,fill,edge=iron,lw=4) {
  rr(x,y,w,h,r); ctx.fillStyle=fill; ctx.fill();
  if(edge){ctx.strokeStyle=edge;ctx.lineWidth=lw;ctx.stroke();}
}
function wheel(x,y,r,fill,edge=iron,lw=4) {
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
  if(edge){ctx.lineWidth=lw;ctx.strokeStyle=edge;ctx.stroke();}
}
function cable(col,w,...xy) {
  ctx.beginPath();ctx.moveTo(xy[0],xy[1]);
  for(let i=2;i<xy.length;i+=2)ctx.lineTo(xy[i],xy[i+1]);
  ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();
}
function enamel(top,bottom,a,b) {
  const grad=ctx.createLinearGradient(0,a,0,b);
  grad.addColorStop(0,top);grad.addColorStop(1,bottom);return grad;
}
function chev(x,y,s,col) {
  cable(col,s*.57,x-s*.42,y-s,x+s*.45,y,x-s*.42,y+s);
}
function fuseFace(d) {
  const x=d.tx-d.x, y=d.ty-d.y, fired=d.body.game.dead;
  const color=d.flash?'#fff':fired?'#655f71':d.color;
  const wire=[0,0,x*.32,0,x*.53,y+26,x*.7,y+26,x,y];
  cable(iron,10,...wire); cable(color,5,...wire);
  if(!fired){
    const k=(frame%66)/66;
    wheel(x*k,y*k+Math.min(26,Math.max(0,(k-.32)*125),Math.max(0,(1-k)*87)),4,'#fff',null);
  }
  wheel(0,3,36,'#504369');
  wheel(0,-1,34,enamel('#dae6ef','#7e849e',-30,27));
  wheel(0,-1,26,color);
  if(fired){cable('#bdffe1',6,-11,-1,-3,8,13,-11);return;}
  ctx.shadowColor=color;ctx.shadowBlur=13;
  wheel(0,-1,21,color,'#fff',2);
  ctx.beginPath();
  for(const [a,b] of [[2,-19],[-13,2],[-2,2],[-6,17],[13,-6],[2,-6],[6,-19]])ctx.lineTo(a,b);
  ctx.closePath();ctx.strokeStyle=iron;ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#fff';ctx.fill();
}
function gateLights(d,x,y,w,ahead=0) {
  const phase=gatePhase(d,ahead), on=gateClosed(d,ahead);
  const remaining=on?1-phase/d.redFrames:(144-phase)/(144-d.redFrames);
  steelPanel(x-w/2,y-10,w,20,8,'#484560',iron,3);
  for(let i=0;i<6;i++)steelPanel(x-w/2+5+(w-8)*i/6,y-5,(w-8)/6-2,10,2,i/6<remaining?(on?'#ff4567':'#6effc8'):'#181935',null);
}
function drawWorkshop(crossings) {
  if(LEVELS[levelIdx].mech) {
    const boss=bodies().find(b=>b.game?.boss&&!b.game.dead);
    if(boss)drawMech(boss);
  }
  for(const d of devices) {
    ctx.save();ctx.translate(d.x,d.y);ctx.lineJoin='round';ctx.lineCap='round';
    const flash=d.flash||0;
    if(d.type==='crane'){
      const top=309-d.y;
      steelPanel(-51,top-16,102,34,8,'#e59935');
      for(let x=-35;x<=35;x+=23)cable(iron,9,x,top+10,x+8,top-10);
      if(!d.ball.game.on){
        cable(iron,9,0,top+16,0,-46);cable('#ffe6b2',5,0,top+16,0,-46);
        ctx.setLineDash([6,8]);cable('#c3693a',5,0,top+16,0,-46);ctx.setLineDash([]);
        for(const side of [-1,1]) {
          ctx.save();ctx.translate(side*(28+4*Math.cos(frame*.12)),top/2-12);
          ctx.scale(-side,1);chev(0,0,14,iron);chev(0,0,10,'#ffcb28');ctx.restore();
        }
      }
    }else if(d.type==='turbo'){
      steelPanel(-95,-14,190,31,11,enamel('#ffbe53','#df4c35',-16,14));
      steelPanel(-86,-11,172,20,6,'#55243b',null);
      for(let i=0;i<8;i++)chev(-70+i*20,-1,7,(i+8-Math.floor(frame/4)%8)%8<3?'#fff':'#ffae17');
      for(let i=0;i<9;i++){
        const t=(frame*.028+i*.31)%1;
        ctx.globalAlpha=(1-t)*.92;
        cable('#ffb01e',4,-84+i*18,-18-t*49,-68+i*18,-18-t*49);
      }
    } else if(d.type==='fan'){
      steelPanel(-98,-17,196,36,12,enamel('#9befff','#317cbd',-18,20));
      const plume=enamel('#7bffff00','#65fff987',-420,-15);
      ctx.fillStyle=plume;ctx.fillRect(-91,-420,182,403);
      for(let i=0;i<12;i++){
        const t=(frame*.012+i*.38)%1,x=-83+i*15;
        ctx.globalAlpha=Math.sin(t*Math.PI);
        cable('#efffff',4,x,-30-t*366,x,-80-t*366);
      }
      ctx.globalAlpha=1;
      for(const x of [-61,0,61]){
        ctx.save();ctx.translate(x,0);ctx.scale(1,.58);wheel(0,0,27,'#282b50');
        ctx.rotate(frame*.27);
        for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);steelPanel(0,-8,23,10,5,'#87faff',null);}
        wheel(0,0,6,'#fbf9ff',null);ctx.restore();
        ctx.save();ctx.translate(x,-57+Math.sin(frame*.1)*10);ctx.rotate(-Math.PI/2);chev(0,0,13,'#168a99');chev(0,0,9,'white');ctx.restore();
      }
    } else if(d.type==='bumper'){
      const k=1+flash/55;ctx.scale(k,k);
      wheel(0,6,45,'#83344c');wheel(0,0,45,enamel('#ffad9e','#eb295d',-42,44));
      wheel(0,0,34,'#ffde5c','#fff',3);wheel(0,0,27,flash?'#ff9356':'#402c5a');
      for(let i=0;i<10;i++){
        const a=frame*.03+i*Math.PI/5;
        wheel(Math.cos(a)*39,Math.sin(a)*39,2.6,'#fffbe8',null);
      }
      ctx.rotate(Math.atan2(d.vy,d.vx));chev(-6,0,13,'#ffb01e');chev(6,0,13,'white');
    } else if(d.type==='gate'){
      const ahead=crossings?.find(hit=>hit.gate===d)?.at || 0;
      const h=d.h/2, on=gateClosed(d,ahead);
      if(on){
        ctx.shadowColor='#ff1457';ctx.shadowBlur=18;
        cable('#ff2152',flash?25:11,0,-h,0,h);
        cable('#fff7f3',4,0,-h,0,h);
        ctx.shadowBlur=0;
      }else{
        ctx.setLineDash([5,14]);cable('#6affd4',3,0,-h,0,h);ctx.setLineDash([]);
      }
      for(const s of [-1,1]){
        steelPanel(-24,h*s-13,48,26,8,'#656785');
        steelPanel(-15,h*s-6,30,12,4,on?'#ff4962':'#6affd4',null);
      }
      gateLights(d,0,-h-20,80,ahead);
    } else if(d.type==='fuse') fuseFace(d);
    ctx.restore();
  }
}

// Repeat the gate signals beside the sling so a player can time a shot from across the room.
function drawGateMonitor() {
  if (state!=='play' || phase!=='aim' || cam.x>500) return;
  const gates=devices.filter(d=>d.type==='gate');
  if (!gates.length) return;
  ctx.save();ctx.translate(UW-180,172);
  steelPanel(-145,-47,290,94,23,'rgba(37,26,62,.9)','#dacfee',3);
  text(gates.length===1?'LASER':'LASERS',0,-22,23,'#f8eeff');
  gates.forEach((d,i)=>gateLights(d,(i-(gates.length-1)/2)*128,14,117));
  ctx.restore();
}

// Opening cartoon. Exterior is staged in the 1600 x 900 title frame.
const beat = (t,a,b) => ism(Math.max(0,Math.min(1,(t-a)/(b-a))));
function nightRaid(t, closing=false) {
  const ink='#191634';
  ctx.save();
  ctx.fillStyle=enamel('#161641','#78619a',0,759);ctx.fillRect(-1500,-1400,4600,3800);
  for(let i=0;i<58;i++) {
    ctx.globalAlpha=.6+.35*Math.sin(3*t+i);
    starShape(720+i*167%1300,37+i*79%459,3+i%5,'#fff6db');
  }
  ctx.globalAlpha=1;
  ctx.shadowColor='#fff0bd';ctx.shadowBlur=28;wheel(1422,164,83,'#fff6d6',null);ctx.shadowBlur=0;
  for(const [x,y,r] of [[1384,139,18],[1446,188,22],[1404,162,9]])wheel(x,y,r,'#eee1c3',null);
  for(let i=0;i<14;i++) {
    const x=620+i*120,y=474+(i*97)%105;
    steelPanel(x,y,126,245,3,'#27294e',ink);
    for(let j=0;j<3;j++) if((i+j)%3)steelPanel(x+15+j*36,y+36,18,31,2,'#b9a2a1',null);
  }
  for(let i=0;i<20;i++)wheel(700+i*85,710,90+i%4*12,'#1b3048',null);
  ctx.fillStyle='#343653';ctx.fillRect(-1200,749,4500,1900);
  for(let i=0;i<16;i++)steelPanel(-1100,i*64-201,1810,67,4,'#534e80','#383361',5);
  steelPanel(670,-400,46,1160,4,'#9187b0');
  steelPanel(61,154,542,363,18,'#bcaac0',ink,10);
  steelPanel(86,176,492,311,9,enamel('#be765f','#ffd690',165,491),ink,7);
  ctx.save();ctx.beginPath();ctx.rect(89,180,486,304);ctx.clip();
  for(let i=0;i<10;i++)cable('#e29e70',5,94+i*53,180,94+i*53,490);
  if(closing) victoryWindow(t);
  else for(const [type,x,r,i] of [['baby',164,58,0],['cece',326,91,1],['cleo',490,62,2]]) {
    const y=619-(145+r)*beat(t,2.4+i*.13,2.84+i*.13)+Math.sin(t*12+i)*4;
    drawCat(x,y,r,0,type,{mood:'fierce',k:1});
    const fx=x+r*.78,fy=y-38+Math.sin(t*20+i)*17;
    cable(ink,23,x+r*.59,y+27,fx,fy);cable(CATS[type].body,16,x+r*.59,y+27,fx,fy);
    wheel(fx,fy,19,CATS[type].body,ink,3);
    for(let j=-1;j<2;j++)wheel(fx+j*10,fy-13+Math.abs(j)*4,7,CATS[type].belly,ink,1.5);
  }
  ctx.restore();
  steelPanel(41,486,582,39,10,'#dac2b5',ink,6);
  cable('#fff0cd',5,59,492,603,492);
  if(closing) { ejectBandits(t); ctx.restore(); return; }
  // Vault off the sill, tumble, scatter, then leave the whole street empty.
  for (let i=0;i<3;i++) {
    const q=t-.91-i*.42;
    if(q<0)continue;
    const leap=Math.max(0,Math.min(1,(q-.29)/.78)), run=Math.max(0,q-1.07);
    const x=298+i*62+365*leap+run*Math.max(600,(UW/2+254)/1.98);
    const stride=run*23+i, r=i===1?65:56;
    const squash=Math.sin(Math.min(1,run/.19)*Math.PI)*.25;
    const y=539-135*beat(q,0,.29)+330*leap-157*Math.sin(Math.PI*leap)
       -Math.abs(Math.sin(stride))*22*beat(run,0,.13)+squash*r;
    ctx.save();
    if(q<.29){ctx.beginPath();ctx.rect(87,180,490,305);ctx.clip();}
    if(run>0){
      for(let j=0;j<5;j++){
        const k=(run*3+j/5)%1;
        ctx.globalAlpha=.62*(1-k);
        wheel(x-34-k*165,797-k*36,5+13*k,'#cbc1d9',null);
      }
      ctx.globalAlpha=1;
      for(const j of [-1,0,1])cable('#d1ceef',4,x-88,y-21+j*20,x-123-23*Math.sin(stride+j),y-21+j*20);
    }
    ctx.translate(x,y);ctx.scale(1+squash,1-squash);
    ctx.rotate((i===1?-.29:Math.PI*2)*leap+(i===1 ? .54 : .22)*beat(run,0,.18));
    bandit(i,r,stride,1,0,leap>0&&run===0);
    ctx.restore();
  }
  ctx.restore();
}

// Limbs and a segmented ringtail share the same stride, in opposite phases.
function bandit(i,r,stride,look,hold,air=false) {
  ctx.save();ctx.scale(r/60,r/60);
  ctx.lineCap='round';ctx.lineJoin='round';
  for(let j=0;j<12;j++){
    const k=j/11, y=32-35*k*k+13*k*Math.sin(stride*.53-k*3);
    wheel(-41-73*k,y,13+7*Math.sin(k*2.8),Math.floor(j/2)%2?'#38374a':'#9195a6',null);
  }
  for(const s of [-1,1]){
    const swing=s*Math.sin(stride),x=16*s+34*swing, y=65-21*Math.max(0,s*Math.cos(stride));
    cable('#343345',14,s*13,38,x,y,x+11,y);
    coonArm(s*37,19,s*67-14*swing,air?-46:14+27*swing,14);
  }
  drawCoon(0,0,60,0,{hp:30,maxHp:30,boss:i===1,blink:43*i,look});
  if(air||hold){
    wheel(0,26,air?8:5,iron,null);
    if(hold)coonArm(38,39,10,19,13);
  }
  ctx.restore();
}

// Blueprint scribbles are drawn in place so the plans can come to life.
function planSheet(n,age=0) {
  const chalk='#fff9dd', yellow='#ffdf46', paper='#164481', red='#ff544a';
  const ink=(...points)=>cable(chalk,5,...points);
  const note=(words,x,y,size,col=chalk,angle=0)=>{
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    text(words,0,0,size,col,{font:'Bangers',weight:400,stroke:paper,strokeW:5});
    ctx.restore();
  };
  const arrow=(x,y,cx,cy,ex,ey)=>{
    ctx.strokeStyle=yellow;ctx.lineWidth=6;
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(cx,cy,ex,ey);ctx.stroke();
    ctx.save();ctx.translate(ex,ey);ctx.rotate(Math.atan2(ey-cy,ex-cx));
    cable(yellow,6,-19,-11,0,0,-18,12);ctx.restore();
  };
  function crook(x,y,r,stunned=false) {
    ctx.save();ctx.translate(x,y);ctx.scale(r/60,r/60);
    for(const s of [-1,1])wheel(s*43,-45,17,paper,chalk,5);
    wheel(0,0,58,paper,chalk,5);
    steelPanel(-46,-20,92,33,15,chalk,null);
    for(const s of [-1,1]){
      if(stunned){
        for(const j of [-1,1])cable(paper,5,20*s-8,-4+j*9,20*s+8,-4-j*9);
      }else wheel(19*s+3,-4,7,paper,null);
    }
    wheel(0,20,7,chalk,null);
    if(stunned)wheel(0,38,7,chalk,null);
    else ink(-15,32,4,39,25,29);
    ctx.restore();
  }
  ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  steelPanel(-444,-191,888,382,8,enamel('#12396f','#1c5da0',-191,191),'#a5d9ff',5);
  for(let x=-420;x<=420;x+=30)cable('#78b9ed3b',1,x,-175,x,175);
  for(let y=-165;y<=165;y+=30)cable('#78b9ed3b',1,-425,y,425,y);
  ctx.strokeStyle='#93cbf6';ctx.lineWidth=2;ctx.strokeRect(-424,-173,848,346);
  note('PLAN '+['A','B','C'][n],-294,-96,67,chalk,-.11);
  cable(chalk,4,-385,-47,-215,-69,-352,-34);
  if(n===0){
    // The bait has already attracted the wrong animal.
    ink(-196,137,247,132,195,-124,-159,-102,-196,137);
    ink(-159,-102,-114,-144,211,-159,195,-124);
    ink(195,-124,247,132,298,101,211,-159);
    for(let x=0;x<6;x++)ink(221+x*9,-94+35*x,237+x*9,-109+35*x);
    ink(-169,-68,201,-89);ink(-151,132,-123,-68);
    crook(30,9+4*Math.sin(age*23),85);
    ctx.save();ctx.translate(29,83+5*Math.sin(age*23));ctx.rotate(-.12);
    ctx.beginPath();ctx.ellipse(0,0,69,24,0,0,7);ctx.fillStyle=yellow;ctx.fill();
    cable(yellow,12,-60,0,-94,-23,-94,21,-60,0);
    wheel(43,-4,6,paper,null);ctx.restore();
    note('BAIT',-315,49,48,yellow,-.13);arrow(-264,61,-199,104,-85,89);
    note('BURP!',317,-89,57,yellow,.16);
    cable(yellow,5,137,-31,158,-41,153,-51,183,-67);
  } else if(n===1){
    const punch=beat(age,.06,.36), contact=age>.32, end=-45+192*punch;
    steelPanel(-349,0,107,110,9,paper,chalk,6);
    for(let j=0;j<3;j++)ink(-324+j*27,23,-324+j*27,90);
    const coils=[-242,53];
    for(let j=0;j<15;j++)coils.push(-239+(end+227)*j/14,j%2?19:87);
    ink(...coils);
    const kick=contact?Math.sin(21*age)*7:0;
    crook(263+kick,33+kick,95,contact);
    steelPanel(end-24,-3,55,113,9,'#a22f43',chalk,6);
    steelPanel(end+10,-36,131,145,49,red,chalk,6);
    steelPanel(end+5,64,82,49,23,red,chalk,5);
    cable('#ffbbb0',7,end+45,-10,end+76,-13,end+94,-5);
    arrow(-181,-89,-24,-152,87,-84);
    if(contact){
      note('POW!',260,-115,78,yellow,-.13);
      for(const [x,y] of [[152,-73],[366,-38],[381,66]])starShape(x,y,22,yellow,chalk);
    }
  } else {
    const rumble=Math.sin(age*51)*3;
    ctx.save();ctx.translate(-20,rumble);
    crook(-22,-60,71);
    steelPanel(-167,59,372,61,29,paper,chalk,6);
    for(const x of [-100,128])wheel(x,125,21,paper,chalk,5);
    // A vacuum cleaner with a ludicrously large rocket strapped to it.
    steelPanel(-191,-8,343,80,21,paper,chalk,6);
    ink(141,-7,240,31,141,71);
    ink(-191,9,-230,-12,-230,75,-191,54);
    const tip=-367+rumble*6;
    cable(yellow,8,-233,6,-311,-7,-285,17,tip,32,-285,48,-313,71,-232,57);
    for(const x of [-135,86])ink(x,-6,x,70);
    note('VAC–2',-19,30,56);
    ctx.restore();
    arrow(96,-61,202,-118,316,-23);
    const pop=beat(age,.18,.34);
    if(pop){
      ctx.save();ctx.translate(252,76);ctx.rotate(-.22);
      const scale=1+.36*(1-pop);
      ctx.scale(scale,scale);ctx.globalAlpha=pop;
      steelPanel(-148,-49,296,98,8,'#ffee57','#fff8c4',6);
      text('GENIUS!',0,2,79,'#17386d',{font:'Bangers',weight:400});
      ctx.restore();
    }
  }
  if(n<2&&age>.52){
    const k=beat(age,.52,.63);
    ctx.save();ctx.translate(-307,76);ctx.rotate(-.23);
    ctx.globalAlpha=k;ctx.scale(1.5-.5*k,1.5-.5*k);
    for(const s of [-1,1]){
      cable(chalk,24,-51,56*s,56,-51*s);
      cable(red,16,-51,56*s,56,-51*s);
    }
    ctx.restore();
  }
  ctx.restore();
}

function briefing(t) {
  ctx.save();
  ctx.fillStyle=enamel('#13132d','#58497c',0,640);ctx.fillRect(-1600,-1500,4800,4200);
  // Close-up behind the fence. A pool of lamplight falls over the plans.
  for(let j=-13;j<27;j++){
    const x=j*124;
    steelPanel(x,10+(j%4)*15,122,610,24,j%2?'#332c54':'#3f345e',iron,5);
    wheel(x+62,128,7,'#756584',iron,2);
  }
  const glow=ctx.createRadialGradient(800,427,100,800,427,755);
  glow.addColorStop(0,'#ffce6590');glow.addColorStop(1,'#ffd26b00');
  ctx.fillStyle=glow;ctx.fillRect(0,-280,1600,1350);
  for(let i=0;i<7;i++)steelPanel(-1300,454+i*80,4600,81,5,i%2?'#89564d':'#995e50',iron,4);
  ctx.translate(800,604);ctx.scale(1.045+.012*t,1.045+.012*t);
  const turn=Math.max(0,t-.12), n=Math.min(2,Math.floor(turn)), age=turn-n;
  const k=n===2?0:beat(age,.77,1), laugh=beat(t,2.55,2.8);
  for(const i of [0,2,1]){
    const s=i-1,r=s?113:137,x=s*372;
    const y=(s?-236:-314)+9*Math.sin(5*t+i)-laugh*Math.abs(Math.sin(t*18+i))*18;
    drawCoon(x,y,r,-s*.23+Math.sin(t*6+i)*.07,{hp:30,maxHp:30,blink:i*47,boss:!s,look:-s*.65+.33*Math.cos(turn*6.28),lookY:.75});
    if(laugh)wheel(x,y+.44*r,(8+8*Math.abs(Math.sin(t*17+i)))*laugh,iron,null);
  }
  for(const s of [-1,1]){
    ctx.save();ctx.translate(s*559,49);ctx.rotate(s*.28);
    for(let i=0;i<3;i++){
      const x=(i-1)*44;
      steelPanel(x-20,-144+i*26,40,268,14,'#95cbff','#204781',4);
      wheel(x,-130+i*26,17,'#3f70ae','#ddfaff',4);
      steelPanel(x-21,-18+i*26,42,24,5,'#ee9952',iron,2);
    }
    ctx.restore();
  }
  for(let j=7;j>0;j--){
    ctx.save();ctx.translate(2*j,6*j);ctx.rotate(.024*Math.sin(j));
    steelPanel(-444,-191,888,382,8,'#b5e4ff','#255080',4);ctx.restore();
  }
  if(!k)planSheet(n,age);
  else {
    planSheet(n+1);
    // The lifted right edge curls under the paw as the sheet peels away.
    const x=444-888*k, lift=Math.sin(k*Math.PI);
    ctx.save();ctx.beginPath();ctx.rect(-450,-200,x+450,400);ctx.clip();planSheet(n,age);ctx.restore();
    ctx.beginPath();ctx.moveTo(x,-191);ctx.quadraticCurveTo(x+70*lift,-25,x,191);
    ctx.lineTo(x-306*lift,160-64*lift);
    ctx.quadraticCurveTo(x-175*lift,-20,x-269*lift,-190-106*lift);
    ctx.closePath();ctx.fillStyle=enamel('#effdff','#73b8ec',-193,182);ctx.fill();
    ctx.strokeStyle='#235087';ctx.lineWidth=4;ctx.stroke();
  }
  coonArm(-391,-184,-420,-99,34);
  coonArm(396,-179,423-264*Math.sin(k*Math.PI),-83-89*Math.sin(k*Math.PI),34);
  coonArm(-89,-253,-152,-181,32);
  coonArm(89,-255,155,-184,32);
  if(laugh)for(const s of [-1,1]){
    ctx.save();ctx.translate(535*s,-411+14*Math.sin(t*15+s));ctx.rotate(s*.25);
    text('HEH HEH!',0,0,56,'#ffd951',{font:'Bangers',weight:400,stroke:iron,strokeW:9});
    ctx.restore();
  }
  ctx.restore();
}

function morningRaid(t) {
  ctx.save();
  // Keep the sill, sleeping cats and entire path inside the shot on phones.
  const scale=Math.min(worldScale,canvas.width/1280);
  const width=canvas.width/scale, pan=90+193*beat(t,1.2,5.8);
  ctx.setTransform(scale,0,0,scale,(-pan+Math.max(0,width-1490)/2)*scale,canvas.height/2-555*scale);
  drawBackdrop(0);
  ctx.fillStyle='rgba(255,202,103,.12)';ctx.fillRect(0,-400,2500,1400);
  ctx.fillStyle='rgba(255,246,184,.34)';
  ctx.beginPath();ctx.moveTo(239,230);ctx.lineTo(639,230);ctx.lineTo(1170,818);ctx.lineTo(637,818);ctx.closePath();ctx.fill();
  for(let j=0;j<46;j++)wheel(465+j*53%437+10*Math.sin(t+j),399+(j*137+t*16)%384,1+j%3,'#fff9cbab',null);
  // A deeper stretch of floor behind the cushion for the tiptoe path.
  ctx.fillStyle=enamel('#e7b27d','#d49b62',676,820);
  ctx.fillRect(0,670,2500,152);
  steelPanel(0,651,2500,20,1,'#fff2cf','#d2b78f',2);
  for(let row=0;row<5;row++){
    const y=670+row*31;
    cable('#bd865b',2,0,y,2500,y);
    for(let x=62+row%2*162;x<2500;x+=324)cable('#bd865b',2,x,y,x+3,y+30);
  }
  ctx.fillStyle='#fff7ae45';ctx.beginPath();
  for(const [x,y] of [[488,671],[957,671],[1170,818],[637,818]])ctx.lineTo(x,y);
  ctx.fill();
  // Pause mid-stride when CeCe shifts on her cushion.
  const pause=beat(t,3.24,3.44)-beat(t,4.41,4.65);
  const walk=t-Math.max(0,Math.min(1.22,t-3.34));
  for(let i=2;i>=0;i--){
    const q=walk-.52*i-.21;
    if(q<0)continue;
    const rise=beat(q,0,.48), hop=Math.max(0,Math.min(1,(q-.67)/.74));
    const steps=Math.max(0,q-1.41),stride=steps*11+i;
    const x=494-i*71*(1-hop)+66*hop+157*steps+256*Math.max(0,walk-3.4);
    if(hop>0){
      ctx.fillStyle='rgba(76,40,34,'+(.17*hop)+')';
      ctx.beginPath();ctx.ellipse(x,704,54,9,0,0,7);ctx.fill();
    }
    const y=611-159*rise+202*hop-104*Math.sin(Math.PI*hop)-8*Math.abs(Math.sin(stride))-pause*12;
    ctx.save();
    if(q<.67){ctx.beginPath();ctx.rect(231,110,419,398);ctx.clip();}
    ctx.translate(x,y);ctx.scale(.68,.68);ctx.rotate(.11*Math.sin(stride)-.13*pause);
    bandit(i,60,stride,pause ? .98 : .67,pause,hop>0&&hop<1);
    // Soft rolled plans and no metal tools.
    if(i===2){
      ctx.rotate(-.29);steelPanel(-76,20,168,31,14,'#629ce5',iron,3);
      wheel(78,35,14,'#22488b','#dcf4ff',4);
      steelPanel(-8,20,28,31,4,'#ffc343',iron,2);
    }
    ctx.restore();
  }
  steelPanel(710,766,467,69,34,'#9963b7');
  steelPanel(715,762,457,50,25,'#cfa3e1','#734690',3);
  for(const [type,x,r,i] of [['baby',795,52,0],['cece',943,84,1],['cleo',1090,56,2]]){
    const twitch=i===1?beat(t,3.12,3.46)-beat(t,3.67,4.15):0;
    const y=797-r+3*Math.sin(t*3+i)-twitch*15;
    sleepyEyes=true;
    drawCat(x,y,r,-.1+.26*twitch,type,{calm:true});
    sleepyEyes=false;
    const z=(t*.64+i*.26)%1;
    ctx.globalAlpha=Math.sin(Math.PI*z);
    text('z',x+r*.68+z*33,y-r-8-52*z,21+z*15,'white',{stroke:'#563774',strokeW:4});
    ctx.globalAlpha=1;
  }
  ctx.restore();
}

const PLANS_AT=5.15, MORNING_AT=8.95;
function drawIntroUI(){
  const t=intro.t/60;
  if(t<PLANS_AT)nightRaid(t);
  else if(t<MORNING_AT)briefing(t-PLANS_AT);
  else morningRaid(t-MORNING_AT);
  let title='';
  if(t<2.45)title="Previously on Vickie’s Angry Cats…";
  if(t>=MORNING_AT && t<MORNING_AT+2.4)title='The next morning…';
  if(title)text(title,800,86,62,'#fff7d9',{stroke:iron,strokeW:12});
  const fade=Math.max(1-beat(t,0,.27),1-beat(Math.abs(t-PLANS_AT),0,.24),
    1-beat(Math.abs(t-MORNING_AT),0,.35),beat(t,INTRO_LEN/60-.38,INTRO_LEN/60));
  ctx.fillStyle='rgba(15,12,39,'+fade+')';
  ctx.fillRect(-1600,-1600,4800,4200);
  text('Tap to skip',1558,852,27,'white',{stroke:iron,strokeW:6,align:'right'});
}
function updateIntro(){
  const f=++intro.t;
  if(f===170)sfx.cat(pick(CAT_SOUNDS.chatter.cece),.55);
  if(f>=INTRO_LEN)endIntro();
}

// Plan B's three live wires run a shield around the pilot. Powering down
// the last one overloads the machine, even if the cats did it across turns.
function drawMech(boss) {
  const live=devices.filter(d=>d.type==='fuse'&&!d.body.game.dead);
  if(!live.length)return;
  const tint=live[0].color;
  ctx.save();ctx.translate(boss.position.x,boss.position.y);ctx.lineCap='round';ctx.lineJoin='round';
  for(const s of [-1,1]){
    ctx.save();ctx.scale(s,1);
    const lift=18*Math.sin(frame*.05+s);
    cable(iron,26,77,0,137,-34,169,7+lift);
    cable('#94a8c3',14,77,0,137,-34,169,7+lift);
    wheel(137,-34,17,'#697992');wheel(137,-34,7,tint,null);
    const y=12+lift;
    cable(iron,17,173,y,199,y+14,196,y+40);
    cable('#f0a52d',10,173,y,199,y+14,196,y+40);
    cable(iron,17,167,y,146,y+16,154,y+42);
    cable('#f0a52d',10,167,y,146,y+16,154,y+42);
    wheel(169,y,16,'#5e7391');
    ctx.translate(85,0);ctx.rotate(frame*.027);
    for(let i=0;i<10;i++){ctx.rotate(Math.PI/5);steelPanel(-5,-41,11,20,2,'#8b99b0',iron,3);}
    wheel(0,0,32,'#607591');wheel(0,0,18,'#b5cde2');wheel(0,0,8,tint);
    ctx.restore();
  }
  wheel(0,0,87,'#282341');
  wheel(0,0,79,'#473a65',tint,6);
  ctx.shadowColor=tint;ctx.shadowBlur=11;
  for(let i=0;i<3;i++){
    const a=frame*.018+i*2*Math.PI/3;
    ctx.beginPath();ctx.arc(0,0,73,a,a+1.6);ctx.strokeStyle='#d5ffff';ctx.lineWidth=3;ctx.stroke();
  }
  ctx.restore();
}
function mechMeter(){
  if(!LEVELS[levelIdx].mech || state!=='play' || duel)return;
  const fuses=devices.filter(d=>d.type==='fuse');
  ctx.save();ctx.translate(Math.min(UW*.41, UW-1095),52); // leave room for both top buttons
  steelPanel(-159,-30,318,60,24,'#2d2248','#c6a7ff',3);
  text('SHIELD',-83,0,28,'#fff');
  fuses.forEach((d,i)=>wheel(0+i*56,0,16,d.body.game.dead?'#60596d':d.color,'#fff',3));
  ctx.restore();
}

// A single unpowered flight, stopped at the first solid hit. A private Matter
// world keeps rolling friction, launch spin and floor bounces true to the shot.
// Reuse the arc while holding still. Gate times are checked separately each frame.
let aimTrace;
function tracePull() {
  if (aimTrace && aimTrace.world===engine && aimTrace.type===current &&
      aimTrace.x===pull.x && aimTrace.y===pull.y) return aimTrace;
  const points=[], crossings=[];
  const sim=Engine.create({positionIterations:10,velocityIterations:8});
  const cat=makeCat(current,SLING.x+pull.x,SLING.y+pull.y);
  const solids=bodies().filter(b=>b.game && !b.isSensor && !b.game.dead);
  Composite.add(sim.world,[makeFloor(),cat]);
  Body.setVelocity(cat,launchVel(current,pull));
  if(current==='cece')Body.setAngularVelocity(cat,-pull.x*.0012);
  for(let i=0;i<155;i++){
    const p=cat.position;
    if(p.x<0||p.x>WORLD_W||i>12&&cat.speed<.35&&p.y>GROUND-cat.game.r-3)break;
    points.push({x:p.x,y:p.y});
    if(p.x>700 && Matter.Query.collides(cat,solids).length)break;
    if(inBubble(p.x,p.y)){
      Body.applyForce(cat,p,{x:0,y:-cat.mass*sim.gravity.scale});
      Body.setVelocity(cat,Vector.mult(cat.velocity,.996));
      Body.setAngularVelocity(cat,cat.angularVelocity*.98);
    }
    runWorkshop(cat,crossings,i+1);
    updatePortals(cat);
    Engine.update(sim,STEP);
    if(cat.speed>MAX_SPEED)Body.setVelocity(cat,Vector.mult(cat.velocity,MAX_SPEED/cat.speed));
    if(p.y>GROUND-cat.game.r-3)Body.setVelocity(cat,{x:cat.velocity.x*(CATS[current].rollDrag||.99),y:cat.velocity.y});
  }
  aimTrace={world:engine,type:current,x:pull.x,y:pull.y,points,crossings};
  return aimTrace;
}

function arrival(trace) {
  // Which gate would close on this flight if the player released right now?
  return trace.crossings.find(hit=>gateClosed(hit.gate,hit.at));
}
function drawTrajectory(){
  if(Math.hypot(pull.x,pull.y)<=25)return;
  const trace=tracePull(), blocked=arrival(trace);
  ctx.save();
  for(let i=5;i<Math.min(76,blocked?.at||Infinity,trace.points.length);i+=4){
    const p=trace.points[i];
    ctx.globalAlpha=1-i/112;
    wheel(p.x,p.y,6-i*.033,snapStrain?'#ff7061':'white','#403263',1.8);
  }
  ctx.restore();
}

function drawAimWindow() {
  const trace=tracePull(), blocked=arrival(trace), warn=snapStrain>0;
  const signal=warn||blocked?'#ff7681':trace.crossings.length?'#79ffd2':'#ffdc66';
  const power=Math.round(100*Math.hypot(pull.x,pull.y)/(current==='cece'?SNAP_PULL:MAX_PULL));
  const left=UW-730, top=120, w=692, h=267;
  ctx.save();ctx.translate(left,top);
  steelPanel(-6,-6,w+12,h+60,24,'#142146ee','#a1caf8',4);
  ctx.save();rr(0,0,w,h,19);ctx.clip();
  ctx.fillStyle=enamel('#152d5c','#21538b',0,h);ctx.fillRect(0,0,w,h);
  for(let i=0;i<w;i+=37)cable('#88cdff22',2,i,0,i,h);
  for(let i=0;i<h;i+=37)cable('#88cdff22',2,0,i,w,i);
  // Live positions, including moving platforms. The dotted line is an estimate,
  // since the target can move and a power tap changes the trajectory.
  const z=.425, ox=720;
  ctx.translate(-ox*z,h-18-GROUND*z);ctx.scale(z,z);
  cable('#badeff',5,ox,GROUND,2500,GROUND);
  drawBubbles(); drawPortals(); drawWorkshop(trace.crossings);
  for(const s of swings)if(!s.cut)cable('#ffe9b3',5,s.ax,s.ay,s.basket.position.x,s.basket.position.y);
  for(const b of bodies()){
    const g=b.game;
    if(!g || g.dead || b.position.x<ox-95)continue;
    if(g.kind==='block')drawBlock(b);
    if(g.kind==='balloon')drawBalloon(b);
    if(g.kind==='coon')drawCoon(b.position.x,b.position.y,g.r*1.16,b.angle,g);
  }
  const stop=blocked?blocked.at-1:trace.points.length-1;
  let prev=null;
  for(let i=0;i<=stop;i++){
    const p=trace.points[i];
    if(!prev || Math.hypot(p.x-prev.x,p.y-prev.y)>36){
      wheel(p.x,p.y,9,'white','#152146',3);
      prev=p;
    }
  }
  const last=trace.points[stop];
  if(last){
    wheel(last.x,last.y,22,signal,'#142146',5);
    if(blocked)for(const s of [-1,1])cable('#262143',6,last.x-9,last.y+s*9,last.x+9,last.y-s*9);
  }
  ctx.restore();
  const label=warn?'Ease off!':blocked?'Gate blocked':trace.crossings.length?'Gate clear':CATS[current].name;
  text(label,18,h+26,35,signal,{align:'left'});
  const bar=warn?1-snapStrain/SNAP_DELAY:Math.min(1,power/100);
  steelPanel(247,h+18,300,15,7,'#49577c',null);
  if(bar>.05)steelPanel(247,h+18,300*bar,15,7,signal,null);
  text(warn?'SNAP!':power+'%',w-18,h+26,31,signal,{align:'right'});
  ctx.restore();
}

// Closing cartoon. Only two of the three intruders come back out.
const BIN_AT=3.3, PARTY_AT=6.8, END_CARD=10.6, CLOSET_AT=12.3, REPLY_AT=18.7, TEASER_AT=21.6;
const OUTRO_LEN=24*60;

function victoryWindow(t) {
  for(const [type,x,r,delay] of [['baby',165,58,1.62],['cleo',488,62,1.72],['cece',317,93,.77]]) {
    const shove=type==='cece'?beat(t,1.38,1.64)-beat(t,1.64,2.04):0;
    const y=625-(155+r)*beat(t,delay,delay+.42)+Math.sin(t*7+x)*3;
    drawCat(x+shove*64,y,r,shove*.33,type,t<1.75?{mood:'fierce'}:{mood:'happy'});
    if(shove) {
      cable(iron,46,x+54,y+25,x+72+shove*105,y+22);
      cable(CATS.cece.body,37,x+54,y+25,x+72+shove*105,y+22);
      wheel(x+72+shove*105,y+22,23,'#fff8e7',iron,3);
    }
  }
}
function ejectBandits(t) {
  for(const i of [0,1]){
    const start=i ? 1.62 : .18, q=t-start;
    if(t<(i ? .52 : 0))continue;
    const u=Math.max(0,Math.min(1,q/.86)), skid=beat(q,.86,1.52);
    const stuck=i && q<0, r=i?83:65;
    const x=(i?519:285)+u*(i?687:646)+skid*(i?185:105)+(stuck?Math.sin(t*35)*6:0);
    const y=410+295*u*u-205*4*u*(1-u)-43*Math.sin(skid*Math.PI)+(stuck?153*(1-beat(t,.52,.92)):0);
    ctx.save();
    if(stuck && t<.92){ctx.beginPath();ctx.rect(80,168,540,320);ctx.clip();}
    if(u>.75){
      ctx.globalAlpha=(u-.75)*.8;ctx.beginPath();ctx.ellipse(x,790,105,14,0,0,7);ctx.fillStyle='#11112c';ctx.fill();ctx.globalAlpha=1;
    }
    if(q>.14 && u<1)for(let n=-1;n<=1;n++)cable('#ffe9b5',5,x-140,y+n*24,x-230+24*n,y+n*24-18);
    ctx.translate(x,y);ctx.rotate(2*Math.PI*u+.28*Math.sin(q*24)*(stuck?1:0)+skid*.48);
    const squash=.25*Math.sin(Math.PI*beat(q,.86,1.03));
    ctx.scale(1+squash,1-squash);
    if(i)ctx.scale(-1,1); // keep his ringtail outside, clear of CeCe's paw
    bandit(i,r,t*23,i?1:-1,0,u<1);
    if(stuck&&t>1)for(const s of [-1,1])cable('#b9f5ff',8,78*s,-68,102*s,-93);
    ctx.restore();
    if(i && q>=0 && q<.33){
      const k=beat(q,0,.33);
      starShape(466,417,52*(1-k),'#fff696','#eb7f35');
    }
    if(skid)for(let j=0;j<3;j++){
      const a=5*t+j*2.094;
      starShape(x+93*Math.cos(a),y-r*1.7+21*Math.sin(a),15,'#ffdc53','#a55c21');
    }
  }
}

function radioProp(x,y,angle,live) {
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);
  steelPanel(-39,-145,14,109,7,'#45405e',iron,5);
  steelPanel(12,-81,25,30,5,'#c6553d',iron,5);
  steelPanel(-54,-67,108,155,17,'#ffad34',iron,7);
  steelPanel(-41,-53,82,54,9,'#3b3950');
  for(let i=0;i<3;i++)cable('#9495ad',5,-28,-41+i*13,28,-41+i*13);
  steelPanel(-40,14,80,28,6,'#294754');
  for(let i=0;i<8;i++){
    const h=live?5+13*Math.abs(Math.sin(frame*.29+i*2)):3;
    cable('#88ffcd',5,i*9-32,36,i*9-32,36-h);
  }
  ctx.shadowBlur=live?20:0;ctx.shadowColor='#ff2600';
  wheel(-21,62,10,live?'#ff4338':'#783c33',iron,3);ctx.shadowBlur=0;
  cable(iron,5,1,62,34,62);
  if(live)for(let j=0;j<3;j++){
    ctx.beginPath();ctx.arc(-32,-141,28+j*17+4*Math.sin(frame*.6),-2.6,-.52);
    ctx.strokeStyle='#ffdf67';ctx.lineWidth=6;ctx.stroke();
  }
  ctx.restore();
}

function alleyPartner(x,y,i,t,reply,grin) {
  ctx.save();ctx.translate(x,y);ctx.rotate((i ? -.14 : .14)*(1-grin)+.05*Math.sin(t*5));
  const r=i?152:139;
  drawCoon(0,0,r,0,{boss:!!i,helmet:!i,blink:43*i,hp:30,maxHp:30,look:reply?(i?-1:1):.88,lookY:1});
  // Soot, a plaster and, finally, two very guilty smiles.
  for(const s of [-1,1])for(let j=0;j<3;j++)cable('#39334c99',9,s*(88+j*7),43-j*10,s*(106+j*6),39-j*10);
  ctx.save();ctx.translate(i?91:-89,-53);ctx.rotate(i ? .5 : -.55);
  steelPanel(-36,-13,72,26,10,'#ffd097','#77524b',3);steelPanel(-12,-12,24,24,2,'#cf9075',null);ctx.restore();
  ctx.translate(0,.45*r);
  ctx.fillStyle='#ece8df';ctx.beginPath();ctx.ellipse(0,0,r*.4,r*.15,0,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(-36-31*grin,10-30*grin);
  ctx.quadraticCurveTo(0,-23+61*grin,36+31*grin,10-30*grin);
  if(grin>0){
    ctx.quadraticCurveTo(0,-23+145*grin,-36-31*grin,10-30*grin);
    ctx.fillStyle='white';ctx.fill();
  }
  ctx.lineWidth=6;ctx.strokeStyle=iron;ctx.stroke();
  if(grin>.9)for(let j=-1;j<=1;j++)cable('#514862',3,j*24,10-j*j*5,j*24,28-j*j*7);
  ctx.restore();
}
function getawayBin(x,y,open) {
  ctx.save();ctx.translate(x,y);
  steelPanel(-212,0,424,412,48,enamel('#759bb0','#304862',0,400),iron,10);
  for(let j=-2;j<=2;j++)steelPanel(j*77-14,46,28,308,14,'#44617e','#91b9ca',4);
  steelPanel(-230,-14,460,43,17,'#98bfd5',iron,8);
  // Fish skeleton painted on the can.
  ctx.save();ctx.translate(0,158);ctx.rotate(-.22);
  wheel(0,0,90,'#28465b','#7f9faf',6);
  cable('#ffefbf',9,-64,0,49,0);wheel(-49,0,24,'#ffefbf',null);wheel(-55,-4,5,iron,null);
  for(let j=-1;j<2;j++)cable('#ffefbf',7,j*19+11,-23,j*19,0,j*19+11,23);
  cable('#ffefbf',9,63,-21,39,0,63,21,63,-21);ctx.restore();
  ctx.translate(216,-17);ctx.rotate(open*1.37);
  steelPanel(-262,-62,92,56,14,'#8eb4ce',iron,8);
  steelPanel(-452,-34,468,49,19,'#6789a6',iron,8);
  cable('#c2deea',6,-430,-23,-3,-23);ctx.restore();ctx.restore();
}

function backAlley(t,reply=false) {
  const grin=reply?beat(t,1.05,1.55):0;
  ctx.save();ctx.fillStyle=enamel('#121338','#5d5189',0,715);ctx.fillRect(-1800,-1400,5200,4000);
  for(let j=0;j<60;j++)starShape(j*157%2000-180,j*67%231,2+j%4,'#fffcda');
  wheel(1350,127,80,'#fff6ca',null);
  for(let j=-11;j<25;j++)steelPanel(j*146,191+18*Math.sin(j*7),145,581,21,j%2?'#413657':'#483d64','#211d42',6);
  ctx.fillStyle='#25223e';ctx.fillRect(-1800,746,5200,1500);
  const zoom=reply?1+.19*beat(t,0,2.4):1;
  ctx.translate(800,450);ctx.scale(zoom,zoom);ctx.translate(-800,-450);
  const nod=reply?0:Math.sin(Math.PI*beat(t,.65,1.04))*30;
  for(const i of [0,1]){
    const x=i?764:385, y=(i?370:404)+nod-32*grin+6*Math.sin(6*t+i);
    const side=i?1:-1;
    for(let j=0;j<16;j++){
      const k=j/15;
      wheel(x+side*(59+157*k),673-129*k*k+12*k*Math.sin(t*4),28+10*Math.sin(k*3),Math.floor(j/3)%2?'#434152':'#838397',null);
    }
    for(const s of [-1,1]){
      cable('#484658',48,x+45*s,658,x+61*s,758,x+87*s,758);
      wheel(x+s*60,748,25,'#353344',null);
    }
    wheel(x,588,119,'#777e8b','#323343',7);wheel(x,609,82,'#e0d7cb',null);
    coonArm(x+side*93,536,x+side*130,626,48);
    alleyPartner(x,y,i,t,reply,grin);
    if(!reply)for(let j=0;j<3;j++){
      const a=5*t+2.094*j;
      starShape(x+138*Math.sin(a),y-(i?264:186)+23*Math.cos(a),19,'#ffd436','#8e4d32');
    }
  }
  if(!reply) {
    const lift=beat(t,.96,1.29), u=Math.max(0,Math.min(1,(t-1.29)/1.21));
    const x=544+686*(1-(1-u)**2), y=614-71*lift+292*u*u-322*4*u*(1-u);
    const toss=beat(t,1.14,1.4),drop=beat(t,1.58,2.05);
    for(const i of [0,1]){
      const px=i?680:470;
      coonArm(px,548,px+134*toss-161*drop,607-71*lift-111*toss+210*drop,46);
    }
    if(u<1)for(let j=0;j<6;j++){
      ctx.save();ctx.translate(x+(j-3)*10*u,y-j*6-38*u*Math.sin(j*3));ctx.rotate(-.08+u*(j*.23-1.44));
      const size=.48-.2*u;
      ctx.scale(size,size);
      if(j===5)planSheet(0,.6);
      else steelPanel(-444,-191,888,382,9,j%2?'#4da1ee':'#bcdeff','#204984',6);
      ctx.restore();
    }
    if(!u)for(const px of [361,739])coonPaw(px,610-71*lift,200);
  } else {
    const up=beat(t,0,.52);
    coonArm(685,548,598,644-132*up,45);
    radioProp(578,609-128*up,-.18,t<1.12);
    coonPaw(612,638-128*up,174);
    if(t>1.65)starShape(822,418,24*Math.sin(Math.PI*beat(t,1.65,2.12)),'#fffec9');
  }
  const open=reply?0:beat(t,.82,1.33)-beat(t,2.46,2.72)+.1*Math.sin(Math.PI*beat(t,2.72,2.94));
  getawayBin(1241,504,open);
  getawayBin(76,625,0);
  if(reply)getawayBin(522,743,0);
  if(!reply && t>2.69 && t<3.24){
    const b=beat(t,2.69,3.24);
    ctx.globalAlpha=1-b*b;
    text('CLUNK!',1215,328-75*b,87,'#ffdb5d',{font:'Bangers',weight:400,stroke:iron,strokeW:14});
  }
  ctx.restore();
}

// One continuous room. After the false ending the camera leaves the cushion
// behind and pushes in on the sliding closet door across the room.
function moonRoom(t) {
  ctx.fillStyle=enamel('#242451','#726695',0,675);ctx.fillRect(-1500,-1800,5700,4400);
  for(let x=-1200;x<3480;x+=95)cable('#fff2fa0b',35,x,0,x,670);
  ctx.fillStyle=enamel('#4c3959','#201d3d',650,975);ctx.fillRect(-1500,650,5700,1600);
  for(let y=680;y<1270;y+=83)cable('#211e3b',4,-1300,y,3600,y);
  steelPanel(-1500,621,5300,43,3,'#70638f','#312747',5);
  steelPanel(452,-70,684,495,18,'#aaa3bd',iron,9);
  steelPanel(473,-42,642,432,4,enamel('#161744','#9476ab',0,420),iron,7);
  for(let j=0;j<34;j++)starShape(495+j*183%590,28+j*71%345,2+j%4,'#ffeccf');
  ctx.shadowColor='#fdf5c6';ctx.shadowBlur=35;wheel(925,133,71,'#fff6d2',null);ctx.shadowBlur=0;
  for(let i=0;i<10;i++)wheel(490+i*66,387,37+i%4*12,'#29284b',null);
  cable('#9287ab',20,796,-20,796,410);cable('#9287ab',19,468,255,1120,255);
  steelPanel(418,393,745,31,12,'#c7bad4',iron,6);
  for(const x of [430,1158]){
    for(let j=-1;j<=1;j++)steelPanel(x+j*44,-145,67,604,32,j?'#674b8b':'#88669d','#442f65',5);
    steelPanel(x-83,292,170,39,15,'#f3b060',iron,6);
  }
  // Sofa, cushions and rug.
  for(const x of [321,1280])steelPanel(x,522,64,187,19,'#412942');
  steelPanel(241,324,1115,324,106,'#35274e',iron,9);
  for(let j=0;j<3;j++){
    const x=297+j*333;
    steelPanel(x,310,338,284,68,enamel('#6387a5','#3d507b',315,550),'#282649',7);
    wheel(x+169,403,13,'#394b73','#8ea4b5',3);
  }
  steelPanel(244,524,1109,127,54,'#60809e','#252348',8);
  for(const x of [213,1221])steelPanel(x,434,168,237,66,'#475d88','#252348',8);
  for(let i=0;i<3;i++){
    ctx.beginPath();ctx.ellipse(794,755,761-i*39,129-i*12,0,0,7);ctx.fillStyle=['#232346','#ae7082','#814d78'][i];ctx.fill();
  }
  for(const x of [132,1467]){
    ctx.save();ctx.translate(x,221);ctx.rotate(x<500?-.09:.08);
    steelPanel(-98,-117,196,234,14,'#b88459','#39284b',6);
    steelPanel(-78,-96,156,192,4,'#4d3f74','#ffe1ac',4);
    menuLoot(x<500?'fish':'yarn',0,-4,-.45,3.7);ctx.restore();
  }
  const glow=ctx.createRadialGradient(812,446,84,812,446,690);
  glow.addColorStop(0,'#d7e6ff36');glow.addColorStop(1,'#c4e4ff00');
  ctx.fillStyle=glow;ctx.fillRect(0,0,1600,900);
  for(let i=0;i<31;i++)wheel(340+i*379%976+12*Math.sin(t+i),55+(i*117+t*15)%650,1+i%3,'#fff6c978',null);
}
function nap(type,x,y,r,t,i) {
  const breath=Math.sin(t*3+i)*3;
  sleepyEyes=true;
  drawCat(x,y+breath,r,(i-1)*.18,type,{calm:true});
  sleepyEyes=false;
  const z=(t*.65+.34*i)%1;
  ctx.save();ctx.globalAlpha=Math.sin(z*Math.PI);
  text('z',x+r*.56+z*45,y-r-10-z*78,31+25*z,'#e9f3ff',{stroke:'#39305c',strokeW:5});
  ctx.restore();
}
function victoryLap(t) {
  moonRoom(t);
  const swat=Math.abs(Math.sin(t*4.1)), bite=Math.pow(Math.max(0,Math.sin(t*6)),2);
  drawCat(429,501-41*swat,101,-.12+.2*swat,'baby',{mood:'happy'});
  cable('#bab8c4',32,479,555,533+53*(1-swat),552-31*swat);
  wheel(533+53*(1-swat),552-31*swat,22,'#fef8ea','#797180',3);
  menuLoot('yarn',635+88*swat,527-187*swat,5*swat,3.3);
  drawCat(1097,488+24*bite,109,.11-.17*bite,'cleo',{mood:'happy'});
  for(let j=0;j<7;j++)menuLoot('fish',971+j*26,591-17*(j%2),j*1.7,1.35);
  steelPanel(937,588,249,66,28,'#ee7163',iron,6);
  steelPanel(928,574,268,24,11,'#ffb484',iron,5);
  text('CLEO',1061,624,30,'#fff4d3',{stroke:'#993b47',strokeW:4});
  menuLoot('fish',1071-35*bite,562-15*bite,-.17,1.8-bite);
  if(bite>.3)for(let i=0;i<5;i++)wheel(1080+(i-2)*51*bite,529+27*Math.sin(i*4)*bite,5,'#ffba56',null);
  // The side brushes spin beneath the sleeping passenger.
  const x=1520-391*t;
  ctx.save();ctx.translate(x,798);ctx.scale(2.9,2.9);
  drawBlock({position:{x:0,y:0},angle:0,game:{mat:'robovac',w:120,h:30,hp:220,maxHp:220}});
  ctx.restore();
  nap('cece',x,617,143,t,1);
  for(let i=0;i<3;i++)cable('#ffe4aeaa',5,x+193,765+i*23,x+236+35*Math.cos(i+t*7),765+i*23);
}

function sleeperAgent(t) {
  const pan=beat(t,1.12,3.53), push=beat(t,2.54,5.43);
  const zoom=1+.75*push;
  ctx.save();ctx.translate(800,450);ctx.scale(zoom,zoom);ctx.translate(-800-1250*pan,-480+57*push);
  moonRoom(t);
  steelPanel(365,675,877,140,70,'#79478c','#362749',9);
  steelPanel(376,647,855,123,61,'#cca1d8','#8d609d',6);
  for(const [type,x,y,r,i] of [['cece',806,515,186,1],['baby',560,608,122,0],['cleo',1048,600,131,2]])nap(type,x,y,r,t,i);
  menuLoot('yarn',394,772,.57,3.3);
  ctx.fillStyle='#10184659';ctx.fillRect(-1200,-850,4900,2300);
  // The opening is a real clip. First only eyes, then the hat, mask and radio.
  const gap=116*beat(t,3.2,3.88)+121*beat(t,4.27,4.91);
  steelPanel(1653,-55,876,789,16,'#756895','#211a3c',9);
  steelPanel(1674,-39,834,742,7,'#0a091b',iron,8);
  ctx.save();ctx.beginPath();ctx.rect(1680,0,826,689);ctx.clip();
  const cx=2030+26*beat(t,4.34,4.87), cy=387+Math.sin(t*6)*2;
  const glance=-1+2*beat(t,3.85,4.04)-2*beat(t,4.16,4.32)+1.4*beat(t,4.65,5.06);
  if(t>3.5){
    ctx.save();ctx.globalAlpha=beat(t,4.27,4.9);
    wheel(cx,558,108,'#555364',iron,5);wheel(cx,550,78,'#9693a5',null);
    drawCoon(cx,cy,122,-.04,{hp:30,maxHp:30,blink:42,look:glance});
    ctx.restore();
    if(t<4.9)for(const s of [-1,1]){
      const ex=cx+s*41;
      ctx.save();ctx.globalAlpha=1-beat(t,4.27,4.89);
      const blink=1-.97*Math.sin(Math.PI*beat(t,4.04,4.16));
      ctx.translate(ex,cy-7);ctx.scale(1,blink);
      wheel(0,0,16,'#fffeec',null);wheel(6*glance,0,9,iron,null);ctx.restore();
    }
  }
  const left=1973, right=left+gap;
  for(const x of [left-461,right]){
    steelPanel(x,-11,461,711,3,enamel('#665785','#423964',0,690),'#2d2146',6);
    for(let j=0;j<2;j++){
      steelPanel(x+32,20+j*350,397,305,9,'#392e55','#8f82a8',4);
      steelPanel(x+49,40+j*350,363,268,6,'#554871','#211c3f',4);
    }
  }
  for(const x of [left-53,right+53])wheel(x,347,20,'#d29567','#33223f',6);
  if(gap>10)for(let j=0;j<3;j++)wheel(right+4,416+16*j,10,'#9696a9','#28253c',3);
  if(t>4.6){
    const up=beat(t,4.65,5.16), live=t>5.15&&t<6.21;
    const y=626-145*up;
    if(live)wheel(cx-4,cy+54,5+7*Math.abs(Math.sin(t*22)),iron,null);
    radioProp(2129,y,.35,live);
    coonPaw(2168,y+35,155);
  }
  ctx.restore();
  if(t>5.12&&t<6.29){
    ctx.save();ctx.translate(1873,285);ctx.rotate(-.13);
    text('Psst…',0,0,48+2*Math.sin(t*20),'#fff7d3',{font:'Bangers',weight:400,stroke:iron,strokeW:7});
    ctx.restore();
  }
  ctx.restore();
}

function closingCard(t,teaser) {
  ctx.fillStyle=teaser?'#090719':enamel('#302043','#14102a',10,864);
  ctx.fillRect(-1600,-1500,4800,3900);
  const k=beat(t,0,.29);
  if(!k)return;
  ctx.save();ctx.translate(800,454);ctx.scale(k*(1.07-.07*k),k*(1.07-.07*k));
  const label=teaser?'TO BE CONTINUED…':'THE END';
  const font={font:'Luckiest Guy',weight:400,stroke:'#130f28',strokeW:22};
  if(!teaser)for(let i=0;i<18;i++){
    const a=i*Math.PI/9+t*.09;
    starShape(570*Math.cos(a),249*Math.sin(a),11+8*Math.sin(i+5*t),'#ffce68');
  }
  ctx.rotate(-.035);
  text(label,0,31,teaser?122:192,teaser?'#9d353f':'#b35832',font);
  text(label,0,12,teaser?122:192,enamel('#fff9dc','#ffc22f',-91,60),{...font,strokeW:10});
  ctx.restore();
}
function drawOutroUI() {
  const t=outro.t/60;
  ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  if(t<BIN_AT)nightRaid(t,true);
  else if(t<PARTY_AT)backAlley(t-BIN_AT);
  else if(t<END_CARD)victoryLap(t-PARTY_AT);
  else if(t<CLOSET_AT)closingCard(t-END_CARD,false);
  else if(t<REPLY_AT)sleeperAgent(t-CLOSET_AT);
  else if(t<TEASER_AT)backAlley(t-REPLY_AT,true);
  else closingCard(t-TEASER_AT,true);
  const fade=Math.max(1-beat(t,0,.18),1-beat(Math.abs(t-PARTY_AT),0,.2),
    1-beat(Math.abs(t-CLOSET_AT),0,.39),beat(t,OUTRO_LEN/60-.48,OUTRO_LEN/60));
  ctx.fillStyle='rgba(8,6,22,'+fade+')';ctx.fillRect(-1600,-1600,4800,4200);
  text('Tap to skip',1558,852,27,'white',{stroke:iron,strokeW:6,align:'right'});
  ctx.restore();
}

function updateOutro() {
  const f=++outro.t;
  if(f===11||f===97)sfx.pop();
  if(f===62||f===149)sfx.thud(.67);
  if(f===76||f===(CLOSET_AT+3.25)*60)sfx.creak();
  if(f===115)sfx.cat(pick(CAT_SOUNDS.chatter.cece),.6);
  if(f===275 && sfx.ok())sfx.grains(9,.24,1800,3600,.05,.1,.12);
  if(f===361)sfx.knock('wood',.54);
  if(f===442||f===529)sfx.prance();
  if(f===496)sfx.cat(pick(CAT_SOUNDS.chatter.cleo),.5);
  // Soft filtered breaths, then the receiver squelch and a double chirp.
  if(f===Math.round((CLOSET_AT+5.18)*60) && sfx.ok()){
    for(let j=0;j<5;j++)sfx.burst(j*.17,.24,'bandpass',j%2 ? 1900 : 4300,.9,.14);
  }
  if(f===Math.round((REPLY_AT+.25)*60) && sfx.ok()){
    sfx.grains(19,.5,800,4700,.05,.17,.12);
    for(const delay of [.42,.56])sfx.tone('sine',1160,1160,.09,.09,delay);
  }
  if(f===1226)sfx.ding();
  if(f>=OUTRO_LEN)endOutro();
}
