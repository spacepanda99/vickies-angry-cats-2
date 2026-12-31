'use strict';

// Raccoon workshop. All coordinates here are local to the fort, like hut() and shelf().
function workshopLevels() {
  const C = ['cece','baby','cleo'], B = ['baby','cleo','cece'], H = ['cleo','cece','baby'];
  const stage = (name, cats, build, options = {}) => ({name, cats, build, ...options});
  const device = (lv, type, x, y, props = {}) => lv.devices.push({type, x, y, ...props});
  const turbo = (lv, x) => device(lv, 'turbo', x, 802);
  const fan = (lv, x) => device(lv, 'fan', x, 800);
  const bumper = (lv, x, y, vx, vy) => device(lv, 'bumper', x, y, {vx, vy});
  const gate = (lv, x, y, h, offset = 0) => device(lv, 'gate', x, y, {h, offset});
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
      turbo(lv, 665); gate(lv, 947, 625, 380);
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
      pins(lv,895,3);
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

// A gate alternates every second. The countdown lamps show how long the current phase lasts.
let gateClockOffset = 0;
const gatePhase = d => (frame + gateClockOffset + d.offset) % 144;
function runWorkshop() {
  for (const d of devices) {
    if (d.flash > 0) d.flash--;
    if (d.type === 'crane' && !d.ball.game.on) {
      // A locked hoist. The network snapshot already packs the 'on' bit.
      Body.setPosition(d.ball, {x:d.x,y:d.y});
      Body.setVelocity(d.ball, {x:0,y:0});
      Sleeping.set(d.ball,true);
    }
  }
  for (const c of flying) {
    const g = c.game, p = c.position;
    if (g.dead || g.done) continue;
    if (g.rocket > 0) {
      g.rocket--;
      if (c.velocity.x > 1) Body.setVelocity(c,{x:24,y:c.velocity.y});
      if (frame%2 === 0) particles.push({type:'star',x:p.x-g.r,y:p.y+rand(-20,20),vx:-5,vy:rand(-1,1),s:rand(4,11),rot:0,vr:.15,color:pick(['#ff813b','#fff69e']),life:16,max:16});
    }
    for (const d of devices) {
      const dx = p.x-d.x, dy = p.y-d.y;
      if (d.type === 'crane') {
        if (!d.ball.game.on && Math.abs(dx)<g.r+6 && p.y>285 && dy < -38) {
          d.ball.game.on=true; Sleeping.set(d.ball,false);
          addScore(500,p,'SNIP!'); sparkle(p,15); sfx.snap();
        }
        continue;
      }
      if (d.type === 'fan') {
        if (Math.abs(dx)<94 && dy<0 && dy>-403)
          Body.setVelocity(c,{x:c.velocity.x,y:Math.max(-15,c.velocity.y-(g.type === 'cece' ? .85 : 1.95))});
        continue;
      }
      if (d.type === 'fuse') {
        if (d.body.game.dead || Math.hypot(dx,dy)>g.r+33) continue;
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
      if (d.type==='gate' && gatePhase(d)>=64) continue;
      d.flash=14;
      sparkle(p,8);
      if (d.type==='turbo') {
        g.rocket=38;
        Body.setVelocity(c,{x:24,y:-1.6});
        Body.setAngularVelocity(c, g.type === 'cece' ? .35 : 0);
        sfx.tone('sawtooth',100,860,.35,.075);
      } else if (d.type==='bumper') {
        g.rocket=0;
        Body.setVelocity(c,{x:d.vx,y:d.vy}); sfx.ding();
      } else {
        g.rocket=0;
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
function gateLights(d,x,y,w) {
  const phase=gatePhase(d), on=phase<64;
  const remaining=on?1-phase/64:(144-phase)/80;
  steelPanel(x-w/2,y-10,w,20,8,'#484560',iron,3);
  for(let i=0;i<6;i++)steelPanel(x-w/2+5+(w-8)*i/6,y-5,(w-8)/6-2,10,2,i/6<remaining?(on?'#ff4567':'#6effc8'):'#181935',null);
}
function drawWorkshop() {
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
      const h=d.h/2, on=gatePhase(d)<64;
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
      gateLights(d,0,-h-20,80);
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
function nightRaid(t) {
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
  for(const [type,x,r,i] of [['baby',164,58,0],['cece',326,91,1],['cleo',490,62,2]]) {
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
  // The last bandit lands just as the cats pop up. All three duck behind the bins.
  const laugh=t>5.6, rise=beat(t,4.1,4.65);
  for(let i=0;i<3;i++){
    const q=t-1.25-.32*i;
    if(q<0)continue;
    const leap=beat(q,0,.85), run=beat(q,.75,2.1), home=1095+i*189;
    const x=325+336*leap+(home-661)*run;
    const y=425+309*leap-159*Math.sin(leap*Math.PI)-Math.abs(Math.sin(q*14))*13-rise*(i===1?342:293);
    drawCoon(x,y,61+13*rise,Math.sin(q*17)*.12+(1-leap)*5,{hp:30,maxHp:30,blink:i*40,boss:i===1});
    if(laugh)wheel(x,y+32,9+Math.sin(q*25)*5,'#292336',null);
  }
  for(const x of [1095,1284,1473]){
    steelPanel(x-81,558,162,247,26,enamel('#768da7','#3a4665',550,800),ink,7);
    for(let i=-2;i<=2;i++)steelPanel(x+27*i-6,602,13,164,6,'#566482','#33435e',3);
    steelPanel(x-32,518,64,30,13,'#566482');
    steelPanel(x-96,539,192,40,14,'#889bb1',ink,7);
    cable('#b8ceda',6,x-77,548,x+74,548);
  }
  if(t>4.68){
    ctx.save();ctx.translate(1284,604);ctx.rotate(-.065);
    ctx.scale(.04+.96*beat(t,4.68,5.21),1);
    steelPanel(-197,-92,394,184,6,'#2156a4','#a2ddff',5);
    for(let i=-9;i<=9;i++)cable('#3274be',2,i*20,-86,i*20,86);
    for(let i=-4;i<=4;i++)cable('#3274be',2,-191,i*20,191,i*20);
    text('PLAN B',0,-59,32,'white');
    ctx.strokeStyle='#d9ffff';ctx.lineWidth=4;
    for(const [x,y] of [[-53,2],[53,2],[0,-31]])ctx.strokeRect(x-49,y,98,52);
    cable('#ffd04d',6,-171,22,-115,22,-123,8);cable('#ff6792',6,119,-13,165,39);cable('#ff6792',6,165,-13,119,39);
    for(const s of [-1,1]){steelPanel(184*s-14,-101,28,202,12,'#6ab8f4');wheel(s*163,-39,17,'#39384c');}
    ctx.restore();
  }
  if(laugh)for(let i=0;i<3;i++) {
    const k=(t*1.8+i*.33)%1;
    ctx.globalAlpha=Math.sin(k*Math.PI);text('HA!',1050+i*180,274-k*75,58,'#ffdc57',{font:'Bangers',weight:400,stroke:ink,strokeW:9});
  }
  ctx.restore();
}

function builders(t) {
  // Enter through the same window they just escaped through.
  for(let i=0;i<3;i++){
    const q=t-7.08-i*.48;
    if(q<0)continue;
    const jump=beat(q,.39,1.06),x=479+i*43+96*jump+beat(q,1,3.1)*730;
    const y=543-95*beat(q,0,.39)+326*jump-114*Math.sin(Math.PI*jump)-8*Math.abs(Math.sin(q*13));
    ctx.save();if(q<.39){ctx.beginPath();ctx.rect(230,110,420,400);ctx.clip();}
    ctx.translate(x,y);ctx.rotate(.08*Math.sin(q*14));
    drawCoon(0,0,40,0,{hp:30,maxHp:30,blink:i*41});
    if(i===1){
      steelPanel(-32,-51,64,33,16,'#ffb91c');steelPanel(-39,-30,78,12,6,'#ffe440');
      steelPanel(-7,-55,14,28,6,'#ffcf35');
      cable('#884b32',9,27,24,57,-32);steelPanel(35,-40,47,19,4,'#9cacbf');
    } else if(i===0) {
      ctx.rotate(-.25);steelPanel(-84,12,168,21,4,'#eaae66');cable('#946440',2,-66,20,24,20);
    } else {
      steelPanel(26,0,24,16,6,'#555268');steelPanel(10,10,59,34,5,'#e44041');steelPanel(34,18,13,12,1,'#ffda46');
    }
    ctx.restore();
  }
}
function drawIntroScene(){
  const t=intro.t/60;
  if(t<6.85)return;
  nightWindows();
  ctx.fillStyle='rgba(12,15,64,.60)';ctx.fillRect(-10,-400,3200,1600);
  builders(t);
  steelPanel(740,772,334,55,26,'#9d70ba');
  for(const [type,x,r,i] of [['baby',792,37,0],['cece',903,61,1],['cleo',1018,43,2]]){
    sleepyEyes=!(i===1&&t>9.6&&t<10.16);
    const y=793-r+2*Math.sin(t*4+i);
    drawCat(x,y,r,0,type,{calm:true});
    if(sleepyEyes)text('z',x+31,y-r-17+Math.sin(t*5)*6,25,'#fff',{stroke:iron});
    sleepyEyes=false;
  }
}
function drawIntroUI(){
  const t=intro.t/60;
  if(t<6.85)nightRaid(t);
  const title=t<2.6?"Previously on Vickie’s Angry Cats…":t>6.85&&t<8.65?'Later that night…':'';
  if(title)text(title,800,91,62,'#fff7d9',{stroke:iron,strokeW:12});
  if(t>9.16&&t<10.85){
    const i=Math.floor((t-9.16)*4);
    text(i%2?'BANG!':'CLANK!',1180+95*(i%3),300+60*(i%2),106,'#ffe454',{font:'Bangers',weight:400,stroke:iron,strokeW:14});
  }
  ctx.fillStyle='rgba(15,12,39,'+Math.max(1-beat(t,0,.36),1-Math.min(1,Math.abs(t-6.85)*3),beat(t,10.72,11.13))+')';
  ctx.fillRect(-1600,-1600,4800,4200);
  if(t>=11.13){
    text('The next morning…',800,405,81,'#fff5cf');
    if(t>11.62)text('They came prepared.',800,521,70,'#ffca3c',{font:'Bangers',weight:400});
  }
  text('Tap to skip',1558,852,27,'white',{stroke:iron,strokeW:6,align:'right'});
}
function updateIntro(){
  const f=++intro.t;
  if(f===75||f===426)sfx.creak();
  if([126,145,164].includes(f))sfx.thud(.7);
  if(f===176)sfx.cat(pick(CAT_SOUNDS.chatter.cece),.7);
  if(f===281)sfx.tone('triangle',180,780,.44,.1);
  if(f>=338&&f<397&&f%10===0)sfx.tone('triangle',510,211,.12,.08);
  if(f>=550&&f<650&&f%15===10){sfx.knock('wood',1);sfx.thud(.6);}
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
  ctx.save();ctx.translate(UW*.41,52);
  steelPanel(-159,-30,318,60,24,'#2d2248','#c6a7ff',3);
  text('SHIELD',-83,0,28,'#fff');
  fuses.forEach((d,i)=>wheel(0+i*56,0,16,d.body.game.dead?'#60596d':d.color,'#fff',3));
  ctx.restore();
}
