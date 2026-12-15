const projectContainer=document.querySelector('#projects');
const projectList = [
  {id:'documents',type:'ai',org:'Frisidea Tech · 2026',title:'Enterprise document ingestion',summary:'A document-processing pipeline that turns uploaded files into searchable knowledge, from extraction to pgvector indexing.',impact:'More than one million documents processed. Knowledge can be queried through AI.',tags:'Prefect · LangGraph · PostgreSQL / pgvector'},
  {id:'assistant',type:'ai',org:'Frisidea Tech · 2026',title:'Internal knowledge assistant',summary:'Knowledge workflows with retrieval evaluation, source selection, and tracing to keep answers grounded in relevant internal information.',impact:'Teams across departments spend less time looking for internal documents.',tags:'LangGraph · Langfuse · Reranking · Agent tools'},
  {id:'portal',type:'web',org:'Frisidea Tech · 2026',title:'Internal application dashboard',summary:'A React dashboard that brings the company’s internal applications into one place.',impact:'A central starting point for internal tools, alongside Laravel/React work on image similarity, content moderation, and advertising recommendations.',tags:'React · Frontend design · Laravel · AI integration'},
  {id:'ingestion',type:'data',org:'Kazee Digital Indonesia · 2024',title:'Kafka ingestion that can wait',summary:'A replicated three-node Kafka cluster between crawlers and MongoDB, with consumers that manage the flow of data downstream.',impact:'Records can wait in Kafka during MongoDB overload or outages, reducing failed crawler writes.',tags:'Kafka KRaft · Consumer groups · MongoDB'},
  {id:'cache',type:'data',org:'Kazee Digital Indonesia · 2024',title:'A faster path for repeated ML inputs',summary:'A three-node Redis HA cache with Sentinel and HAProxy. Repeated inputs reuse previous analysis results without running the models again.',impact:'Reduced GPU load by up to 60%.',tags:'Redis · Sentinel · HAProxy · Grafana'},
  {id:'social',type:'graph',org:'Kazee Digital Indonesia · 2022–2023',title:'Social network & sentiment analysis',summary:'Graph applications for exploring social accounts, entities, and their connections. Selecting a node opens the source posts behind its relationships.',impact:'Analysts can follow a conversation back to its content, with sentiment, source, and time filters.',tags:'Laravel · AntV G6 · Graph API · Sentiment'}
];
const line = (d, cls='') => `<path d="${d}" class="flow-line ${cls}"/>`;
const text = (x,y,label,cls='') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="middle">${label}</text>`;
function documentIcon(x,y,small=false) {
  return `<g transform="translate(${x} ${y}) scale(${small?.7:1})" class="doc-icon"><path d="M0 0H27L39 12V51H0Z"/><path d="M27 0V12H39M8 23H30M8 31H30M8 39H23"/></g>`;
}
function database(x,y,label) {
  return `<g class="database" transform="translate(${x} ${y})"><path d="M-29 0V44C-29 58 29 58 29 44V0"/><ellipse rx="29" ry="10"/><path d="M-29 22C-29 36 29 36 29 22"/></g>${text(x,y+88,label)}`;
}
function processor(x,y,label,symbol) {
  return `<g transform="translate(${x} ${y})" class="processor"><rect x="-30" y="-28" width="60" height="56" rx="7"/><path d="M-40 -17H-30M-40 0H-30M-40 17H-30M30 -17H40M30 0H40M30 17H40M-17 -38V-28M0 -38V-28M17 -38V-28M-17 28V38M0 28V38M17 28V38"/>${text(0,8,symbol,'symbol')}</g>${text(x,y+65,label)}`;
}
function svg(label,body) {return `<div class="diagram-scroll" tabindex="0" role="region" aria-label="${label}"><svg viewBox="0 0 660 330" role="img" aria-label="${label}">${body}</svg></div>`;}
function documentFlow() {
 const pages=documentIcon(47,139)+documentIcon(58,127)+documentIcon(69,115);
 const chunks=[0,1,2].map((n)=>`<g transform="translate(198 ${105+n*45})" class="context-chunk chunk-${n}"><rect width="75" height="35" rx="4"/><path d="M9 11H61M9 18H55M9 25H42"/></g>`).join('');
 const vectors=[0,1,2].map(n=>`<g class="vector-row chunk-${n}" transform="translate(339 ${114+n*40})"><rect width="89" height="19" rx="3"/>${[8,19,12,25,15,22,10].map((h,i)=>`<path d="M${9+i*11} ${17-h/2}V${3+h/2}"/>`).join('')}</g>`).join('');
 const cluster=Array.from({length:23},(_,i)=>{const group=i%3,angle=i*2.39996,r=5+Math.sqrt(i)*3;return `<circle cx="${464+group*15+Math.cos(angle)*r}" cy="${112+group*29+Math.sin(angle)*r}" r="2.7" class="cluster-dot chunk-${group}"/>`}).join('');
 const outline=`<rect class="prefect-envelope" x="14" y="41" width="632" height="263" rx="12"/><rect class="prefect-label-bg" x="35" y="29" width="81" height="24" rx="4"/>${text(75,46,'Prefect','prefect-label')}`;
 return `<div class="document-architecture">${svg('Prefect encloses the complete workflow. Documents become contextual text chunks, then embedding vectors grouped by similarity, and finally a pgvector index.',outline+line('M119 162H188M283 162H329M518 162H552')+pages+text(86,238,'Extract text')+chunks+text(236,266,'Contextual chunks')+vectors+cluster+text(423,238,'Embeddings')+database(588,137,'pgvector'))}</div>`;
}
function assistantFlow() {
 return `<div class="knowledge-scene">
  <div class="knowledge-question"><span class="question-mark">?</span><span>Where is the leave policy?</span></div>
  <div class="knowledge-body">
   <div class="knowledge-library">
    <div class="library-page selected"><span class="paper-corner"></span><b>Employee handbook</b><i></i><i></i><span class="matched-passage">Leave policy</span><i></i><i></i></div>
    <div class="library-other"><span>▤</span> Project notes</div>
    <div class="library-other"><span>▤</span> Security guide</div>
   </div>
   <div class="knowledge-connector" aria-hidden="true"><span></span><b>⌕</b><span></span></div>
   <div class="knowledge-response"><span class="answer-symbol">✳</span><p>The leave policy is in the <mark>employee handbook.</mark><sup>1</sup></p><button class="source-button" data-source aria-expanded="false">1 · Employee handbook</button><div class="source-preview" hidden><b>Matched section</b><p>Employee handbook / Leave policy</p></div></div>
  </div>
  <div class="knowledge-footer"><span class="citation-line"></span><span>Example · answer grounded in a document</span></div>
 </div>`;
}
function portalIllustration(){
 return '<div class="portal-scene"><div class="portal-toolbar"><span class="portal-mark">✳</span>Dashboard<span class="portal-profile"></span></div><div class="portal-main"><div class="portal-apps"><div class="portal-app"><span class="app-image"><i></i><i></i></span><b>Image search</b></div><div class="portal-app"><span class="app-shield">✓</span><b>Moderation</b></div><div class="portal-app"><span class="app-recommend"><i></i><i></i><i></i></span><b>Ads</b></div></div></div></div>';
}
function kafkaFlow(blocked=false) {
 const packets=Array.from({length:12},(_,i)=>`<rect x="${252+i%6*21}" y="${95+Math.floor(i/6)*27}" width="14" height="17" rx="2" class="packet"/>`).join('');
 return `<div class="diagram-title">A buffer between crawling and storage</div>${svg('Crawler records pass through replicated Kafka brokers. During a MongoDB outage the queue retains them.',line('M90 128H230')+line('M402 128H545',blocked?'blocked':'')+processor(66,128,'Crawlers','≋')+`<g class="broker"><rect x="244" y="56" width="168" height="116" rx="8"/><rect x="238" y="62" width="168" height="116" rx="8"/><rect x="232" y="68" width="168" height="116" rx="8"/>${packets}</g>`+text(316,212,blocked?'Records wait safely':'Kafka queue')+text(316,236,'3 replicated brokers','secondary')+database(581,106,'MongoDB')+(blocked?text(487,105,'Ⅱ','warning'):text(480,105,'Consumer','secondary')))}<div class="sim-controls"><button data-outage aria-pressed="${blocked}">${blocked?'Restore database':'Simulate database outage'}</button><span>${blocked?'Queue retains incoming records.':'Records move downstream.'}</span></div><div class="visual-note">Simplified architecture · simulated outage</div>`;
}
function cacheFlow(hit=true) {
 return `<div class="diagram-title">Same input. Reuse the result.</div>${svg('Requests check Redis first. A cache hit returns a stored result. A miss runs GPU inference and caches the result.',processor(65,150,'Request','≡')+line('M105 150H230')+database(270,129,'Redis HA')+line('M300 145H553',hit?'hot':'inactive')+text(436,126,'Cached result','secondary')+line('M292 178L365 243H507L560 173',hit?'inactive':'hot')+processor(434,243,'GPU inference','✳')+processor(591,150,'Result','✓')+text(344,89,'HAProxy + Sentinel','secondary'))}<div class="sim-controls"><button data-cache aria-pressed="${!hit}">${hit?'Try a new input':'Repeat the same input'}</button><span>${hit?'Cache hit · GPU call avoided':'Cache miss · result stored for reuse'}</span></div><div class="visual-note">Request-path illustration · simulated cache</div>`;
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
  return `<path d="M${a.x} ${a.y}L${b.x} ${b.y}" class="sna-link ${edge.tone.toLowerCase()} ${edge.stance?'stance':''} ${edge.strong?'strong':''} ${selected?(incident?'focused':'quiet'):''}"/>`;
 }).join('');
 const nodeMarkup=nodes.map(node=>{
  const active=!selected||node.id===selected.id||adjacent.has(node.id);
  const mixed=Object.values(node.stances).includes('Positive')&&Object.values(node.stances).includes('Negative');
  const color=node.type==='Public figure'?'figure':node.sentiment.toLowerCase();
  const shape=`<circle cx="${node.x}" cy="${node.y}" r="${node.r}" class="${color}"/>`;
  const mixedShape=mixed?`<path d="M${node.x} ${node.y-node.r}A${node.r} ${node.r} 0 0 1 ${node.x} ${node.y+node.r}Z" class="negative"/>`:'';
  const label=node.type==='Public figure'?`<text x="${node.x}" y="${node.y+node.r+22}" text-anchor="middle">${node.name}</text>`:'';
  return `<g class="sna-point ${node.type==='Account'?'account':'hub'} ${active?'':'quiet'} ${node.id===selectedId?'selected':''}" ${node.type!=='Account'?`role="button" tabindex="0" aria-label="Show connections for ${node.name}" aria-pressed="${node.id===selectedId}" data-sna-node="${node.id}"`:''}>${shape}${mixedShape}${label}</g>`;
 }).join('');
 let detail='';
 if(selected){
  const relations=Object.entries(selected.stances).map(([id,tone])=>`${tone==='Positive'?'Supports':'Criticizes'} ${nodes[id].name}`).join(' · ');
  detail=`<div class="sna-detail" aria-live="polite"><b>${selected.name}</b><span>${relations||'Connected accounts and conversations'}</span></div>`;
 }
 return `<div class="sna-reference"><svg viewBox="${minX} ${minY} ${width} ${height}" role="group" aria-label="Illustrative social network based on the supplied reference, showing figures, influencers, connected accounts, and sentiment on relationships.">${edgeMarkup}${nodeMarkup}</svg>${detail}<div class="sna-reference-legend"><span><i class="positive"></i>Support</span><span><i class="negative"></i>Criticism</span><span><i class="mixed"></i>Mixed stance</span></div><div class="sna-reference-caption">Fictional conversations · reference illustration</div></div>`;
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
function renderProjects(filter) {
 projectContainer.innerHTML=projectList.filter(p=>filter==='all'||p.type===filter).map(p=>`<article class="project" id="project-${p.id}"><div class="project-illustration ${p.id}" data-illustration="${p.id}">${illustration(p.id)}</div><div class="project-copy"><span class="meta">${p.org}</span><h3>${p.title}</h3><p>${p.summary}</p><p class="project-impact">${p.impact}</p><div class="tags">${p.tags}</div></div></article>`).join('');
 localize(projectContainer);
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
 if(button?.matches('[data-source]')) {
  const panel=button.nextElementSibling;
  panel.hidden=!panel.hidden;
  button.setAttribute('aria-expanded',String(!panel.hidden));
  button.closest('.knowledge-scene').classList.toggle('source-open',!panel.hidden);
 }
 if(button?.matches('[data-outage]')) button.closest('[data-illustration]').innerHTML=kafkaFlow(button.getAttribute('aria-pressed')!=='true');
 if(button?.matches('[data-cache]')) button.closest('[data-illustration]').innerHTML=cacheFlow(button.getAttribute('aria-pressed')==='true');
 const node=event.target.closest('[data-sna-node]');
 if(node)selectSnaNode(node);
 localize(projectContainer);
});
function selectSnaNode(node) {
 const id=node.getAttribute('aria-pressed')==='true'?null:Number(node.dataset.snaNode);
 const panel=node.closest('[data-illustration]');
 panel.innerHTML=snaIllustration(id);
 localize(panel);
 const focusId=id??Number(node.dataset.snaNode);
 panel.querySelector('[data-sna-node="' + focusId + '"]').focus({preventScroll:true});
}
projectContainer.addEventListener('keydown',event=>{
 const node=event.target.closest('[data-sna-node]');
 if(node&&(event.key==='Enter'||event.key===' ')){
  event.preventDefault();
  selectSnaNode(node);
 }
});
const career=document.querySelector('#career-timeline');
let scrollPending=false;
function updateCareer() {
 scrollPending=false;
 const rect=career.getBoundingClientRect();
 const fill=Math.max(0,Math.min(rect.height,innerHeight*.62-rect.top));
 career.style.setProperty('--career-fill',fill+'px');
 career.querySelectorAll('article').forEach(entry=>entry.classList.toggle('passed',entry.getBoundingClientRect().top<innerHeight*.62));
}
function scheduleCareer() {
 if(!scrollPending){scrollPending=true;requestAnimationFrame(updateCareer);}
}
addEventListener('scroll',scheduleCareer,{passive:true});
addEventListener('resize',scheduleCareer);
new ResizeObserver(scheduleCareer).observe(career);
updateCareer();
