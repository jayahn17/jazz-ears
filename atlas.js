/* Atlas: an editorial-style map of where jazz happened.
   Real US geography (us-atlas, pre-projected Albers USA) drawn in SVG on a tilted plane, with musicians per city as
   3D columns, migration arcs, an era timeline and a side panel. Falls back to the basic schematic map when offline. */
const MOVES = [
 ['sedalia','newyork','origins','Scott Joplin moves to New York, 1907'],
 ['memphis','newyork','origins','W. C. Handy moves his publishing business to New York, 1918'],
 ['neworleans','chicago','early','King Oliver and Louis Armstrong follow the work north after 1917'],
 ['chicago','newyork','early','Armstrong joins Fletcher Henderson in New York, 1924'],
 ['kansascity','newyork','swing','Count Basie brings his Kansas City band east, 1936'],
 ['kansascity','newyork','bebop','Charlie Parker settles in New York by the early 1940s'],
 ['newyork','losangeles','cool','Gerry Mulligan heads west and forms his pianoless quartet, 1952'],
 ['philly','newyork','hardbop','Philadelphia players such as Clifford Brown and John Coltrane feed the New York scene'],
 ['losangeles','newyork','avant','Ornette Coleman opens at the Five Spot in New York, 1959'],
 ['chicago','newyork','fusion','Herbie Hancock leaves Chicago for New York in the early 1960s']
];
/* label side and vertical offset (in font sizes) for cities that would otherwise collide */
const LABEL={newyork:['end',-.75],philly:['end',1.25],kansascity:['end',.1],sedalia:['start',1.15],sanfrancisco:['start',-.45],losangeles:['start',1.1]};
let ATLAS_GEO=null;
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)})}
async function atlasData(){
 if(ATLAS_GEO)return ATLAS_GEO;
 if(!window.d3)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js');
 if(!window.topojson)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js');
 const us=await (await fetch('https://cdn.jsdelivr.net/npm/us-atlas@3/states-albers-10m.json')).json();
 const path=d3.geoPath(),proj=d3.geoAlbersUsa().scale(1300).translate([487.5,305]);
 ATLAS_GEO={nation:path(topojson.feature(us,us.objects.nation)),borders:path(topojson.mesh(us,us.objects.states,(a,b)=>a!==b)),
  pt:Object.fromEntries(PLACES.map(p=>[p[0],proj([p[3],p[2]])]))};
 return ATLAS_GEO;
}
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16),f=c=>Math.round(k<0?c*(1+k):c+(255-c)*k);return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};

window.ATLAS_VIEW=async function(){
 const root=h('div',{class:'atlas'},h('div',{class:'at-load'},'Loading map…'));app.append(root);
 let geo;try{geo=await atlasData()}catch(e){root.remove();app.append(h('p',{class:'mute'},'Detailed map data could not load (offline?). Showing the basic map.'));VIEWS.mapBasic();return}
 if(!root.isConnected)return;
 const NS='http://www.w3.org/2000/svg',el=(t,a={},...k)=>{const e=document.createElementNS(NS,t);for(const[x,y]of Object.entries(a))e.setAttribute(x,y);e.append(...k);return e};
 let era=S.get('atlasEra','all'),city=null,rot=-8,timer=null,anim=0;
 const cur={}; // animated column heights per city
 const W=975,Hh=610,K=.6,CX=W/2,CY=Hh/2,U=9,TOP=110;
 // affine: rotate about centre, squash vertically, shift down a little
 const mat=()=>{const r=rot*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return [c,s*K,-s,c*K,CX-c*CX+s*CY,CY*1.08-K*(s*CX+c*CY)]};
 const tp=([x,y])=>{const m=mat();return [m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]]};
 const peopleAt=(pid,e)=>PEOPLE.filter(p=>p[3]===pid&&(e==='all'||p[1]===e));
 const eraList=['all',...ERA_ORDER];

 const panel=h('section',{class:'at-panel'}),stage=h('div',{class:'at-stage'});
 const svg=el('svg',{viewBox:`0 ${-TOP} ${W} ${Hh+TOP-55}`,role:'img','aria-label':'Map of the United States showing where jazz musicians were based in each era'});
 const gSlab=el('g'),gMap=el('g'),gArc=el('g'),gCol=el('g'),gLens=el('g');
 gSlab.append(el('path',{d:geo.nation,class:'at-slab'}));
 const setMap=()=>{const m=`matrix(${mat().join(',')})`;gMap.setAttribute('transform',m);gSlab.setAttribute('transform','translate(0,9) '+m)};
 gMap.append(el('path',{d:geo.nation,class:'at-land'}),el('path',{d:geo.borders,class:'at-border'}),el('path',{d:geo.nation,class:'at-coast'}));
 svg.append(gSlab,gMap,gArc,gLens,gCol);
 const prev=h('button',{class:'at-arrow at-prev','aria-label':'Previous era',on:{click:()=>step(-1)}},h('span',{html:'<svg viewBox="0 0 24 48"><path d="M18 6 L6 24 L18 42"/></svg>'}));
 const next=h('button',{class:'at-arrow at-next','aria-label':'Next era',on:{click:()=>step(1)}},h('span',{html:'<svg viewBox="0 0 24 48"><path d="M6 6 L18 24 L6 42"/></svg>'}));
 const tl=h('div',{class:'at-timeline',role:'group','aria-label':'Eras'});
 stage.append(svg,prev,next,tl);root.innerHTML='';root.append(panel,stage);

 function step(d){stopPlay();const i=(eraList.indexOf(era)+d+eraList.length)%eraList.length;setEra(eraList[i])}
 function setEra(e){era=e;S.set('atlasEra',e);city=null;draw()}
 function stopPlay(){if(timer){clearInterval(timer);timer=null}}
 function play(){stopPlay();setEra(ERA_ORDER[0]);timer=setInterval(()=>{if(!root.isConnected)return stopPlay();const i=ERA_ORDER.indexOf(era);if(i>=ERA_ORDER.length-1){stopPlay();drawPanel();return}era=ERA_ORDER[i+1];city=null;draw()},2600);drawPanel()}

 /* columns: stacked by era when "all", single block otherwise */
 function segments(pid){return (era==='all'?ERA_ORDER:[era]).map(e=>[e,peopleAt(pid,e).length]).filter(x=>x[1])}
 function prism(x,y,a,b,hh,color){
  const g=el('g');
  g.append(el('polygon',{points:`${x-a},${y} ${x},${y+b} ${x},${y+b-hh} ${x-a},${y-hh}`,fill:shade(color,-.22)}),
   el('polygon',{points:`${x},${y+b} ${x+a},${y} ${x+a},${y-hh} ${x},${y+b-hh}`,fill:shade(color,.12)}),
   el('polygon',{points:`${x-a},${y-hh} ${x},${y+b-hh} ${x+a},${y-hh} ${x},${y-b-hh}`,fill:shade(color,.42)}));
  return g;
 }
 function drawCols(){
  gCol.innerHTML='';gLens.innerHTML='';const z=Math.max(1,W/(svg.clientWidth||W)*.72),a=11*Math.sqrt(z),b=a/2,fs=13*z;
  const items=PLACES.map(p=>({p,xy:tp(geo.pt[p[0]]),seg:segments(p[0])})).sort((m,n)=>m.xy[1]-n.xy[1]);
  for(const it of items){
   const pid=it.p[0],[x,y]=it.xy,total=it.seg.reduce((s,v)=>s+v[1],0),g=el('g',{class:'at-city'+(city===pid?' sel':'')+(total?'':' empty'),tabindex:0,role:'button','aria-label':`${it.p[1]}: ${total} musicians`});
   g.append(el('ellipse',{cx:x,cy:y+1,rx:a+5,ry:(a+5)*.5,class:'at-foot'}));
   const full=(cur[pid]??0);let y0=y,drawn=0;
   for(const[e,n]of it.seg){const hh=Math.max(0,Math.min(n*U,full-drawn));if(hh<=0)break;g.append(prism(x,y0,a,b,hh,ERA[e].color));y0-=hh;drawn+=hh}
   if(!total)g.append(el('circle',{cx:x,cy:y,r:3,class:'at-dot'}));
   const name=it.p[1].split(',')[0].split('(')[0].replace(' Bay Area','').trim();
   const[anch,dy]=LABEL[pid]||['start',.35];
   const lab=el('text',{x:x+(anch==='end'?-1:1)*(a+7),y:y+fs*dy,class:'at-label','font-size':fs,'text-anchor':anch});lab.textContent=name;g.append(lab);
   if(total){const num=el('text',{x,y:y0-b-6,class:'at-num','text-anchor':'middle','font-size':fs});num.textContent=total;g.append(num)}
   g.addEventListener('click',()=>{stopPlay();city=city===pid?null:pid;draw()});
   g.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();g.dispatchEvent(new Event('click'))}});
   gCol.append(g);
   if(city===pid)lens(x,y,pid);
  }
 }
 function lens(x,y,pid){ // ring showing this city's musicians by era
  const all=ERA_ORDER.map(e=>[e,peopleAt(pid,e).length]).filter(v=>v[1]),tot=all.reduce((s,v)=>s+v[1],0),R=50,ry=R*K;
  gLens.append(el('ellipse',{cx:x,cy:y,rx:R,ry,class:'at-lens-bg'}));
  let a0=-Math.PI/2;
  for(const[e,n]of all){const a1=a0+2*Math.PI*n/tot,gap=.03,p=t=>[x+R*Math.cos(t),y+ry*Math.sin(t)],[sx,sy]=p(a0+gap),[ex,ey]=p(a1-gap);
   gLens.append(el('path',{d:`M${sx},${sy} A${R},${ry} 0 ${a1-a0>Math.PI?1:0} 1 ${ex},${ey}`,stroke:ERA[e].color,class:'at-lens-seg'}));a0=a1}
 }
 function drawArcs(){
  gArc.innerHTML='';
  for(const[from,to,e,txt]of MOVES){if(era!=='all'&&era!==e)continue;
   const[x1,y1]=tp(geo.pt[from]),[x2,y2]=tp(geo.pt[to]),d=Math.hypot(x2-x1,y2-y1),mx=(x1+x2)/2,my=(y1+y2)/2-d*.32;
   const p=el('path',{d:`M${x1},${y1} Q${mx},${my} ${x2},${y2}`,class:'at-arc',stroke:ERA[e].color,pathLength:1});
   const title=el('title');title.textContent=txt;p.append(title);gArc.append(p,el('circle',{cx:x2,cy:y2,r:3.2,fill:ERA[e].color}));}
 }
 function tween(){
  cancelAnimationFrame(anim);const target={},start={},t0=performance.now();
  for(const p of PLACES){target[p[0]]=segments(p[0]).reduce((s,v)=>s+v[1],0)*U;start[p[0]]=cur[p[0]]??0}
  const run=t=>{if(!root.isConnected)return;const k=Math.min(1,(t-t0)/520),e=1-Math.pow(1-k,3);for(const id in target)cur[id]=start[id]+(target[id]-start[id])*e;drawCols();if(k<1)anim=requestAnimationFrame(run)};
  anim=requestAnimationFrame(run);
 }
 function drawTimeline(){
  tl.innerHTML='';
  for(const e of eraList){const on=e===era;tl.append(h('button',{class:'at-tick'+(on?' on':''),'aria-pressed':on?'true':'false',on:{click:()=>{stopPlay();setEra(e)}}},
    h('i',{style:'background:'+(e==='all'?'var(--at-ink)':ERA[e].color)}),h('span',{},e==='all'?'All':ERA[e].name.replace('Jazz-Rock ','').replace(' Jazz',''))))}
 }
 function drawPanel(){
  panel.innerHTML='';
  if(city){
   const p=PLACE[city],ppl=peopleAt(city,'all');
   panel.append(h('div',{class:'at-kicker'},'City'),h('h2',{class:'at-title'},p[1]),h('p',{class:'at-lede'},p[5]),
    h('div',{class:'at-stat'},h('b',{},ppl.length),h('span',{},'musicians in the collection',h('br'),'across '+uniq(ppl.map(q=>q[1])).length+' eras')),
    h('div',{class:'at-kicker',style:'margin-top:18px'},'Based here'),
    h('ul',{class:'at-list'},ppl.sort((m,n)=>ERA_ORDER.indexOf(m[1])-ERA_ORDER.indexOf(n[1])).map(q=>h('li',{},h('button',{class:'at-row',on:{click:()=>(S.get('cards',{})[q[0]])?showCard(q):challenge(q)}},
      h('i',{style:'background:'+ERA[q[1]].color}),h('span',{class:'at-name'},q[0]),h('span',{class:'at-meta'},q[2]))))),
    h('button',{class:'at-chip',on:{click:()=>{city=null;draw()}}},'← Back to '+(era==='all'?'all eras':ERA[era].name)));
   return;
  }
  const ppl=PEOPLE.filter(p=>era==='all'||p[1]===era),rank=PLACES.map(p=>[p,peopleAt(p[0],era).length]).filter(x=>x[1]).sort((m,n)=>n[1]-m[1]),max=rank.length?rank[0][1]:1;
  const moves=MOVES.filter(m=>era==='all'?false:m[2]===era);
  panel.append(h('div',{class:'at-kicker'},era==='all'?'Jazz on the map':ERA[era].yrs),h('h2',{class:'at-title'},era==='all'?'Where jazz lived':ERA[era].name),
   h('p',{class:'at-lede'},era==='all'?'Jazz began in a Southern port, moved north with the people who played it, and settled in New York. Step through the eras to watch it travel.':ERA_BAND[era].change),
   h('div',{class:'at-stat'},h('b',{},ppl.length),h('span',{},'musicians',h('br'),'in '+rank.length+(rank.length===1?' city':' cities'))),
   h('div',{class:'at-kicker',style:'margin-top:18px'},'Cities'),
   h('ul',{class:'at-list'},rank.map(([p,n])=>h('li',{},h('button',{class:'at-row',on:{click:()=>{stopPlay();city=p[0];draw()}}},
     h('span',{class:'at-name'},p[1].split(',')[0].split('(')[0].trim()),h('span',{class:'at-bar'},h('i',{style:`width:${100*n/max}%;background:${era==='all'?'var(--at-col)':ERA[era].color}`})),h('span',{class:'at-n'},n))))),
   moves.length?h('div',{},h('div',{class:'at-kicker',style:'margin-top:18px'},'On the move'),moves.map(m=>h('p',{class:'at-move'},h('i',{style:'background:'+ERA[m[2]].color}),m[3]))):null,
   h('div',{class:'at-presets'},h('button',{class:'at-chip'+(timer?' on':''),on:{click:()=>timer?(stopPlay(),drawPanel()):play()}},timer?'■ Stop':'▶ Play the migration'),
    h('button',{class:'at-chip'+(era==='all'?' on':''),on:{click:()=>{stopPlay();setEra('all')}}},'All eras')),
   h('p',{class:'at-note'},'Column height = musicians in this app\'s collection based in that city, not a census. Drag the map to turn it.'));
 }
 function draw(){setMap();drawArcs();tween();drawTimeline();drawPanel()}

 /* drag to turn */
 let drag=null;svg.style.touchAction='pan-y';
 svg.addEventListener('pointerdown',e=>{drag={x:e.clientX,r:rot,moved:false}});
 window.addEventListener('pointermove',e=>{if(!drag||!root.isConnected)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>4)drag.moved=true;if(!drag.moved)return;
  rot=Math.max(-40,Math.min(40,drag.r+dx*.15));setMap();drawArcs();drawCols()});
 window.addEventListener('pointerup',()=>{drag=null});
 root.tabIndex=0;root.addEventListener('keydown',e=>{if(e.target.closest('.at-city'))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
 draw();
};
