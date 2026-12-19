/* Jazz Ears app. Depends on data.js. */
const $=(s,r=document)=>r.querySelector(s), app=$('#app');
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[x,y]of Object.entries(a)){if(y==null||y===false)continue;if(x==='on')for(const[ev,f]of Object.entries(y))e.addEventListener(ev,f);else if(x==='class')e.className=y;else if(x==='html')e.innerHTML=y;else e.setAttribute(x,y)}for(const c of k.flat())if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c));return e};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const uniq=a=>[...new Set(a)];
const S=(()=>{let o;try{o=JSON.parse(localStorage.getItem('jazzears')||'{}')}catch(e){o={}}
 return {get:(k,d)=>o[k]??d,set(k,v){o[k]=v;try{localStorage.setItem('jazzears',JSON.stringify(o))}catch(e){}}}})();
let curAudio=null;const stopAudio=()=>{if(curAudio){curAudio.pause();curAudio=null}};
const eraName=id=>ERA[id]?ERA[id].name:id;
const dot=c=>h('span',{class:'dot',style:'background:'+c});

/* ---------- audio clip helper ---------- */
function clipPlayer(t,secs=25){
 stopAudio();const a=new Audio();a.preload='auto';a.src=t.src;curAudio=a;
 let end=0;
 a.addEventListener('loadedmetadata',()=>{const d=a.duration||180;a.currentTime=Math.max(0,Math.min(d*(0.15+Math.random()*0.45),d-secs-1));a.play().catch(()=>{})},{once:true});
 a.addEventListener('playing',()=>{if(!end)end=a.currentTime+secs},{once:true});
 a.addEventListener('timeupdate',()=>{if(end&&a.currentTime>end)a.pause()});
 return {a,replay(){a.currentTime=Math.max(0,a.currentTime-secs);end=a.currentTime+secs;a.play()},full(){end=1e9;a.currentTime=0;a.play()}};
}

/* ---------- nav ---------- */
const TABS={learn:'Learn',cards:'Collection',stage:'3D Stage',map:'Map',search:'Search',eras:'Eras & tracks',ears:'Ear trainer',vocab:'Vocabulary',lists:'Playlists',stats:'Progress'};
const VIEWS={stage:()=>STAGE_VIEW()};
function nav(tab){stopAudio();S.set('tab',tab);const n=$('#nav');n.innerHTML='';
 for(const[k,v]of Object.entries(TABS))n.append(h('button',{class:k===tab?'on':'',on:{click:()=>nav(k)}},v));
 app.innerHTML='';VIEWS[tab]()}

/* =====================================================================
   GAME: question generation
   ===================================================================== */
function mc(prompt,correct,pool,opt={}){
 const wrong=shuffle(uniq(pool.filter(x=>x!==correct))).slice(0,opt.n||3);
 if(wrong.length<2)return null;
 const options=shuffle([correct,...wrong]);
 return {type:'mc',prompt,options,answer:options.indexOf(correct),explain:opt.explain||'',audio:opt.audio||null,tag:opt.tag||''};
}
const people=era=>PEOPLE.filter(p=>!era||p[1]===era);
const tracks=era=>TRACKS.filter(t=>(!era||t.era===era)&&!t.fuzzy);
const eraNames=ERAS.map(e=>e.name);
const G={
 personEra(era){const p=pick(people(era));return mc(`Which era is ${p[0]} (${p[2]}) most associated with?`,eraName(p[1]),eraNames,{explain:`${p[0]}: ${p[5]}`})},
 factWho(era){const p=pick(people(era));const pool=people(null).filter(x=>x[2].split(' ')[0]===p[2].split(' ')[0]||Math.random()<.3).map(x=>x[0]);
  return mc(`Who is this? "${p[5]}"`,p[0],pool.length>3?pool:PEOPLE.map(x=>x[0]),{explain:`${p[0]} — ${eraName(p[1])}, ${PLACE[p[3]][1]}.`})},
 personPlace(era){const p=pick(people(era));return mc(`Which city is most closely tied to ${p[0]}'s career?`,PLACE[p[3]][1],PLACES.map(x=>x[1]),{explain:`${p[0]}: ${p[4]}.`})},
 placeFact(era){const pl=pick(PLACES.filter(x=>!era||x[4].includes(era)));if(!pl)return null;return mc(`Which place? "${pl[5]}"`,pl[1],PLACES.map(x=>x[1]),{explain:`${pl[1]} — eras: ${pl[4].map(eraName).join(', ')}.`})},
 placeEra(){const pl=pick(PLACES.filter(x=>x[4].length===1));if(!pl)return null;return mc(`${pl[1]} is best known for which era?`,eraName(pl[4][0]),eraNames,{explain:pl[5]})},
 trackEra(era){const t=pick(tracks(era));return mc('Listen: which era is this clip from?',eraName(t.era),eraNames,{audio:t,explain:`${t.title}${t.who?' — '+t.who:''}. ${t.note}`})},
 trackWho(era){const t=pick(tracks(era).filter(x=>x.who));if(!t)return null;return mc(`Who is associated with "${t.title}"?`,t.who,TRACKS.filter(x=>x.who).map(x=>x.who),{explain:t.note})},
 trait(era){const e=era?ERA[era]:pick(ERAS);const tr=pick(e.traits);return mc(`Which era? "${tr}"`,e.name,eraNames,{explain:e.hear})},
 influence(){const [a,b,how]=pick(INFL);const pairs=INFL.map(x=>`${x[0]} → ${x[1]}`);return mc(`Which influence is described? "${how}"`,`${a} → ${b}`,pairs,{explain:how})},
 legacy(){const [topic,fact]=pick(LEGACY);return mc(`Which statement about "${topic}" is correct?`,fact,LEGACY.map(x=>x[1]),{explain:fact})},
 vocab(era){const pool=era?V.filter(v=>v[2]===era):V;const v=pick(pool.length?pool:V);return mc(`Define: ${v[0]}`,v[1],V.map(x=>x[1]),{explain:v[0]+': '+v[1]})},
 change(){const e=pick(ERAS);return mc(`Which era does this describe? "${ERA_BAND[e.id].change}"`,e.name,eraNames,{explain:'Typical band: '+ERA_BAND[e.id].ins.map(i=>INSTRUMENTS[i].name).join(', ')})},
 order(){const ids=shuffle(ERA_ORDER).slice(0,4).sort((a,b)=>ERA_ORDER.indexOf(a)-ERA_ORDER.indexOf(b));
  return {type:'order',prompt:'Tap these eras in chronological order (earliest first).',items:ids.map(eraName),explain:ids.map(i=>`${eraName(i)} (${ERA[i].yrs})`).join(' → ')}}
};
const UNITS=[
 ...ERAS.map(e=>({id:e.id,title:e.name,sub:e.yrs,color:e.color,
   gens:[()=>G.trait(e.id),()=>G.personEra(e.id),()=>G.factWho(e.id),()=>G.personPlace(e.id),()=>G.trackEra(e.id),()=>G.trackWho(e.id),()=>G.placeFact(e.id),()=>G.vocab(e.id)].slice(0, e.id==='fusion'?4:8)})),
 {id:'where',title:'Where it happened',sub:'places & regions',color:'#3d7a5a',gens:[G.personPlace,G.placeFact,G.placeEra,G.factWho]},
 {id:'impact',title:'Influence & legacy',sub:'who shaped whom, and what lived on',color:'#a05195',gens:[G.influence,G.legacy,G.change,G.influence]},
 {id:'ear',title:'Era by ear',sub:'listen and identify',color:'#d45087',gens:[G.trackEra,G.trackEra,G.trackWho]},
 {id:'boss',title:'Timeline boss',sub:'everything mixed',color:'#222',gens:[G.order,G.change,G.trait,G.personEra,G.personPlace,G.influence,G.trackEra,G.legacy,G.vocab]}
];
function makeLesson(u,n=8){
 const out=[],seen=new Set();let guard=0;
 while(out.length<n&&guard++<80){const q=pick(u.gens)();if(q&&!seen.has(q.prompt+(q.audio?q.audio.id:''))){seen.add(q.prompt+(q.audio?q.audio.id:''));out.push(q)}}
 return out;
}
const todayStr=()=>new Date().toISOString().slice(0,10);
function addXP(n){const g=S.get('game',{xp:0,streak:0,last:'',done:{}});g.xp+=n;
 const t=todayStr();if(g.last!==t){const y=new Date(Date.now()-864e5).toISOString().slice(0,10);g.streak=g.last===y?g.streak+1:1;g.last=t}S.set('game',g);return g}

/* ---------- Learn view ---------- */
VIEWS.learn=function(){
 const g=S.get('game',{xp:0,streak:0,last:'',done:{}});
 app.append(h('div',{class:'row',style:'justify-content:space-between;align-items:center'},
  h('div',{},h('b',{class:'big'},'Learning path'),h('div',{class:'mute'},'Eras → places → influence. 8 questions per lesson, 3 hearts.')),
  h('div',{class:'row'},h('span',{class:'tag'},'⭐ '+g.xp+' XP'),h('span',{class:'tag'},'🔥 '+g.streak+' day'+(g.streak===1?'':'s')))));
 UNITS.forEach((u,i)=>{
  const best=g.done[u.id]||0,unlocked=i===0||(g.done[UNITS[i-1].id]||0)>=1||S.get('unlockAll',false);
  app.append(h('div',{class:'card unit',style:`border-left:6px solid ${u.color};opacity:${unlocked?1:.45}`},
   h('div',{},h('b',{},(i+1)+'. '+u.title),h('div',{class:'mute'},u.sub),h('div',{},'★'.repeat(best)+'☆'.repeat(3-best))),
   h('button',{class:'b p',disabled:unlocked?null:'',on:{click:()=>startLesson(u)}},best?'Practice':'Start')));
 });
 app.append(h('button',{class:'b',on:{click:()=>{S.set('unlockAll',!S.get('unlockAll',false));nav('learn')}}},S.get('unlockAll',false)?'Lock units again':'Unlock all units'));
};
function startLesson(u,o={}){
 stopAudio();const qs=o.qs||makeLesson(u);const H0=o.hearts||3;let i=0,hearts=H0,right=0;
 const box=h('div',{class:'card'});app.innerHTML='';app.append(box);
 function render(){
  stopAudio();box.innerHTML='';
  if(hearts<=0)return end(false);
  if(i>=qs.length)return end(true);
  const q=qs[i];
  box.append(h('div',{class:'row',style:'justify-content:space-between'},h('span',{class:'mute'},`${u.title} · ${i+1}/${qs.length}`),h('span',{},'❤'.repeat(hearts)+'🖤'.repeat(H0-hearts))),
   h('div',{class:'bar'},h('i',{style:`width:${100*i/qs.length}%`})),h('p',{class:'big'},q.prompt));
  if(q.audio){const cp=clipPlayer(q.audio);box.append(h('div',{class:'row'},h('button',{class:'b',on:{click:()=>cp.replay()}},'↺ replay'),h('button',{class:'b',on:{click:()=>{cp.a.pause()}}},'■ stop')))}
  const fb=h('div');
  const done=(ok)=>{ok?right++:hearts--;fb.append(h('div',{class:'fb '+(ok?'good':'bad')},h('b',{},ok?'Correct! ':'Not quite. '),q.explain||''),
     h('button',{class:'b p',style:'margin-top:8px',on:{click:()=>{i++;render()}}},'Continue'))};
  if(q.type==='mc'){
   const opts=h('div',{class:'opts'});
   q.options.forEach((o,k)=>opts.append(h('button',{class:'b opt',on:{click:e=>{
     opts.querySelectorAll('button').forEach((b,j)=>{b.disabled=true;if(j===q.answer)b.classList.add('ok');else if(j===k)b.classList.add('no')});
     done(k===q.answer)}}},o)));
   box.append(opts,fb);
  }else{
   const chosen=[],want=q.items,row=h('div',{class:'row',style:'min-height:36px;margin:8px 0'}),pool=h('div',{class:'row'});
   shuffle(want).forEach(it=>pool.append(h('button',{class:'b',on:{click:e=>{e.target.disabled=true;chosen.push(it);row.append(h('span',{class:'tag'},(chosen.length)+'. '+it));
     if(chosen.length===want.length)done(chosen.every((x,j)=>x===want[j]))}}},it)));
   box.append(row,pool,fb);
  }
 }
 function end(win){
  stopAudio();box.innerHTML='';
  if(o.onEnd)return o.onEnd(win&&hearts>0,right,qs.length,box);
  if(win){const g=S.get('game',{xp:0,streak:0,last:'',done:{}});const stars=hearts>=3?3:hearts===2?2:1;g.done[u.id]=Math.max(g.done[u.id]||0,stars);S.set('game',g);addXP(right*10+(stars*5));
   box.append(h('p',{class:'big'},'Lesson complete! '+'★'.repeat(stars)),h('p',{},`${right}/${qs.length} correct · +${right*10+stars*5} XP`))}
  else box.append(h('p',{class:'big'},'Out of hearts'),h('p',{class:'mute'},'Review the unit in Eras & tracks, then try again.'));
  box.append(h('div',{class:'row'},h('button',{class:'b p',on:{click:()=>nav('learn')}},'Back to path'),h('button',{class:'b',on:{click:()=>startLesson(u)}},'Another round')));
 }
 render();
}

/* =====================================================================
   COLLECTION: earn musician cards by passing their challenge
   ===================================================================== */
const WIKI={'John McLaughlin':'John_McLaughlin_(musician)','Bud Powell':'Bud_Powell'};
async function wikiImg(name){
 const c=S.get('wiki',{});if(name in c)return c[name];
 let url='';
 try{const r=await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(WIKI[name]||name.replace(/ /g,'_')));
  if(r.ok){const j=await r.json();url=(j.thumbnail&&j.thumbnail.source)||''}else return ''}catch(e){return ''}
 const c2=S.get('wiki',{});c2[name]=url;S.set('wiki',c2);return url;
}
const wikiLink=name=>'https://en.wikipedia.org/wiki/'+encodeURIComponent(WIKI[name]||name.replace(/ /g,'_'));
const personTracks=p=>TRACKS.filter(t=>t.who.includes(p[0]));
function portrait(p,locked){
 const box=h('div',{class:'pic',style:'background:'+ERA[p[1]].color},h('span',{},locked?'?':p[0].split(' ').map(w=>w[0]).join('').slice(0,3)));
 wikiImg(p[0]).then(u=>{if(!u)return;const im=h('img',{src:u,alt:locked?'Unknown musician':p[0]});if(locked)im.style.filter='brightness(0) opacity(.75)';
  im.addEventListener('load',()=>{box.innerHTML='';box.append(im)})});
 return box;
}
function personQs(p){
 const first=x=>x.split(' ')[0];
 const qs=[
  mc(`Which era is ${p[0]} most associated with?`,eraName(p[1]),eraNames,{explain:p[5]}),
  mc(`Which city is most closely tied to ${p[0]}'s career?`,PLACE[p[3]][1],PLACES.map(x=>x[1]),{explain:p[4]}),
  mc(`What is ${p[0]} known for playing or doing?`,p[2],PEOPLE.map(x=>x[2]).filter(i=>first(i)!==first(p[2])),{explain:`${p[0]}: ${p[2]}`}),
  mc(`Which statement describes ${p[0]}?`,p[5],PEOPLE.map(x=>x[5]),{explain:p[5]})
 ];
 const inf=INFL.filter(x=>x[0]===p[0]||x[1]===p[0]);
 if(inf.length){const x=pick(inf);qs.push(mc(`Which influence link involves ${p[0]}?`,`${x[0]} → ${x[1]}`,INFL.filter(y=>y[0]!==p[0]&&y[1]!==p[0]).map(y=>`${y[0]} → ${y[1]}`),{explain:x[2]}))}
 const tr=personTracks(p).filter(t=>!t.fuzzy);
 if(tr.length){const t=pick(tr);qs.push(mc('Listen. Which musician is tied to this recording?',p[0],PEOPLE.filter(x=>!t.who.includes(x[0])).map(x=>x[0]),{audio:t,explain:`${t.title} — ${t.who}. ${t.note}`}))}
 return shuffle(qs.filter(Boolean));
}
function challenge(p){
 const qs=personQs(p);
 startLesson({title:'Challenge: '+p[0]},{qs,hearts:2,onEnd(win,right,total,box){
  const cards=S.get('cards',{}),isNew=!cards[p[0]],cur=cards[p[0]]||{stars:0};
  if(win){const perfect=right===total;cur.stars=Math.min(3,Math.max(cur.stars,1)+(perfect&&cur.stars>=1?1:0));if(!cards[p[0]])cur.stars=perfect?2:1;cards[p[0]]=cur;S.set('cards',cards);addXP(right*10);
   box.append(h('p',{class:'big'},(isNew?'Card collected: ':'Card upgraded: ')+p[0]+' '+'★'.repeat(cur.stars)),h('div',{style:'max-width:220px'},cardEl(p,false)),h('p',{class:'mute'},`${right}/${total} correct. A perfect run adds a star (max 3).`))}
  else box.append(h('p',{class:'big'},p[0]+' got away'),h('p',{class:'mute'},`${right}/${total} correct — you get 2 hearts per challenge. Read the hints and try again.`),h('p',{},'Hint: '+p[2]+' · '+eraName(p[1])+' · '+p[4]));
  box.append(h('div',{class:'row',style:'margin-top:10px'},h('button',{class:'b p',on:{click:()=>nav('cards')}},'Back to collection'),win?h('button',{class:'b',on:{click:()=>showCard(p)}},'View card'):h('button',{class:'b',on:{click:()=>challenge(p)}},'Try again')));
 }});
}
function cardEl(p,locked){
 const st=(S.get('cards',{})[p[0]]||{stars:0}).stars;
 return h('div',{class:'pcard'+(locked?' locked':''),style:'border-color:'+ERA[p[1]].color,on:{click:()=>locked?challenge(p):showCard(p)}},
  portrait(p,locked),h('div',{class:'pname'},locked?'???':p[0]),h('div',{class:'pmeta'},locked?p[2]:'★'.repeat(st)+'☆'.repeat(3-st)),
  h('div',{class:'pmeta'},dot(ERA[p[1]].color),eraName(p[1])));
}
function showCard(p){
 stopAudio();app.innerHTML='';
 const st=(S.get('cards',{})[p[0]]||{stars:0}).stars,a=h('audio',{controls:'',preload:'none'}),tr=personTracks(p);
 const out=INFL.filter(x=>x[0]===p[0]),inn=INFL.filter(x=>x[1]===p[0]);
 const link=n=>{const q=PEOPLE.find(x=>x[0]===n);return q?h('a',{href:'#',on:{click:e=>{e.preventDefault();(S.get('cards',{})[n])?showCard(q):challenge(q)}}},n):n};
 app.append(h('button',{class:'b',on:{click:()=>nav('cards')}},'← Collection'),
  h('div',{class:'card cardbig',style:'border-top:6px solid '+ERA[p[1]].color},
   h('div',{class:'bigpic'},portrait(p,false)),
   h('div',{},h('div',{class:'big'},p[0]+' '+'★'.repeat(st)),h('div',{class:'mute'},p[2]+' · '+eraName(p[1])+' ('+ERA[p[1]].yrs+')'),
    h('p',{},p[5]),h('p',{},h('b',{},'Path: '),p[4]),h('p',{},h('b',{},'Home base: '),PLACE[p[3]][1]+' — '+PLACE[p[3]][5]),
    inn.length?h('p',{},h('b',{},'Shaped by: '),inn.map(x=>h('span',{},link(x[0]),' — '+x[2]+' '))):'',
    out.length?h('p',{},h('b',{},'Shaped: '),out.map(x=>h('span',{},link(x[1]),' — '+x[2]+' '))):'',
    tr.length?h('div',{},h('b',{},'Course recordings'),tr.map(t=>h('div',{class:'trk'},h('div',{},t.title,h('br'),h('small',{},t.note)),h('button',{class:'b',on:{click:()=>{stopAudio();a.src=t.src;a.play();curAudio=a}}},'▶'))),a):'',
    h('div',{class:'row',style:'margin-top:10px'},h('a',{class:'b',href:linkYT(p[0]),target:'_blank',rel:'noopener'},'YouTube Music'),h('a',{class:'b',href:linkSP(p[0]),target:'_blank',rel:'noopener'},'Spotify'),
     h('a',{class:'b',href:wikiLink(p[0]),target:'_blank',rel:'noopener'},'Wikipedia'),st<3?h('button',{class:'b p',on:{click:()=>challenge(p)}},'Rematch for a star'):''))));
}
VIEWS.cards=function(){
 const cards=S.get('cards',{}),have=PEOPLE.filter(p=>cards[p[0]]).length;
 const locked=PEOPLE.filter(p=>!cards[p[0]]);
 app.append(h('div',{class:'row',style:'justify-content:space-between'},
  h('div',{},h('b',{class:'big'},`Collection ${have}/${PEOPLE.length}`),h('div',{class:'mute'},'Tap a silhouette to challenge that musician. Win with 2 hearts to collect the card; perfect runs add stars.')),
  locked.length?h('button',{class:'b p',on:{click:()=>challenge(pick(locked))}},'🎲 Random encounter'):h('span',{class:'tag'},'Complete!')),
  h('div',{class:'bar'},h('i',{style:`width:${100*have/PEOPLE.length}%`})));
 for(const e of ERAS){const pp=people(e.id);if(!pp.length)continue;const n=pp.filter(p=>cards[p[0]]).length;
  app.append(h('h3',{style:'margin:18px 0 6px'},dot(e.color),e.name,' ',h('span',{class:'yr'},`${n}/${pp.length}`+(n===pp.length?' · set complete 🏅':''))),
   h('div',{class:'grid'},pp.map(p=>cardEl(p,!cards[p[0]]))))}
 app.append(h('p',{class:'mute'},'Portraits load from Wikipedia when online; offline you see initials.'));
};

/* =====================================================================
   MAP
   ===================================================================== */
const OUTLINE=[[-124.7,48.4],[-123,49],[-95,49],[-89,48],[-84.5,46.5],[-82.5,45],[-83,42],[-79,43],[-75,45],[-71,45],[-67,47.2],[-67,44.8],[-70,43.5],[-70,41.7],[-74,40.5],[-76,38],[-75.5,35.2],[-81,31.8],[-80,27],[-80.5,25.2],[-82.5,27.5],[-85,29.7],[-89,30.2],[-94,29.5],[-97.2,26],[-99.5,27.5],[-104.5,29.7],[-106.5,31.8],[-111,31.3],[-114.7,32.7],[-117.1,32.5],[-120.6,34.5],[-122.5,37.5],[-124.2,40.3],[-124.5,43],[-124,46.2]];
VIEWS.map=()=>ATLAS_VIEW();
VIEWS.mapBasic=function(){
 const W=860,Hh=500,x=lon=>30+(lon+125)/62*(W-190),y=lat=>20+(50-lat)/26*(Hh-40);
 let filter=null;
 const info=h('div',{class:'card'},'Tap a city. Use the era buttons to watch jazz move across the country.');
 const wrap=h('div');const bar=h('div',{class:'row'});
 const svgNS='http://www.w3.org/2000/svg';
 function draw(){
  wrap.innerHTML='';
  const s=document.createElementNS(svgNS,'svg');s.setAttribute('viewBox',`0 0 ${W} ${Hh}`);s.style.cssText='width:100%;background:var(--card);border:1px solid var(--line);border-radius:10px';
  const poly=document.createElementNS(svgNS,'polygon');poly.setAttribute('points',OUTLINE.map(p=>x(p[0])+','+y(p[1])).join(' '));poly.setAttribute('fill','none');poly.setAttribute('stroke','var(--line)');poly.setAttribute('stroke-width','2');s.append(poly);
  for(const p of PLACES){
   const on=!filter||p[4].includes(filter);const n=people().filter(q=>q[3]===p[0]&&(!filter||q[1]===filter)).length;
   const c=document.createElementNS(svgNS,'circle');c.setAttribute('cx',x(p[3]));c.setAttribute('cy',y(p[2]));c.setAttribute('r',8+Math.min(18,n*1.6));
   c.setAttribute('fill',filter?ERA[filter].color:'var(--accent)');c.setAttribute('opacity',on?.8:.12);c.style.cursor='pointer';
   c.addEventListener('click',()=>show(p));s.append(c);
   const t=document.createElementNS(svgNS,'text');t.setAttribute('x',x(p[3])+14);t.setAttribute('y',y(p[2])+4);t.setAttribute('font-size','13');t.setAttribute('fill','var(--ink)');t.setAttribute('opacity',on?1:.3);t.textContent=p[1].split(',')[0].split('(')[0].trim();s.append(t)}
  wrap.append(s);
 }
 function show(p){
  const ppl=people().filter(q=>q[3]===p[0]&&(!filter||q[1]===filter));
  info.innerHTML='';info.append(h('b',{class:'big'},p[1]),h('p',{},p[5]),h('div',{},p[4].map(e=>h('span',{class:'tag',style:'margin-right:4px'},dot(ERA[e].color),eraName(e)))),
   h('h4',{},'People based here'+(filter?' in '+eraName(filter):'')),ppl.map(q=>h('div',{class:'trk'},h('div',{},h('b',{},q[0]),' ',h('small',{},q[2]+' · '+eraName(q[1])),h('br'),h('small',{},q[5])),h('a',{class:'b',href:linkYT(q[0]),target:'_blank',rel:'noopener'},'▶ YT Music'))));
 }
 bar.append(h('button',{class:'b p',on:{click:()=>{filter=null;draw()}}},'All eras'));
 for(const e of ERAS)bar.append(h('button',{class:'b',on:{click:()=>{filter=e.id;draw()}}},dot(e.color),e.name));
 app.append(bar,wrap,info,h('p',{class:'mute'},'Schematic map (not to scale). Circle size = number of musicians in the database based there. The place list is a starting set — jazz also thrived in Detroit, Pittsburgh, St. Louis and abroad.'));
 draw();
};

/* =====================================================================
   SEARCH
   ===================================================================== */
let LEC=null;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function buildIndex(){
 const r=[];
 for(const p of PEOPLE)r.push({k:'Person',t:p[0],x:`${p[2]} ${p[4]} ${p[5]} ${eraName(p[1])} ${PLACE[p[3]][1]}`,era:p[1],q:p[0]});
 for(const p of PLACES)r.push({k:'Place',t:p[1],x:p[5]+' '+p[4].map(eraName).join(' '),q:p[1]+' jazz'});
 for(const t of TRACKS)r.push({k:'Track',t:t.title,x:`${t.who} ${t.note} ${eraName(t.era)}`,era:t.era,track:t,q:trackQuery(t)});
 for(const v of V)r.push({k:'Term',t:v[0],x:v[1],q:v[0]+' jazz'});
 for(const e of ERAS)r.push({k:'Era',t:e.name,x:e.yrs+' '+e.traits.join(' ')+' '+e.hear,era:e.id,q:e.name+' jazz'});
 for(const i of INFL)r.push({k:'Influence',t:i[0]+' → '+i[1],x:i[2]});
 for(const l of LEGACY)r.push({k:'Legacy',t:l[0],x:l[1]});
 return r.map(o=>({...o,n:norm(o.t),nx:norm(o.t+' '+o.x)}));
}
VIEWS.search=async function(){
 const idx=buildIndex();
 const inp=h('input',{type:'search',placeholder:'Search history: "bebop", "Kansas City", "stride", "modal", "Coltrane"…',class:'inp'});
 const out=h('div');const note=h('div',{class:'mute'});
 app.append(inp,note,out);inp.focus();
 if(!LEC){try{LEC=(await (await fetch('lectures.json')).json()).map(o=>({...o,n:norm(o.text)}))}catch(e){LEC=[]}}
 note.textContent=`${idx.length} facts + ${LEC.length} lecture pages${LEC.length?' (local OCR text — may be noisy)':''}`;
 function run(){
  const q=norm(inp.value.trim());out.innerHTML='';if(q.length<2)return;
  const toks=q.split(/\s+/);
  const hits=idx.filter(o=>toks.every(t=>o.nx.includes(t))).map(o=>({o,s:toks.reduce((a,t)=>a+(o.n.includes(t)?5:0),0)+(o.k==='Person'||o.k==='Era'?1:0)})).sort((a,b)=>b.s-a.s).slice(0,25);
  for(const {o} of hits){
   out.append(h('div',{class:'card'},h('span',{class:'tag'},o.k),' ',h('b',{},o.t),o.era?h('span',{class:'tag',style:'margin-left:6px'},dot(ERA[o.era].color),eraName(o.era)):'',
     h('div',{class:'mute'},o.x.slice(0,300)),
     o.q?h('div',{class:'row',style:'margin-top:6px'},o.track?h('button',{class:'b',on:{click:()=>{stopAudio();const a=new Audio(o.track.src);a.play();curAudio=a}}},'▶ play'):'',
      h('a',{class:'b',href:linkYT(o.q),target:'_blank',rel:'noopener'},'YouTube Music'),h('a',{class:'b',href:linkSP(o.q),target:'_blank',rel:'noopener'},'Spotify')):''));}
  const lh=LEC.filter(o=>toks.every(t=>o.n.includes(t))).slice(0,15);
  if(lh.length)out.append(h('h4',{},'In the lecture notes'));
  for(const o of lh){const at=o.n.indexOf(toks[0]);const s=o.text.slice(Math.max(0,at-120),at+240).replace(/\s+/g,' ');
   out.append(h('div',{class:'card'},h('span',{class:'tag'},o.src+' · p.'+o.p),h('div',{class:'mute'},'…'+s+'…')))}
  if(!hits.length&&!lh.length)out.append(h('p',{class:'mute'},'No match.'));
 }
 inp.addEventListener('input',run);
};

/* =====================================================================
   ERAS & TRACKS (browse)
   ===================================================================== */
VIEWS.eras=function(){
 for(const e of ERAS){
  const ts=TRACKS.filter(t=>t.era===e.id),pp=people(e.id);
  const box=h('div',{class:'card'}),body=h('div',{style:'display:none'});
  box.append(h('div',{class:'era',on:{click:()=>body.style.display=body.style.display==='none'?'block':'none'}},
    h('h3',{},dot(e.color),e.name),h('span',{class:'yr'},e.yrs+(e.wk?' · Week '+e.wk:'')),h('span',{class:'yr',style:'margin-left:auto'},ts.length+' tracks')));
  body.append(h('p',{class:'mute'},'Hear: '+e.hear),h('ul',{},e.traits.map(x=>h('li',{},x))),h('p',{},h('b',{},'What changed: '),ERA_BAND[e.id].change),
   h('div',{},h('b',{},'Typical band: '),ERA_BAND[e.id].ins.map(i=>INSTRUMENTS[i].name).join(', ')));
  if(pp.length)body.append(h('div',{},h('b',{},'Key people: '),pp.map(p=>p[0]).join(', ')));
  const a=h('audio',{controls:'',preload:'none'});
  for(const t of ts)body.append(h('div',{class:'trk'},h('div',{},h('b',{},t.title),' ',t.fuzzy?h('span',{class:'tag'},'genre border'):'',h('br'),h('small',{},[t.who,t.note].filter(Boolean).join(' — '))),
    h('div',{class:'row'},h('button',{class:'b',on:{click:()=>{stopAudio();a.src=t.src;a.play();curAudio=a}}},'▶'),
     GUIDES[t.id]?h('button',{class:'b',title:'Timed listening guide on the 3D stage',on:{click:()=>{S.set('stageTrack',t.id);S.set('stageMode','listen');nav('stage')}}},'🎧 guide'):null,
     h('a',{class:'b',href:linkYT(trackQuery(t)),target:'_blank',rel:'noopener',title:'YouTube Music'},'YT'),h('a',{class:'b',href:linkSP(trackQuery(t)),target:'_blank',rel:'noopener',title:'Spotify'},'SP'))));
  body.append(a);box.append(body);app.append(box)}
 app.append(h('p',{class:'mute'},'Week 10 (Fusion) has no mp3s in the folder; the two fusion tracks are borrowed from Week 2. Blank artists: fill in from the lecture PDFs (use Search).'));
};

/* =====================================================================
   EAR TRAINER
   ===================================================================== */
VIEWS.ears=function(){
 const pool=TRACKS.filter(t=>!t.fuzzy),st=S.get('ears',{n:0,ok:0,by:{}});
 const box=h('div',{class:'card'});app.append(box);let t,cp,clip=25;
 function round(){
  t=pick(pool);box.innerHTML='';cp=clipPlayer(t,clip);
  box.append(h('div',{class:'mute'},`Round ${st.n+1} · ${st.n?Math.round(100*st.ok/st.n)+'% correct so far':'listen, then name the era'}`),
   h('p',{class:'big'},'Which era is this?'),
   h('div',{class:'row'},h('button',{class:'b',on:{click:()=>cp.replay()}},'↺ replay clip'),h('button',{class:'b',on:{click:()=>{clip=Math.min(60,clip+15);cp.replay()}}},'longer')),
   h('p',{class:'mute'},'Cues: ensemble size · rhythm feel · electric or acoustic · written vs free · tempo.'));
  const g=h('div',{class:'row',style:'margin-top:8px'});
  for(const e of ERAS)g.append(h('button',{class:'b',on:{click:()=>answer(e.id,g)}},e.name));
  box.append(g);
 }
 function answer(id,g){
  cp.a.pause();const ok=id===t.era;st.n++;if(ok)st.ok++;
  const b=st.by[t.era]=st.by[t.era]||{n:0,ok:0,conf:{}};b.n++;if(ok)b.ok++;else b.conf[id]=(b.conf[id]||0)+1;S.set('ears',st);if(ok)addXP(5);
  g.querySelectorAll('button').forEach(x=>x.disabled=true);
  box.append(h('div',{class:'card',style:'border-color:'+(ok?'var(--ok)':'var(--bad)')},
   h('div',{class:'big'},(ok?'✓ ':'✗ ')+t.title+' — '+eraName(t.era)),t.who?h('div',{},t.who):'',h('p',{class:'mute'},t.note),
   ok?'':h('p',{},'You said '+eraName(id)+'. Contrast: ',h('i',{},ERA[id].hear)),h('p',{},'Actually: ',h('i',{},ERA[t.era].hear)),
   h('div',{class:'row'},h('button',{class:'b',on:{click:()=>cp.full()}},'▶ hear it all'),
     h('a',{class:'b',href:linkYT(trackQuery(t)),target:'_blank',rel:'noopener'},'YouTube Music'),h('a',{class:'b',href:linkSP(trackQuery(t)),target:'_blank',rel:'noopener'},'Spotify'),
     h('button',{class:'b p',on:{click:round}},'Next →'))));
 }
 round();
};

/* =====================================================================
   VOCAB (spaced repetition)
   ===================================================================== */
VIEWS.vocab=function(){
 const box=h('div',{class:'card'});app.append(box);
 const lv=S.get('vocab',{}),now=Date.now();
 const due=V.map(v=>({v,L:lv[v[0]]||{b:0,t:0}})).sort((a,b)=>(a.L.t-b.L.t)||(b.v[3]?1:0)-(a.v[3]?1:0));
 const queue=due.filter(d=>d.L.t<=now);
 box.append(h('div',{class:'mute'},`${queue.length} due · ${V.length} total`));
 if(!queue.length){box.append(h('p',{class:'big'},'All caught up 🎷'));return}
 const d=queue[0],[term,def,grp,miss]=d.v;
 box.append(h('div',{class:'tag '+(miss?'flag':'')},miss?'often confused':grp),h('p',{class:'big'},term));
 const reveal=h('div',{style:'display:none'},h('p',{},def),h('div',{class:'row'},
  h('button',{class:'b no',on:{click:()=>grade(false)}},'Missed it'),h('button',{class:'b ok',on:{click:()=>grade(true)}},'Got it')));
 box.append(h('button',{class:'b p',on:{click:e=>{reveal.style.display='block';e.target.style.display='none'}}},'Show definition'),reveal);
 function grade(ok){const b=ok?Math.min(5,d.L.b+1):0;lv[term]={b,t:Date.now()+[0,10*60e3,86400e3,3*86400e3,7*86400e3,21*86400e3][b]};S.set('vocab',lv);nav('vocab')}
};

/* =====================================================================
   PLAYLISTS (YouTube Music / Spotify)
   ===================================================================== */
const SP={id:()=>S.get('spClient',''),redirect:()=>location.origin+'/',tok:()=>S.get('spTok',null)};
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function spLogin(){
 const ver=b64u(crypto.getRandomValues(new Uint8Array(48)));S.set('spVer',ver);
 const ch=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ver)));
 location.href='https://accounts.spotify.com/authorize?'+new URLSearchParams({response_type:'code',client_id:SP.id(),redirect_uri:SP.redirect(),scope:'playlist-modify-private',code_challenge_method:'S256',code_challenge:ch});
}
async function spHandleRedirect(){
 const q=new URLSearchParams(location.search),code=q.get('code');if(!code)return false;
 history.replaceState({},'',location.pathname);
 const r=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:SP.id(),grant_type:'authorization_code',code,redirect_uri:SP.redirect(),code_verifier:S.get('spVer','')})});
 const j=await r.json();if(j.access_token)S.set('spTok',{t:j.access_token,exp:Date.now()+j.expires_in*1e3});
 return true;
}
async function spApi(path,opt={}){const k=SP.tok();if(!k||k.exp<Date.now())throw new Error('Spotify login expired — connect again.');
 const r=await fetch('https://api.spotify.com/v1'+path,{...opt,headers:{Authorization:'Bearer '+k.t,'Content-Type':'application/json'}});
 if(!r.ok)throw new Error('Spotify '+r.status+': '+(await r.text()).slice(0,200));return r.json()}
async function spMakePlaylist(name,list,log){
 const uris=[];let miss=0;
 for(const t of list){
  const artist=(t.who||'').split(/[,(]/)[0].trim();
  const qs=[artist?`track:${t.title.replace(/\s*\(.*?\)/g,'')} artist:${artist.replace(/ \/ .*/,'')}`:null,trackQuery(t)].filter(Boolean);
  let uri=null;for(const q of qs){const j=await spApi('/search?type=track&limit=1&q='+encodeURIComponent(q));uri=j.tracks.items[0]?.uri;if(uri)break}
  uri?uris.push(uri):miss++;log(`${uris.length+miss}/${list.length}`)}
 const pl=await spApi('/me/playlists',{method:'POST',body:JSON.stringify({name,public:false,description:'Built with Jazz Ears'})});
 for(let i=0;i<uris.length;i+=50)await spApi(`/playlists/${pl.id}/tracks`,{method:'POST',body:JSON.stringify({uris:uris.slice(i,i+50)})});
 return {url:pl.external_urls?.spotify,added:uris.length,miss};
}
/* Playlists are clusters of country playlists. The United States cluster is the course tracks, one playlist
   per era; the rest come from world.js. Each track carries the YouTube video matched in youtube.js. */
function playlistClusters(){
 const us={cluster:'United States — the eras',lists:ERAS.map(e=>({id:'us-'+e.id,flag:'🇺🇸',country:'United States',name:'USA — '+e.name+' ('+e.yrs+')',note:ERA_BAND[e.id].change,color:e.color,
   tracks:TRACKS.filter(t=>t.era===e.id).map(t=>({title:t.title,who:t.who,yt:YT[t.id],q:trackQuery(t),local:t}))})).filter(l=>l.tracks.length)};
 const world=WORLD.map(c=>({cluster:c.cluster,lists:c.lists.map(l=>({...l,tracks:l.tracks.map(([title,who],i)=>({title,who,yt:YT['world/'+l.id+'/'+i],q:title+' '+who}))}))}));
 return [us,...world];
}
const ytIds=l=>l.tracks.filter(t=>t.yt).map(t=>t.yt.v);

// Playlists saved on YouTube (public). A list without an entry falls back to an unsaved one built from its video ids.
const YT_LISTS={'us-origins':'PLAdHE6If3O98','us-early':'PLMUEpyqu8LsE','us-swing':'PLTzbMNN2KFow','us-bebop':'PLOFpTSfWS_Ms','us-cool':'PLSP3AmgjFkEw','us-hardbop':'PLFXZP3OVx2RY','us-avant':'PLY13qu22r848','us-fusion':'PLAqTsD6lHJmY',
 brazil:'PLRN6ckTHQyaQ',cuba:'PLHttR0oNfWc4',argentina:'PLPxONXh-hAGA',france:'PLBe8Nr9MNUEM',uk:'PLdlQXxIM0ThI',nordic:'PLbUX6pccd7RM',poland:'PLNOlMINRwyFE',southafrica:'PLb7dGnMRLQdM',ethiopia:'PLeiY0MeV8MV0',japan:'PLFjovDOU_lcI'};
const YT_COMBINED=[['A history of jazz — all 8 eras in order','PLbnnyLMHI97s'],['Jazz around the world — all 10 countries','PLGhfZSApdLVQ']];
const ytPlaylistUrl=l=>YT_LISTS[l.id]?'https://www.youtube.com/playlist?list='+YT_LISTS[l.id]:'https://www.youtube.com/watch_videos?video_ids='+ytIds(l).slice(0,50).join(',');
const ytMusicUrl=l=>YT_LISTS[l.id]?'https://music.youtube.com/playlist?list='+YT_LISTS[l.id]:'ytmusic?ids='+ytIds(l).slice(0,50).join(',');
const ytEmbedUrl=(ids,auto)=>'https://www.youtube-nocookie.com/embed/'+ids[0]+'?rel=0'+(ids.length>1?'&playlist='+ids.slice(1).join(','):'')+(auto?'&autoplay=1':'');
VIEWS.lists=function(){
 const clusters=playlistClusters(),all=clusters.flatMap(c=>c.lists),open=all.find(l=>l.id===S.get('plOpen',''));
 if(open)return showPlaylist(open);
 const nT=all.reduce((s,l)=>s+l.tracks.length,0),nY=all.reduce((s,l)=>s+ytIds(l).length,0);
 app.append(h('div',{},h('b',{class:'big'},'Playlists by country'),h('div',{class:'mute'},`${all.length} playlists in ${clusters.length} clusters · ${nY} of ${nT} tracks matched to a YouTube video`)));
 app.append(h('div',{class:'row',style:'margin:10px 0'},YT_COMBINED.map(([n,id])=>h('a',{class:'b',href:'https://music.youtube.com/playlist?list='+id,target:'_blank',rel:'noopener'},'▶ '+n))));
 for(const c of clusters){
  app.append(h('h3',{class:'pl-cluster'},c.cluster,' ',h('span',{class:'yr'},c.lists.length+(c.lists.length===1?' playlist':' playlists'))),
   h('div',{class:'pl-grid'},c.lists.map(l=>h('button',{class:'pl-card',style:l.color?'border-top-color:'+l.color:null,on:{click:()=>{S.set('plOpen',l.id);nav('lists')}}},
     h('span',{class:'pl-flag','aria-hidden':'true'},l.flag),h('span',{class:'pl-name'},l.name),h('span',{class:'pl-meta'},`${l.tracks.length} tracks · ${ytIds(l).length} on YouTube`)))));
 }
 const sp=h('details',{class:'card'},h('summary',{},'Spotify (optional): create these as playlists in your account'));
 const pickEl=h('select',{class:'inp'},all.map(l=>h('option',{value:l.id},l.name)));
 const idIn=h('input',{class:'inp',placeholder:'Spotify Client ID',value:SP.id()}),status=h('div',{class:'mute'},SP.tok()&&SP.tok().exp>Date.now()?'✓ Connected':'Not connected');
 sp.append(h('p',{class:'mute'},'Needs a free Spotify developer app with redirect URI '+SP.redirect().replace('localhost','127.0.0.1')+'. Untested without a Client ID.'),idIn,pickEl,
  h('div',{class:'row',style:'margin-top:8px'},
   h('button',{class:'b',on:{click:()=>{S.set('spClient',idIn.value.trim());if(!idIn.value.trim())return;if(location.hostname==='localhost'){status.textContent='Open http://127.0.0.1:'+location.port+' first.';return}spLogin()}}},'Connect'),
   h('button',{class:'b p',on:{click:async()=>{try{const l=all.find(x=>x.id===pickEl.value);status.textContent='Searching Spotify…';
      const r=await spMakePlaylist('Jazz Ears — '+l.name,l.tracks.map(t=>({title:t.title,who:t.who})),m=>status.textContent='Matching '+m);
      status.innerHTML='';status.append(`Created: ${r.added} added, ${r.miss} not found. `,r.url?h('a',{href:r.url,target:'_blank',rel:'noopener'},'Open playlist'):'')}catch(e){status.textContent=e.message}}}},'Create on Spotify')),status);
 app.append(sp,h('p',{class:'mute'},'YouTube playlists open as unsaved playlists that anyone can play or save to their own account. Country picks outside the United States are this app\'s own selection, not from the course.'));
};
function showPlaylist(l){
 const ids=ytIds(l),frame=h('div',{class:'pl-frame'});
 const play=(from)=>{frame.innerHTML='';if(!ids.length){frame.append(h('p',{class:'mute',style:'padding:20px'},'No YouTube matches for this playlist yet.'));return}
  const order=[...ids.slice(from),...ids.slice(0,from)];
  frame.append(h('iframe',{src:ytEmbedUrl(order,from>0),title:l.name+' — YouTube player',allow:'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',allowfullscreen:'',loading:'lazy',referrerpolicy:'strict-origin-when-cross-origin'}))};
 const badge=t=>!t.yt?h('span',{class:'tag flag'},'not found'):t.yt.match==='exact'?h('span',{class:'tag',title:'Same length as the course recording'},'same recording'):t.yt.match==='close'?h('span',{class:'tag',title:'Length within 12 seconds of the course recording'},'likely same'):h('span',{class:'tag',title:'Matched by title and artist only'},'by title');
 app.append(h('button',{class:'b',on:{click:()=>{S.set('plOpen','');nav('lists')}}},'← All playlists'),
  h('div',{class:'card'},h('div',{class:'big'},l.flag+' '+l.name),h('p',{},l.note),frame,
   h('div',{class:'row',style:'margin:10px 0'},ids.length?h('a',{class:'b p',href:ytPlaylistUrl(l),target:'_blank',rel:'noopener'},'Open playlist on YouTube'):null,
    ids.length?h('a',{class:'b',href:ytMusicUrl(l),target:'_blank',rel:'noopener'},'Open in YouTube Music'):null,
    h('button',{class:'b',on:{click:()=>navigator.clipboard.writeText(l.tracks.map(t=>t.title+(t.who?' — '+t.who:'')+(t.yt?' — https://youtu.be/'+t.yt.v:'')).join('\n'))}},'Copy track list')),
   l.tracks.map(t=>{const k=t.yt?ids.indexOf(t.yt.v):-1;return h('div',{class:'trk'},h('div',{},h('b',{},t.title),' ',badge(t),h('br'),h('small',{},t.who||'')),
     h('div',{class:'row'},k>=0?h('button',{class:'b',title:'Play in the player above',on:{click:()=>{play(k);frame.scrollIntoView({block:'nearest'})}}},'▶'):null,
      h('a',{class:'b',href:t.yt?'https://music.youtube.com/watch?v='+t.yt.v:linkYT(t.q),target:'_blank',rel:'noopener'},'YT Music'),h('a',{class:'b',href:linkSP(t.q),target:'_blank',rel:'noopener'},'Spotify')))})));
 play(0);
}

/* =====================================================================
   PROGRESS
   ===================================================================== */
VIEWS.stats=function(){
 const st=S.get('ears',{n:0,ok:0,by:{}}),lv=S.get('vocab',{}),g=S.get('game',{xp:0,streak:0,done:{}});
 app.append(h('div',{class:'card'},h('h3',{},'Learning path'),h('p',{},`⭐ ${g.xp} XP · 🔥 ${g.streak} day streak · ${Object.keys(g.done).length}/${UNITS.length} units started`)));
 const c=h('div',{class:'card'},h('h3',{},'Ear trainer'),h('p',{},st.n?`${st.ok}/${st.n} correct`:'No rounds yet'));
 for(const e of ERAS){const b=st.by[e.id]||{n:0,ok:0,conf:{}};const worst=Object.entries(b.conf).sort((x,y)=>y[1]-x[1])[0];
  c.append(h('div',{style:'margin:8px 0'},h('div',{class:'row'},dot(e.color),e.name,h('span',{class:'mute'},b.n?`${b.ok}/${b.n}`+(worst?` · confused with ${eraName(worst[0])}`:''):'—')),
   h('div',{class:'bar'},h('i',{style:`width:${b.n?100*b.ok/b.n:0}%`}))))}
 const known=Object.values(lv).filter(x=>x.b>=3).length;
 app.append(c,h('div',{class:'card'},h('h3',{},'Vocabulary'),h('p',{},`${known}/${V.length} terms at box 3+`),h('div',{class:'bar'},h('i',{style:`width:${100*known/V.length}%`}))),
  h('button',{class:'b',on:{click:()=>{if(confirm('Reset all progress?')){localStorage.removeItem('jazzears');location.reload()}}}},'Reset progress'));
};

(async()=>{const back=await spHandleRedirect().catch(()=>false);nav(back?'lists':S.get('tab','learn'))})();
