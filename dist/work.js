const projectContainer=document.querySelector('#projects');
const projectList = [
  {id:'documents',type:'ai',org:'Frisidea Tech · 2026',title:'Enterprise document ingestion',summary:'An embedding model converts each chunk of text into a vector. PostgreSQL stores and indexes the vectors with pgvector so teams can search by meaning.',impact:'More than one million documents processed. Knowledge can be queried through AI.',tags:'Prefect · LangGraph · PostgreSQL / pgvector'},
  {id:'assistant',type:'ai',org:'Frisidea Tech · 2026',title:'Internal knowledge assistant',summary:'Knowledge workflows with retrieval evaluation, source selection, and tracing to keep answers grounded in relevant internal information.',impact:'Teams across departments spend less time looking for internal documents.',tags:'LangGraph · Langfuse · Reranking · Agent tools'},
  {id:'portal',type:'web',org:'Frisidea Tech · 2026',title:'Internal application dashboard',summary:'A React dashboard that brings the company’s internal applications into one place.',impact:'A central starting point for internal tools, alongside Laravel/React work on image similarity, content moderation, and advertising recommendations.',tags:'React · Frontend design · Laravel · AI integration'},
  {id:'ingestion',type:'data',org:'Kazee Digital Indonesia · 2024',title:'Kafka ingestion that can wait',summary:'A replicated three-node Kafka cluster between crawlers and MongoDB, with consumers that manage the flow of data downstream.',impact:'Records can wait in Kafka during MongoDB overload or outages, reducing failed crawler writes.',tags:'Kafka KRaft · Consumer groups · MongoDB'},
  {id:'cache',type:'data',org:'Kazee Digital Indonesia · 2024',title:'A faster path for repeated ML inputs',summary:'A three-node Redis HA cache with Sentinel and HAProxy. Repeated inputs reuse previous analysis results without running the models again.',impact:'Reduced GPU load by up to 60%.',tags:'Redis · Sentinel · HAProxy · Grafana'},
  {id:'social',type:'graph',org:'Kazee Digital Indonesia · 2022–2023',title:'Social network & sentiment analysis',summary:'Graph applications for exploring social accounts, entities, and their connections. Selecting a node opens the source posts behind its relationships.',impact:'Analysts can follow a conversation back to its content, with sentiment, source, and time filters.',tags:'Laravel · AntV G6 · Graph API · Sentiment'}
];
const dashboardShots=[];
function portalIllustration(usePhotos=dashboardShots.length>0) {
 const slides=usePhotos?dashboardShots.map((shot,i)=>
   `<button class="dashboard-shot" data-open-shot="${i}" aria-label="View ${shot.title.toLowerCase()} screenshot"><img src="${shot.file}" alt="${shot.alt}" width="1280" height="720" loading="lazy"></button>`
 ):Array.from({length:5},(_,i)=>`<div class="dashboard-shot dashboard-demo">${dashboardDemo(i)}</div>`);
 return `<div class="dashboard-gallery">
   <div class="dashboard-track" role="region" aria-label="${usePhotos?'Dashboard screenshots':'Dashboard illustration'}" tabindex="0">${slides.join('')}</div>
   <div class="dashboard-dots" role="group" aria-label="${usePhotos?'Choose screenshot':'Choose slide'}">
     ${slides.map((_,i)=>`<button data-select-shot="${i}" aria-label="${usePhotos?'Show screenshot '+(i+1)+' of 5':(i+1)+' / 5'}" aria-pressed="${i===0}"><span></span></button>`).join('')}
   </div></div>`;
}
projectContainer.addEventListener('error',event=>{
 if(!event.target.matches('.dashboard-shot img'))return;
 const scene=event.target.closest('.portal');
 if(!scene?.isConnected)return;
 stopCarousel();
 scene.innerHTML=portalIllustration(false);
 localize(scene);
 observePlates(scene);
 stopCarousel=startCarousel(scene);
},true);

function moveDashboard(track,index) {
 track.scrollTo({left:track.clientWidth*index,behavior:motionPreference.matches?'instant':'smooth'});
}

let stopCarousel=()=>{};
function startCarousel(root){
 const gallery=root.querySelector('.dashboard-gallery');
 if(!gallery)return ()=>{};
 const track=gallery.querySelector('.dashboard-track');
 const dots=gallery.querySelectorAll('[data-select-shot]');
 const current=()=>Math.round(track.scrollLeft/track.clientWidth);
 let visible=false,hovered=false,timer;
 function schedule(){
   clearTimeout(timer);
   if(!visible||hovered||document.hidden||motionPreference.matches||
      gallery.matches(':focus-within')||document.querySelector('#screenshot-dialog[open]'))return;
   timer=setTimeout(()=>moveDashboard(track,(current()+1)%dots.length),5000);
 }
 const observer=new IntersectionObserver(([entry])=>{
   visible=entry.intersectionRatio>=.5;
   schedule();
 },{threshold:.5});
 observer.observe(track);
 const events=new AbortController();
 const on=(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal});
 on(track,'scroll',()=>{
   const index=current();
   dots.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===index)));
   schedule();
 });
 on(gallery,'pointerenter',e=>{hovered=e.pointerType==='mouse';schedule()});
 on(gallery,'pointerleave',()=>{hovered=false;schedule()});
 on(gallery,'focusin',schedule);
 on(gallery,'focusout',()=>queueMicrotask(schedule));
 on(document,'visibilitychange',schedule);
 on(motionPreference,'change',schedule);
 on(track,'keydown',event=>{
   const destinations={ArrowLeft:current()-1,ArrowRight:current()+1,Home:0,End:dots.length-1};
   if(!Object.hasOwn(destinations,event.key))return;
   event.preventDefault();
   const index=Math.max(0,Math.min(dots.length-1,destinations[event.key]));
   if(event.target!==track)track.children[index].focus({preventScroll:true});
   moveDashboard(track,index);
 });
 return ()=>{visible=false;clearTimeout(timer);observer.disconnect();events.abort()};
}
function randSeed(seed) {
 return () => {
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;
  return seed/4294967296;
 };
}
function referenceSnaModel(compact=false){
 const rnd=randSeed(202412), nodes=[],edges=[],seen=new Set();
 const pick=a=>a[Math.floor(rnd()*a.length)];
 const normal=()=>Math.sqrt(-2*Math.log(Math.max(.00001,rnd())))*Math.cos(2*Math.PI*rnd());
 const first=['Raka','Nadia','Dimas','Sari','Arif','Nisa','Bima','Ayu','Fajar','Tari','Rizky','Dewi','Rian','Putri','Bagas','Intan','Hana','Reno','Wulan','Adit','Maya','Danu','Rafi','Tika','Naufal','Laras','Fina','Yoga','Ari','Nanda','Dira','Bayu','Rani','Sinta','Galih','Fikri','Dian','Salsa','Ratri','Rama','Tio','Farah','Seno','Ika','Vina','Aji','Beni','Novi','Dito','Rara','Rizal','Nita'];
 const last=['pratama','ramadhan','sore','senja','nugraha','langit','baca','wicak','kurnia','aksara','utama','wibawa','rahman','pagi','kota','saputra','dunia','wijaya','jalanan','bincang','hujan','merdeka','ruang','sudut','fajar','jurnal','kawan','santoso','utara','timur','cerita','kopi','tengah','pesisir','darma','putra','dalam','pustaka','harian','lintas'];
 const handles=new Set(['@ruang.nalar','@dimas.aksara','@catatan.ratri']);function handle(){let h;do{h='@'+pick(first).toLowerCase()+pick(['.','_',''])+pick(last)}while(handles.has(h));handles.add(h);return h;}
 function add(name,type,x,y,r,sentiment,focus,via,show=false){let n={id:nodes.length,name,type,x,y,ax:x,ay:y,r,sentiment,focus,via,hub:type!=='Account',show,stances:{},vx:0,vy:0};nodes.push(n);return n.id}
 function link(a,b,rel,tone='Neutral',strong=false,meta={}){if(a===b)return;let k=a<b?a+':'+b:b+':'+a;if(seen.has(k))return;seen.add(k);edges.push({a,b,rel,tone,strong,...meta});}
 function stance(a,b,tone,strong=false,cross=false){nodes[a].stances[b]=tone;link(a,b,tone==='Positive'?'Supports':'Criticizes',tone,strong,{stance:true,cross});}
 const figures=[['Anies Baswedan',-345,18],['Prabowo Subianto',0,-32],['Ganjar Pranowo',345,24]];const sizes=[[[69,38],[48,66]],[[57,74],[32,64]],[[42,62],[78,54]]];
 const groups=[];
 figures.forEach(([name,x,y],g)=>{let f=add(name,'Public figure',x,y,13.5,'Neutral',null,null,true);nodes[f].focus=f;
 for(let sign of [-1,1]){let tone=sign===-1?'Positive':'Negative',rel=tone==='Positive'?'Supports':'Criticizes',hubs=[],members=[];
 for(let k=0;k<2;k++){let hx=x+(k===0?-69:65)+normal()*18,hy=y+sign*(99+normal()*22);let h=add(handle(),'Influencer',hx,hy,k===0?8.6:6.6,tone,f,null,true);nodes[h].via=h;hubs.push(h);stance(h,f,tone,true);
 let local=[];for(let j=0;j<sizes[g][sign===-1?0:1][k];j++){let angle=rnd()*Math.PI*2,rad=Math.sqrt(rnd())*(k===0?82:71);let nx=hx+Math.cos(angle)*rad+normal()*12,ny=hy+sign*61+Math.sin(angle)*rad*.76+normal()*9;let n=add(handle(),'Account',nx,ny,1.7+rnd()*1.8,tone,f,h);members.push(n);local.push(n);link(n,h,'Amplifies',tone);rnd();stance(n,f,tone);}
 for(let n of local){link(n,pick(local),'Interacts with',tone);if(rnd()<.23)link(n,pick(local),'Interacts with',tone);}}
 link(hubs[0],hubs[1],'Same conversation',tone,true);groups.push({f,tone,hubs,members});}
 });
 for(let i=0;i<groups.length;i+=2){link(groups[i].hubs[1],groups[i+1].hubs[0],'Debates','Neutral',true);}
 // Signed edges are target-specific, not an account-level political label.
 const targets=groups.filter(g=>g.tone==='Positive').map(g=>g.f);
 for(let i=0;i<groups.length;i++){
   const g=groups[i],home=targets.indexOf(g.f),other=targets[(home+1)%3],third=targets[(home+2)%3];
   // Influencers can support one ticket while criticizing another, or support two tickets.
   for(let k=0;k<g.hubs.length;k++){
     const h=g.hubs[k],alt=k===0?other:third;
     stance(h,alt,g.tone==='Positive'?(k===0?'Negative':'Positive'):(k===0?'Positive':'Negative'),true,true);
     if(k===1)stance(h,k===0?third:other,g.tone==='Positive'?'Negative':'Positive',true,true);
   }
   for(let j=0;j<g.members.length;j++){
     let n=g.members[j];
     if(j%11===0){stance(n,other,g.tone==='Positive'?'Negative':'Positive',false,true);}
     if(j%23===0){stance(n,third,g.tone==='Positive'?'Positive':'Negative',false,true);}
     if(j%19===0){let peer=groups[(i+2)%groups.length];link(n,peer.hubs[j%2],'Discusses with','Neutral',false,{cross:true});}
   }
 }
 // A few mid-sized accounts bridge opposing communities and express independent, mixed positions.
 const bridges=[
   {name:'@ruang.nalar',pair:[0,1],against:2,y:-185},
   {name:'@dimas.aksara',pair:[1,2],against:0,y:174},
   {name:'@catatan.ratri',pair:[0,2],against:1,y:28}
 ];
 for(const b of bridges){
   const f=targets[b.pair[0]],f2=targets[b.pair[1]],f3=targets[b.against];
   const x=(nodes[f].ax+nodes[f2].ax)/2;
   const id=add(b.name,'Influencer',x,b.y,9.2,'Positive',f,null,true);nodes[id].via=id;
   stance(id,f,'Positive',true,true);stance(id,f2,'Positive',true,true);stance(id,f3,'Negative',true,true);
   for(let k of b.pair)link(id,groups[k*2].hubs[0],'Interacts with','Neutral',false,{cross:true});
   for(let j=0;j<12;j++){const a=rnd()*Math.PI*2,r=20+Math.sqrt(rnd())*41;const n=add(handle(),'Account',x+Math.cos(a)*r,b.y+Math.sin(a)*r,2+rnd()*1.4,'Positive',f,id);stance(n,f,'Positive');stance(n,f2,'Positive',false,true);stance(n,f3,'Negative',false,true);link(n,id,'Amplifies','Neutral');}
 }
 function tick(active=-1){const grid=new Map(),cell=18;for(let n of nodes){const k=Math.floor(n.x/cell)+','+Math.floor(n.y/cell);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(n);let strength=n.type==='Public figure'?.035:n.hub?.018:.010;n.vx+=(n.ax-n.x)*strength;n.vy+=(n.ay-n.y)*strength;}
 for(let n of nodes){let gx=Math.floor(n.x/cell),gy=Math.floor(n.y/cell);for(let ix=-1;ix<=1;ix++)for(let iy=-1;iy<=1;iy++)for(let m of grid.get((gx+ix)+','+(gy+iy))||[]){if(m.id<=n.id)continue;let dx=m.x-n.x,dy=m.y-n.y,d=Math.hypot(dx,dy)||.01,space=n.r+m.r+4;if(d<space){let f=(space-d)*.16/d;n.vx-=dx*f;n.vy-=dy*f;m.vx+=dx*f;m.vy+=dy*f}}}
 for(let e of edges){let a=nodes[e.a],b=nodes[e.b],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;let target=e.cross?Math.max(125,Math.hypot(a.ax-b.ax,a.ay-b.ay)*.92):e.strong?110:a.hub||b.hub?70:44,force=(d-target)*(e.cross?.00020:e.stance&&!e.strong?.00035:e.strong?.0012:.0018)/d;a.vx+=dx*force;a.vy+=dy*force;b.vx-=dx*force;b.vy-=dy*force;}
 for(let n of nodes){if(n.id===active){n.vx=n.vy=0;continue}n.vx*=.72;n.vy*=.72;n.x+=Math.max(-5,Math.min(5,n.vx));n.y+=Math.max(-5,Math.min(5,n.vy));}}
 for(let i=0;i<65;i++)tick();if(compact){for(let n of nodes){let x=n.x,y=n.y; n.x=y;n.y=x;n.ax=n.x;n.ay=n.y; n.vx=n.vy=0;}}return {nodes,edges,tick};
}


const referenceSna=referenceSnaModel();
function snaIllustration(selectedId=null) {
 const {nodes,edges}=referenceSna;
 const selected=selectedId===null?null:nodes[selectedId];
 const adjacent=new Set();
 if(selected)edges.forEach(edge=>{
  if(edge.a===selected.id)adjacent.add(edge.b);
  if(edge.b===selected.id)adjacent.add(edge.a);
 });
 const minX=Math.min(...nodes.map(node=>node.x-node.r))-24;
 const minY=Math.min(...nodes.map(node=>node.y-node.r))-20;
 const width=Math.max(...nodes.map(node=>node.x+node.r))-minX+24;
 const height=Math.max(...nodes.map(node=>node.y+node.r))-minY+46;
 const edgeMarkup=edges.map(edge=>{
  const a=nodes[edge.a],b=nodes[edge.b];
  const incident=selected&&(edge.a===selected.id||edge.b===selected.id);
  if(edge.cross&&edge.stance&&!edge.strong&&!selected)return '';
  const segment=edge.cross&&edge.strong
    ? `Q${(a.x+b.x)/2} ${(a.y+b.y)/2+(a.y<b.y?-1:1)*Math.abs(a.x-b.x)*.21} `
    : 'L';
  return `<path d="M${a.x} ${a.y}${segment}${b.x} ${b.y}" class="sna-link ${edge.tone.toLowerCase()} ${edge.stance?'stance':''} ${edge.strong?'strong':''} ${selected?(incident?'focused':'quiet'):''}"/>`;
 }).join('');
 const nodeMarkup=nodes.map(node=>{
  const active=!selected||node.id===selected.id||adjacent.has(node.id);
  const mixed=Object.values(node.stances).includes('Positive')&&Object.values(node.stances).includes('Negative');
  const color=mixed?'positive':node.type==='Public figure'?'figure':node.sentiment.toLowerCase();
  const shape=(node.hub?`<circle class="touch" cx="${node.x}" cy="${node.y}" r="28"/>`:"")+`<circle cx="${node.x}" cy="${node.y}" r="${node.r}" class="${color}"/>`;
  const mixedShape=mixed?`<path d="M${node.x} ${node.y-node.r}A${node.r} ${node.r} 0 0 1 ${node.x} ${node.y+node.r}Z" class="negative"/>`:'';
  const label=node.type==='Public figure'?`<text x="${node.x}" y="${node.y+node.r+32}" text-anchor="middle">${node.name}</text>`:'';
  return `<g class="sna-point ${node.type==='Account'?'account':'hub'} ${active?'':'quiet'} ${node.id===selectedId?'selected':''}" ${node.type!=='Account'?`role="button" tabindex="0" aria-label="Show connections for ${node.name}" aria-pressed="${node.id===selectedId}" data-sna-node="${node.id}"`:''}>${shape}${mixedShape}${label}</g>`;
 }).join('');
 const bridges=nodes.filter(n=>['@ruang.nalar','@dimas.aksara','@catatan.ratri'].includes(n.name));
 const choices=bridges.map(n=>`<button data-bridge="${n.id}" aria-pressed="${selectedId===n.id}">${n.name}</button>`).join('');
 const legend=`<div class="sna-reference-legend"><span><i class="positive"></i>Support</span><span><i class="negative"></i>Criticism</span><span><i class="mixed"></i>Mixed stance</span></div>`;
 let detail=legend;
 if(selected){
   const links=Object.entries(selected.stances).map(([id,tone])=>
     `<span><i class="${tone.toLowerCase()}"></i><span>${tone==='Positive'?'Supports':'Criticizes'}</span> ${nodes[id].name}</span>`);
   // Count only incoming signed relationships for a selected figure.
   if(selected.type==='Public figure'){
     for(const tone of ['Positive','Negative']){
       const count=nodes.filter(n=>n.stances[selected.id]===tone).length;
       links.push(`<span><i class="${tone.toLowerCase()}"></i>${count} <span>${tone==='Positive'?'Support':'Criticism'}</span></span>`);
     }
   }
   detail=`<div class="sna-detail"><b>${selected.name}</b><div class="sna-reference-legend">${links.join('')}</div></div>`;
 }
 return `<div class="sna-reference"><div class="choices">
   <button data-reset-graph aria-pressed="${!selected}">All accounts</button>${choices}</div>
   <svg viewBox="${minX} ${minY} ${width} ${height}" role="group" aria-label="Illustrative social network based on the supplied reference, showing figures, influencers, connected accounts, and sentiment on relationships.">${edgeMarkup}${nodeMarkup}</svg>
   <div class="graph-caption"><div aria-live="polite">${detail}</div><small>Sample data</small></div></div>`;
}
function illustration(id) {
 switch(id) {
  case 'documents': return documentFlow();
  case 'assistant': return assistantFlow();
  case 'portal': return portalIllustration();
  case 'ingestion': return kafkaFlow();
  case 'cache': return cacheFlow();
  case 'social': return snaIllustration();
 }
}
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const plateObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting&&!motionPreference.matches)entry.target.unpauseAnimations();
  else entry.target.pauseAnimations();
 }
});
function observePlates(root){
 root.querySelectorAll('.plate').forEach(plate=>plateObserver.observe(plate));
}
motionPreference.addEventListener('change',()=>{
 plateObserver.disconnect();
 observePlates(projectContainer);
});
function renderProjects(filter) {
 stopCarousel();
 plateObserver.disconnect();
 projectContainer.innerHTML=projectList.filter(p=>filter==='all'||p.type===filter).map(p=>`<article class="project" id="project-${p.id}"><div class="project-illustration ${p.id}" data-illustration="${p.id}">${illustration(p.id)}</div><div class="project-copy"><span class="meta">${p.org}</span><h3>${p.title}</h3><p>${p.summary}</p><p class="project-impact">${p.impact}</p><div class="tags">${p.tags}</div></div></article>`).join('');
 localize(projectContainer);
 observePlates(projectContainer);
 stopCarousel=startCarousel(projectContainer);
}
renderProjects('all');
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(item=>{
  item.classList.toggle('active',item===button);
  item.setAttribute('aria-pressed',String(item===button));
 });
 renderProjects(button.dataset.filter);
}));
projectContainer.addEventListener('click',event=>{
 const button=event.target.closest('button');
 const scene=button?.closest('[data-illustration]');
 if(button?.matches('[data-reset-graph]')){
   scene.innerHTML=snaIllustration();
   localize(scene);
   scene.querySelector('[data-reset-graph]').focus({preventScroll:true});
   return;
 }
 if(button?.matches('[data-bridge]')){
   selectSnaNode(scene.querySelector('[data-sna-node="'+button.dataset.bridge+'"]'),true);
   return;
 }
 if(button?.matches('[data-question]')){
   scene.innerHTML=assistantFlow(Number(button.dataset.question));
   scene.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 }
 if(button?.matches('[data-source]')) {
  const panel=button.nextElementSibling;
  panel.hidden=!panel.hidden;
  button.setAttribute('aria-expanded',String(!panel.hidden));

 }
 if(button?.matches('[data-cache],[data-outage]'))plateObserver.unobserve(scene.querySelector('.plate'));
 if(button?.matches('[data-outage]')) button.closest('[data-illustration]').innerHTML=kafkaFlow(button.getAttribute('aria-pressed')!=='true');
 if(button?.matches('[data-cache]')) button.closest('[data-illustration]').innerHTML=cacheFlow(button.getAttribute('aria-pressed')==='true');
 if(button?.matches('[data-cache],[data-outage]')){
   observePlates(scene);
   scene.querySelector('button').focus({preventScroll:true});
 }
 const screenshotButton=event.target.closest('[data-open-shot]');
 if(screenshotButton)openDashboardShot(Number(screenshotButton.dataset.openShot),screenshotButton);
 const screenshotTab=event.target.closest('[data-select-shot]');
 if(screenshotTab){
  moveDashboard(screenshotTab.closest('.dashboard-gallery').querySelector('.dashboard-track'),Number(screenshotTab.dataset.selectShot));
 }
 const node=event.target.closest('[data-sna-node]');
 if(node)selectSnaNode(node);
 localize(projectContainer);
});
function selectSnaNode(node,fromBridge=false) {
 const id=node.getAttribute('aria-pressed')==='true'?null:Number(node.dataset.snaNode);
 const panel=node.closest('[data-illustration]');
 panel.innerHTML=snaIllustration(id);
 localize(panel);
 const focusId=id??Number(node.dataset.snaNode);
 panel.querySelector((fromBridge?'[data-bridge="':'[data-sna-node="') + focusId + '"]').focus({preventScroll:true});
}
projectContainer.addEventListener('keydown',event=>{
 const node=event.target.closest('[data-sna-node]');
 if(node&&(event.key==='Enter'||event.key===' ')){
  event.preventDefault();
  selectSnaNode(node);
 }
});
const screenshotDialog=document.querySelector('#screenshot-dialog');
let screenshotOpener;
function openDashboardShot(index,opener) {
 const shot=dashboardShots[index];
 screenshotOpener=opener;
 document.querySelector('#screenshot-content').innerHTML=`<h2 id="screenshot-title">${shot.title}</h2><img src="${shot.file}" alt="${shot.alt}" width="1280" height="720">`;
 localize(screenshotDialog);
 screenshotDialog.showModal();
}
document.querySelector('[data-close-screenshot]').addEventListener('click',()=>screenshotDialog.close());
screenshotDialog.addEventListener('close',()=>screenshotOpener?.focus({preventScroll:true}));
screenshotDialog.addEventListener('click',event=>{
 if(event.target!==screenshotDialog)return;
 const rect=screenshotDialog.getBoundingClientRect();
 if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)screenshotDialog.close();
});
const career=document.querySelector('#career-timeline');
let scrollPending=false;
function updateCareer() {
 scrollPending=false;
 const rect=career.getBoundingClientRect();
 const fill=Math.max(0,Math.min(rect.height,innerHeight*.62-rect.top));
 career.style.setProperty('--career-fill',fill+'px');
 const entries=[...career.querySelectorAll('article')];
 const current=Math.max(0,entries.findLastIndex(entry=>entry.getBoundingClientRect().top+32<Math.min(340,innerHeight*.46)));
 entries.forEach((entry,i)=>{
   entry.classList.toggle('passed',entry.getBoundingClientRect().top+32<innerHeight*.62);
   entry.classList.toggle('current',i===current);
 });
 document.querySelectorAll('.layers a').forEach((link,i)=>{
   if(i===current)link.setAttribute('aria-current','step');
   else link.removeAttribute('aria-current');
 });
}
function scheduleCareer() {
 if(!scrollPending){scrollPending=true;requestAnimationFrame(updateCareer);}
}
addEventListener('scroll',scheduleCareer,{passive:true});
addEventListener('resize',scheduleCareer);
new ResizeObserver(scheduleCareer).observe(career);
updateCareer();
