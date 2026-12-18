/* 3D stage: every instrument as an object you can orbit, tap, hear in context, and play a band-building game with.
   Uses three.js (global THREE). Helpers h, S, pick, shuffle, ERAS, ERA, PEOPLE, TRACKS, GUIDES, ERA_BAND come from the other files. */
const INSTRUMENTS = {
 trumpet:{name:'Trumpet',fam:'brass',role:'Bright lead voice; carries melody and high, brilliant solos.',who:/trumpet/},
 cornet:{name:'Cornet',fam:'brass',role:'Mellower cousin of the trumpet; the lead horn of New Orleans bands.',who:/cornet/},
 trombone:{name:'Trombone',fam:'brass',role:'Slide brass; smears and low counter-lines in early jazz, a full section in swing.',who:/trombone/},
 frenchhorn:{name:'French horn',fam:'brass',role:'Soft, rounded colour used in cool-jazz arrangements (Birth of the Cool).',who:/horn/},
 tuba:{name:'Tuba',fam:'brass',role:'Bass voice of brass bands and early jazz, before the string bass took over.',who:/tuba/},
 clarinet:{name:'Clarinet',fam:'reed',role:'Weaves fast decorative lines (obbligato) above the lead in early jazz; a star solo voice in swing.',who:/clarinet/},
 soprano:{name:'Soprano sax',fam:'reed',role:'Highest common sax; piercing, vocal sound favoured from the 1960s on.',who:/soprano/},
 alto:{name:'Alto sax',fam:'reed',role:'Agile, singing sax; Charlie Parker\'s instrument.',who:/alto/},
 tenor:{name:'Tenor sax',fam:'reed',role:'The classic jazz solo voice from Coleman Hawkins and Lester Young onward.',who:/tenor/},
 baritone:{name:'Baritone sax',fam:'reed',role:'Lowest sax of the section; a lead voice in Gerry Mulligan\'s cool quartet.',who:/baritone/},
 piano:{name:'Piano',fam:'rhythm',role:'Chords and rhythm ("comping") plus solos; ragtime and stride made it a one-person band.',who:/piano/},
 organ:{name:'Reed organ',fam:'rhythm',role:'Sustained chords under a singer.',who:/organ/},
 epiano:{name:'Electric piano',fam:'electric',role:'Bell-like electric keyboard that defines the fusion sound.',who:/keyboards/},
 synth:{name:'Synthesizer',fam:'electric',role:'Electronic bass lines, melodies and textures in fusion (Weather Report).',who:/keyboards/},
 banjo:{name:'Banjo',fam:'rhythm',role:'Strummed chords on every beat in early jazz; replaced by guitar in swing.',who:/banjo/},
 guitar:{name:'Guitar',fam:'rhythm',role:'Strums the beat in swing rhythm sections; later a solo voice (Wes Montgomery).',who:/guitar/},
 eguitar:{name:'Electric guitar',fam:'electric',role:'Rock tone and sustain brought into jazz by fusion.',who:/guitar/},
 bass:{name:'String bass',fam:'rhythm',role:'Walking bass: one note per beat outlining the chords. Replaced the tuba around 1930.',who:/bass/},
 ebass:{name:'Bass guitar',fam:'electric',role:'Punchy repeating funk lines in fusion.',who:/bass/},
 drums:{name:'Drum set',fam:'rhythm',role:'Keeps time (ride cymbal, high-hat) and kicks the band; in free jazz, an equal voice.',who:/drums/},
 congas:{name:'Congas',fam:'rhythm',role:'Hand drums from Afro-Cuban music; entered jazz with Dizzy Gillespie and Chano Pozo.',who:/conga/},
 vocal:{name:'Voice',fam:'voice',role:'Blues and ballad singing, scat syllables, and wordless lines used like a horn.',who:/vocal/}
};
const RHYTHM_SET=new Set(['piano','organ','epiano','synth','banjo','guitar','eguitar','bass','ebass','tuba','drums','congas']);

function buildInstrument(id){
 const T=THREE,g=new T.Group();
 const mat=(c,m=.2,r=.6)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
 const GOLD=()=>mat(0xe8b530,.45,.35),BLK=()=>mat(0x2b2b30,.3,.5),WOOD=()=>mat(0x8a4b22,.1,.6),SIL=()=>mat(0xdfe3e6,.5,.3),WHT=()=>mat(0xf2efe6,.05,.7);
 const add=(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);g.add(o);return o};
 const cyl=(a,b,hh,s=20)=>new T.CylinderGeometry(a,b,hh,s),box=(x,y,z)=>new T.BoxGeometry(x,y,z);
 const stand=(hh)=>add(cyl(.02,.02,hh),BLK(),0,hh/2,0);
 const sax=(k,straight)=>{ // k = size
  if(straight){add(cyl(.03,.07,1.0*k),GOLD(),0,.75,0,0,0,.25);add(cyl(.07,.11,.12),GOLD(),-.14,.25,0,0,0,.25);return}
  add(cyl(.04,.11*k,1.0*k),GOLD(),0,.35+.5*k,0,0,0,.18);           // body
  add(new T.TorusGeometry(.13*k,.06*k,10,16,Math.PI),GOLD(),.02,.33,0,0,0,Math.PI); // bow
  add(cyl(.17*k,.09*k,.34*k),GOLD(),.2*k,.5,0,0,0,-.25);             // bell
  add(cyl(.02,.03,.3*k),GOLD(),-.16*k,.38+1.0*k,0,0,0,1.1);          // neck
  add(cyl(.015,.02,.12),BLK(),-.32*k,.45+1.0*k,0,0,0,1.3);           // mouthpiece
 };
 const brass=(len,bell)=>{stand(1.15);add(cyl(.035,.035,len),GOLD(),0,1.2,0,0,0,Math.PI/2);add(cyl(.04,bell,.32,20,1,true),GOLD(),len/2+.14,1.2,0,0,0,Math.PI/2);};
 const strung=(bodyGeo,bodyMat,neck,tilt)=>{const sub=new T.Group();const b=new T.Mesh(bodyGeo,bodyMat);b.rotation.x=Math.PI/2;sub.add(b);
  const n=new T.Mesh(box(.07,neck,.04),BLK());n.position.y=neck/2+.2;sub.add(n);sub.rotation.z=tilt;sub.position.y=.85;g.add(sub);stand(.6);};
 switch(id){
  case 'trumpet':brass(.9,.16);[-.1,0,.1].forEach(x=>add(cyl(.03,.03,.16),GOLD(),x-.1,1.27,0));break;
  case 'cornet':brass(.65,.15);[-.08,0,.08].forEach(x=>add(cyl(.03,.03,.14),GOLD(),x-.05,1.27,0));break;
  case 'trombone':brass(1.5,.2);add(cyl(.02,.02,1.3),GOLD(),-.2,1.1,0,0,0,Math.PI/2);add(cyl(.02,.02,.1),GOLD(),-.85,1.15,0);break;
  case 'frenchhorn':stand(.9);add(new T.TorusGeometry(.26,.045,10,24),GOLD(),0,1.15,0);add(cyl(.05,.3,.3,20,1,true),GOLD(),.3,1.0,0,0,0,-1.0);break;
  case 'tuba':add(new T.TorusGeometry(.33,.11,12,24),GOLD(),0,.7,0);add(cyl(.42,.1,.8,24,1,true),GOLD(),.12,1.35,0);add(cyl(.1,.1,.5),GOLD(),0,.3,0);break;
  case 'clarinet':add(cyl(.03,.035,1.0),BLK(),0,.8,0,0,0,.22);add(cyl(.035,.08,.14),BLK(),-.12,.27,0,0,0,.22);[0,.15,.3].forEach(d=>add(cyl(.036,.036,.02),SIL(),.03-d*.22,.9-d,0,0,0,.22));break;
  case 'soprano':sax(1,true);break;
  case 'alto':sax(.8);break;
  case 'tenor':sax(1);break;
  case 'baritone':sax(1.35);break;
  case 'piano':add(box(1.5,.3,1.1),BLK(),0,.8,0);add(box(1.4,.05,.22),WHT(),0,.82,.62);add(box(1.5,.04,1.1),BLK(),0,1.3,-.35,-.55,0,0);
   [[-.65,.45],[.65,.45],[0,-.45]].forEach(([x,z])=>add(cyl(.05,.04,.65),BLK(),x,.33,z));break;
  case 'organ':add(box(1.0,.9,.5),WOOD(),0,.45,0);add(box(.9,.04,.2),WHT(),0,.75,.32);add(box(.9,.04,.2),WHT(),0,.9,.25);break;
  case 'epiano':add(box(1.3,.12,.42),mat(0xb3261e,.2,.5),0,.85,0);add(box(1.2,.03,.2),WHT(),0,.92,.1);add(box(.05,1.2,.05),BLK(),0,.42,0,0,0,.7);add(box(.05,1.2,.05),BLK(),0,.42,0,0,0,-.7);break;
  case 'synth':add(box(1.1,.14,.5),mat(0x2a4f8f,.3,.5),0,.9,0,-.25,0,0);add(box(1.0,.03,.2),WHT(),0,.93,.14,-.25,0,0);
   [-.4,-.2,0,.2,.4].forEach(x=>add(cyl(.03,.03,.06),SIL(),x,1.03,-.14));add(box(.05,1.25,.05),BLK(),0,.42,0,0,0,.7);add(box(.05,1.25,.05),BLK(),0,.42,0,0,0,-.7);break;
  case 'banjo':strung(cyl(.26,.26,.07,28),WHT(),.7,-.5);break;
  case 'guitar':strung(cyl(.3,.3,.1,28),WOOD(),.65,-.5);break;
  case 'eguitar':strung(box(.42,.06,.5),mat(0xc0392b,.4,.4),.7,-.5);break;
  case 'ebass':strung(box(.4,.06,.5),mat(0x1f6f5c,.4,.4),.95,-.5);break;
  case 'bass':{const b=add(new T.SphereGeometry(.42,20,16),WOOD(),0,.75,0);b.scale.set(.85,1.25,.4);add(box(.08,1.0,.05),BLK(),0,1.7,0);add(new T.SphereGeometry(.08,10,8),WOOD(),0,2.22,0);add(cyl(.015,.015,.25),BLK(),0,.12,0);break}
  case 'drums':add(cyl(.38,.38,.32,28),mat(0x7a1f1f,.3,.5),0,.4,0,Math.PI/2);add(cyl(.2,.2,.14,24),WHT(),-.5,.72,.25);add(cyl(.17,.17,.18,24),mat(0x7a1f1f,.3,.5),.1,.92,.05);
   [[-.75,1.25,-.2],[.7,1.35,-.15]].forEach(([x,y,z])=>{add(cyl(.3,.3,.012,28),GOLD(),x,y,z,.15,0,.1);add(cyl(.015,.015,y),BLK(),x,y/2,z)});
   add(cyl(.2,.2,.012,24),GOLD(),-.95,.95,.35);add(cyl(.015,.015,.95),BLK(),-.95,.47,.35);break;
  case 'congas':[-.25,.25].forEach((x,i)=>{add(cyl(.2,.13,.9+.1*i,20),WOOD(),x,.5,0);add(cyl(.2,.2,.03,20),WHT(),x,.97+.05*i,0)});break;
  case 'vocal':stand(1.45);add(new T.SphereGeometry(.07,14,12),SIL(),0,1.5,0);add(cyl(.2,.2,.03,18),BLK(),0,.015,0);break;
 }
 g.userData.id=id;
 // label
 const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='600 30px system-ui,sans-serif';x.textAlign='center';
 x.fillStyle='rgba(0,0,0,.55)';const w=x.measureText(INSTRUMENTS[id].name).width+24;x.fillRect(128-w/2,10,w,44);x.fillStyle='#fff';x.fillText(INSTRUMENTS[id].name,128,43);
 const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));sp.scale.set(1.7,.43,1);sp.position.set(0,id==='bass'?2.6:1.95,0);sp.userData.label=true;g.add(sp);
 return g;
}

function cueInstruments(text,band){
 const t=text.toLowerCase(),hit=new Set(),has=id=>band.includes(id);
 const rules=[[/trumpet|fluegelhorn|davis|morgan|navarro|gillespie|armstrong|brown/,['trumpet']],[/cornet|beiderbecke/,['cornet']],[/clarinet|bigard/,['clarinet']],[/trombone|johnson/,['trombone']],
  [/alto|parker/,['alto']],[/tenor|tate|young|shorter|gordon|wilson/,['tenor']],[/soprano/,['soprano']],[/baritone/,['baritone']],
  [/piano|pianist|basie|evans|hancock|walton|tatum|taylor|powell|keyboard|stride|tremolo|cluster/,['piano','epiano']],[/bass guitar/,['ebass']],[/\bbass\b|bassist|lafaro/,['bass','ebass']],
  [/drum|cymbal|snare|high-hat|tom-tom|blakey|motian|rich|woodblock|brushes/,['drums']],[/guitar|montgomery/,['guitar','eguitar']],[/banjo/,['banjo']],
  [/sing|scat|vocal|voice|smith|fitzgerald/,['vocal']],[/synth|arp|oberheim/,['synth']]];
 for(const[re,ids]of rules)if(re.test(t))ids.filter(has).forEach(i=>hit.add(i));
 if(/bass guitar/.test(t)){hit.delete('guitar');hit.delete('eguitar')}
 if(/sax/.test(t)&&!['alto','tenor','soprano','baritone'].some(i=>hit.has(i)))['alto','tenor','soprano','baritone'].filter(has).forEach(i=>hit.add(i));
 if(/horns|brass/.test(t))band.filter(i=>!RHYTHM_SET.has(i)&&i!=='vocal').forEach(i=>hit.add(i));
 if(!hit.size)band.forEach(i=>hit.add(i)); // ensemble / theme
 return hit;
}

window.STAGE_VIEW=function(){
 if(typeof THREE==='undefined'){app.append(h('div',{class:'card'},'The 3D stage needs the three.js library, which loads from the internet. Connect and reload.'));return}
 const T=THREE;
 let mode=S.get('stageMode','era'),era=S.get('stageEra','early'),band=[],sel=new Set(),game=null,audio=null,guide=null,cueIdx=-1;
 const modes=h('div',{class:'row'}),ctrl=h('div',{class:'row',style:'margin:8px 0'}),wrap=h('div',{class:'stagewrap'}),panel=h('div',{class:'card'}),side=h('div');
 app.append(modes,ctrl,wrap,panel,side,h('p',{class:'mute'},'Drag to orbit · scroll or pinch to zoom · tap an instrument. Shapes are simple stand-ins, not scale models.'));

 /* scene */
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(2,devicePixelRatio));
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(45,2,.1,100);wrap.append(renderer.domElement);
 scene.add(new T.AmbientLight(0xffffff,.95));const sp1=new T.SpotLight(0xfff1d6,1.1,40,.7,.5);sp1.position.set(4,9,7);scene.add(sp1);
 const sp2=new T.PointLight(0x88aaff,.5,30);sp2.position.set(-6,5,-3);scene.add(sp2);
 const floor=new T.Mesh(new T.CylinderGeometry(7.2,7.4,.25,48),new T.MeshStandardMaterial({color:0x5a3a22,roughness:.8}));floor.position.y=-.13;scene.add(floor);
 const ring=new T.Mesh(new T.TorusGeometry(7.25,.06,8,64),new T.MeshStandardMaterial({color:0xd9a520,metalness:.8,roughness:.3}));ring.rotation.x=Math.PI/2;scene.add(ring);
 let th=.3,ph=1.0,rad=13.5;
 const place=()=>{cam.position.set(rad*Math.sin(ph)*Math.sin(th),rad*Math.cos(ph),rad*Math.sin(ph)*Math.cos(th));cam.lookAt(0,.5,0)};
 const size=()=>{const w=wrap.clientWidth||600,hh=Math.max(300,Math.min(520,w*.62));renderer.setSize(w,hh);cam.aspect=w/hh;cam.updateProjectionMatrix()};
 size();place();window.addEventListener('resize',size);
 const objs={}; // id -> group
 function layout(ids){
  const pos={},rh=ids.filter(i=>RHYTHM_SET.has(i)),hn=ids.filter(i=>!RHYTHM_SET.has(i));
  rh.forEach((id,i)=>{const n=rh.length,x=n>1?-5+10*i/(n-1):0;pos[id]=[x,0,-2.6+Math.abs(x)*.22]});
  hn.forEach((id,i)=>{const n=hn.length,a=n>1?-1+2*i/(n-1):0;pos[id]=[a*Math.min(5,1.5*n),0,2.9-Math.abs(a)*1.3]});
  return pos;
 }
 function setBand(ids){
  band=[...ids];const pos=layout(band);
  for(const id of band){if(!objs[id]){const g=buildInstrument(id);g.scale.setScalar(.01);g.position.set(pos[id][0],0,pos[id][2]);g.userData.rz=g.rotation.z;scene.add(g);objs[id]=g}
   objs[id].userData.t=pos[id];objs[id].userData.s=1.7}
  for(const id in objs)if(!band.includes(id))objs[id].userData.s=0;
 }
 const glowing=new Set();
 function frame(tm){
  if(!renderer.domElement.isConnected){renderer.dispose();window.removeEventListener('resize',size);if(audio)audio.pause();return}
  for(const id in objs){const g=objs[id],u=g.userData,on=glowing.has(id)||sel.has(id);
   const s=g.scale.x+(u.s-g.scale.x)*.12;g.scale.setScalar(Math.max(.001,s));
   if(u.t){g.position.x+=(u.t[0]-g.position.x)*.1;g.position.z+=(u.t[2]-g.position.z)*.1}
   u.g=(u.g||0)+((on?1:0)-(u.g||0))*.15;g.position.y=u.g*(.18+.1*Math.sin(tm/160+g.position.x));
   g.traverse(o=>{if(o.isMesh){o.material.emissive.setHex(0xff9d2e);o.material.emissiveIntensity=u.g*.55}});
   if(u.s===0&&g.scale.x<.03){scene.remove(g);delete objs[id]}}
  if(audio&&guide&&!audio.paused)syncCue();
  renderer.render(scene,cam);requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
 /* pointer: orbit + tap */
 const el=renderer.domElement;el.style.touchAction='none';el.style.cursor='grab';let down=null,moved=0,pinch=0;const pts=new Map();
 el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);down={x:e.clientX,y:e.clientY};moved=0});
 el.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,e);
  if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pinch)rad=Math.max(6,Math.min(26,rad*pinch/d));pinch=d;place();moved=9;return}
  const dx=e.clientX-down.x,dy=e.clientY-down.y;moved+=Math.abs(dx)+Math.abs(dy);th-=dx*.008;ph=Math.max(.35,Math.min(1.5,ph-dy*.006));down={x:e.clientX,y:e.clientY};place()});
 const up=e=>{pts.delete(e.pointerId);pinch=0;if(moved<6&&e.type==='pointerup')tap(e)};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 el.addEventListener('wheel',e=>{e.preventDefault();rad=Math.max(6,Math.min(26,rad+e.deltaY*.01));place()},{passive:false});
 const ray=new T.Raycaster();
 function tap(e){const r=el.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),cam);
  const hit=ray.intersectObjects(Object.values(objs),true)[0];if(!hit)return;let o=hit.object;while(o&&!o.userData.id)o=o.parent;if(o)pickInstrument(o.userData.id)}
 window.__stage={pick:id=>pickInstrument(id),objs,band:()=>band};

 /* panels */
 function instrumentCard(id){
  const I=INSTRUMENTS[id],eras=ERAS.filter(e=>ERA_BAND[e.id].ins.includes(id)),ppl=PEOPLE.filter(p=>I.who.test(p[2])).slice(0,8);
  const tr=TRACKS.filter(t=>GUIDES[t.id]&&GUIDES[t.id].ins.includes(id)).slice(0,6);
  return h('div',{},h('b',{class:'big'},I.name),' ',h('span',{class:'tag'},I.fam),h('p',{},I.role),
   h('div',{},h('b',{},'On stage in: '),eras.length?eras.map(e=>h('span',{class:'tag',style:'margin:2px'},dot(e.color),e.name)):'—'),
   ppl.length?h('p',{},h('b',{},'Players: '),ppl.map(p=>p[0]).join(', ')):'',
   tr.length?h('div',{},h('b',{},'Hear it with a timed guide:'),h('div',{class:'row',style:'margin-top:6px'},tr.map(t=>h('button',{class:'b',on:{click:()=>{S.set('stageTrack',t.id);setMode('listen')}}},'🎧 '+t.title)))):'');
 }
 function pickInstrument(id){
  if(mode==='game'&&game&&!game.done){sel.has(id)?sel.delete(id):sel.add(id);drawGame();return}
  if(mode==='listen'){side.innerHTML='';side.append(h('div',{class:'card'},instrumentCard(id)));return}
  glowing.clear();glowing.add(id);panel.innerHTML='';panel.append(instrumentCard(id));
 }
 function drawModes(){modes.innerHTML='';[['era','Era bands'],['listen','Listen with guide'],['game','Build the band']].forEach(([k,v])=>modes.append(h('button',{class:'b'+(mode===k?' p':''),on:{click:()=>setMode(k)}},v)))}
 function setMode(m){mode=m;S.set('stageMode',m);if(audio){audio.pause();audio=null}guide=null;glowing.clear();sel.clear();game=null;side.innerHTML='';drawModes();({era:drawEra,listen:drawListen,game:newGame})[m]()}

 /* mode: era bands */
 function drawEra(){
  ctrl.innerHTML='';for(const e of ERAS)ctrl.append(h('button',{class:'b'+(e.id===era?' p':''),on:{click:()=>{era=e.id;S.set('stageEra',era);glowing.clear();drawEra()}}},dot(e.color),e.name));
  const prev=ERAS[ERAS.findIndex(e=>e.id===era)-1],now=ERA_BAND[era].ins,before=prev?ERA_BAND[prev.id].ins:[];
  const joined=now.filter(i=>!before.includes(i)),left=before.filter(i=>!now.includes(i));
  setBand(now);panel.innerHTML='';
  panel.append(h('b',{class:'big'},ERA[era].name+' · '+ERA[era].yrs),h('p',{},ERA_BAND[era].change),h('p',{class:'mute'},'Sounds like: '+ERA[era].hear),
   prev?h('div',{},h('div',{},h('b',{},'Joined since '+prev.name+': '),joined.map(i=>INSTRUMENTS[i].name).join(', ')||'none'),h('div',{},h('b',{},'Left the stage: '),left.map(i=>INSTRUMENTS[i].name).join(', ')||'none')):'',
   h('p',{class:'mute'},'A typical band for the era — real groups varied.'));
 }

 /* mode: listen with timed guide */
 const sec=s=>{const[m,x]=s.split(':');return +m*60+ +x};
 function drawListen(){
  const list=TRACKS.filter(t=>GUIDES[t.id]);let cur=list.find(t=>t.id===S.get('stageTrack',''))||list[0];
  const selEl=h('select',{class:'inp',style:'max-width:420px'},ERAS.map(e=>{const ts=list.filter(t=>t.era===e.id);return ts.length?h('optgroup',{label:e.name},ts.map(t=>h('option',{value:t.id},t.title))):null}));
  selEl.value=cur.id;selEl.addEventListener('change',()=>{S.set('stageTrack',selEl.value);drawListen()});
  ctrl.innerHTML='';ctrl.append(selEl);
  if(audio)audio.pause();guide=GUIDES[cur.id];cueIdx=-1;glowing.clear();setBand(guide.ins);
  audio=h('audio',{controls:'',preload:'metadata',src:cur.src});curAudio=audio;
  const now=h('div',{class:'big'},'Press play'),cues=h('div',{class:'cues'});
  guide.cues.forEach(([t,x],i)=>cues.append(h('div',{class:'cue','data-i':i,on:{click:()=>{audio.currentTime=sec(t);audio.play()}}},h('b',{},t),' ',x)));
  panel.innerHTML='';panel.append(h('b',{},cur.title),h('div',{class:'mute'},guide.by+' · '+guide.year+' · '+ERA[cur.era].name),
   h('div',{style:'margin:6px 0'},guide.ins.map(i=>h('span',{class:'tag',style:'margin:2px'},INSTRUMENTS[i].name))),audio,now,cues,
   h('p',{class:'mute'},'Timings follow the listening guides in Gridley\'s Jazz Styles (partial, condensed). Instruments light up when a cue names them.'));
  panel._now=now;panel._cues=cues;
 }
 function syncCue(){
  const t=audio.currentTime;let i=-1;guide.cues.forEach(([c],k)=>{if(sec(c)<=t+.05)i=k});
  if(i===cueIdx)return;cueIdx=i;glowing.clear();
  panel._cues.querySelectorAll('.cue').forEach((n,k)=>n.classList.toggle('on',k===i));
  if(i<0){panel._now.textContent='…';return}
  const[tt,x]=guide.cues[i];panel._now.textContent=tt+' — '+x;cueInstruments(x,band).forEach(id=>glowing.add(id));
  const on=panel._cues.querySelector('.cue.on');if(on)on.scrollIntoView({block:'nearest'});
 }

 /* mode: build the band */
 function newGame(){
  const e=pick(ERAS),right=ERA_BAND[e.id].ins,extra=shuffle(Object.keys(INSTRUMENTS).filter(i=>!right.includes(i))).slice(0,Math.max(3,11-right.length));
  game={era:e.id,right,all:shuffle([...right,...extra]),done:false};sel.clear();setBand(game.all);drawGame();
 }
 function drawGame(){
  const e=ERA[game.era];ctrl.innerHTML='';panel.innerHTML='';
  if(!game.done){panel.append(h('b',{class:'big'},'Build a '+e.name+' band ('+e.yrs+')'),h('p',{},'Tap every instrument that belongs on this stage, then check.'),
    h('div',{},[...sel].map(i=>h('span',{class:'tag',style:'margin:2px'},INSTRUMENTS[i].name))),
    h('div',{class:'row',style:'margin-top:8px'},h('button',{class:'b p',on:{click:()=>{game.done=true;drawGame()}}},'Check band ('+sel.size+')'),h('button',{class:'b',on:{click:newGame}},'Skip')));return}
  const good=game.right.filter(i=>sel.has(i)),missed=game.right.filter(i=>!sel.has(i)),wrong=[...sel].filter(i=>!game.right.includes(i));
  const score=Math.max(0,good.length-wrong.length),perfect=!missed.length&&!wrong.length;addXP(score*3+(perfect?10:0));
  sel.clear();setBand(game.right);
  panel.append(h('b',{class:'big'},perfect?'Perfect band! 🎺':`${good.length}/${game.right.length} right`+(wrong.length?`, ${wrong.length} wrong`:'')),
   missed.length?h('p',{},h('b',{},'Missed: '),missed.map(i=>INSTRUMENTS[i].name).join(', ')):'',
   wrong.length?h('p',{},h('b',{},'Did not belong: '),wrong.map(i=>INSTRUMENTS[i].name).join(', ')):'',
   h('p',{},ERA_BAND[game.era].change),h('p',{class:'mute'},`+${score*3+(perfect?10:0)} XP`),
   h('button',{class:'b p',on:{click:newGame}},'Next band'));
 }
 drawModes();({era:drawEra,listen:drawListen,game:newGame})[mode]();
};
