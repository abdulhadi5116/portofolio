// Small, self-contained illustrations. The same coordinate system keeps the
// visual weight of the different systems consistent across the project list.
const series = (n, draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
const label = (x,y,value) => `<text x="${x}" y="${y}" text-anchor="middle">${value}</text>`;
const panel = (title, body) => `<svg class="plate" viewBox="0 0 600 318" role="img" aria-label="${title}">
  <path d="M18 24h12m-6-6v12 M570 24h12m-6-6v12 M18 294h12m-6-6v12 M570 294h12m-6-6v12" class="register"/>
  ${body}</svg>`;
function stream(path, count=5, speed=3, kind='') {
  return `<path class="wire ${kind}" d="${path}"/>`+series(count,i=>
    `<circle r="${i%3===0?4:2.6}" class="packet-flow ${kind}"><animateMotion path="${path}" dur="${speed}s" begin="-${speed*i/count}s" repeatCount="indefinite"/></circle>`);
}
function storeShape(x,y,name,offline=false) {
  return `<g transform="translate(${x} ${y})" class="vault ${offline?'offline':''}">
    ${series(3,i=>`<g transform="translate(0 ${20-i*23})"><path d="M-43 0v18a43 15 0 0 0 86 0V0Z"/><ellipse rx="43" ry="15"/><circle cx="27" cy="21" r="3"/></g>`)}
  </g>${label(x,y+91,name)}`;
}
// The symbols pair three chunks with their projections, independently of colour.
const examples=[
  [334,96,'mint','<circle r="6"/>'],
  [357,111,'mint','<polygon points="0,-8 8,0 0,8 -8,0"/>'],
  [399,165,'apricot','<polygon points="0,-8 8,6 -8,6"/>']
];
function vectorProjection(){
  const grid=series(5,i=>`<path d="M${298+i*12} ${184+i*6}l72-36M${442-i*12} ${184+i*6}l-72-36M298 ${168-i*16}l72-36 72 36"/>`);
  const clouds=[[345,102,'mint'],[399,163,'apricot']].map(([x,y,tone])=>
    `<g class="${tone}">${series(28,i=>{
      const angle=i*2.39996, radius=6+Math.sqrt(i)*4.3;
      const dx=radius*Math.cos(angle),dy=radius*.74*Math.sin(angle)+dx*.32;
      return `<circle cx="${(x+dx).toFixed(1)}" cy="${(y+dy).toFixed(1)}" r="${i%3===0?2.3:1.7}" opacity="${.95-i*.013}"/>`;
    })}</g>`).join('');
  const marks=examples.map(([x,y,tone,shape],i)=>`
    <g class="${tone} match-${i}">

      <g transform="translate(${x} ${y})"><circle class="halo" r="11"/>
      <circle r="9" fill="var(--paper)"/>${shape}</g>
    </g>`).join('');
  return `<g class="space" transform="translate(104 0)">
    <g class="axes"><path d="M298 84l72-36 72 36v100l-72 36-72-36Z M298 84l72 36 72-36M370 120v100"/>
    <g opacity=".32">${grid}<path d="M370 48v100l72 36M370 148l-72 36"/></g></g>
    ${clouds}${marks}
  </g>`;
}
function chunkCards(){
  return examples.map(([, ,tone,shape],i)=>`<g transform="translate(148 ${69+58*i}) skewY(-10)">
    <g class="fragment ${tone} match-${i}"><rect width="73" height="40" rx="4"/>
    <path d="M26 11h38m-38 9h33m-33 9h${21+6*i}"/>
    <g transform="translate(13 19)">${shape}</g></g></g>`).join('');
}
// Signed bars represent a few components of each illustrative embedding.
// A similar pair shares a profile. These values are not production data.
function embeddingRows(){
  const values=[
    [9,-5,14,7,-11,5,-8,13],
    [11,-7,13,5,-13,6,-6,11],
    [-8,12,3,-12,9,-7,13,-6]
  ];
  return examples.map(([, ,tone,shape],i)=>`
    <g transform="translate(0 ${82+i*58})" class="${tone} match-${i}">
      <path class="convert" d="M224 0h22m-6-6 6 6-6 6"/>
      <g transform="translate(261 0)">${shape}</g>
      <path class="brackets" d="M279-19h-6v38h6M350-19h6v38h-6"/>
      <path class="baseline" d="M278 0h73"/>
      ${values[i].map((v,j)=>`<rect x="${281+8.8*j}" y="${Math.min(-v,0)}" width="6" height="${Math.abs(v)}" rx="1.5"/>`).join('')}
      <path class="index-arrow" d="M365 0h24m-6-6 6 6-6 6"/>
    </g>`).join('');
}
function documentFlow(){
  const pages=series(5,i=>`<g transform="translate(${45+i*4} ${110-i*4}) scale(.8) skewY(-10)">
    <path class="sheet" d="M0 0H57L77 20V113H0Z"/><path class="paper-fold" d="M57 0V20H77"/>
    ${series(9,j=>`<path d="M12 ${28+8*j}h${j%3===2?31:52}" class="print"/>`)}
    ${i===4?'<rect class="scanner" x="5" y="18" width="67" height="2"/>':''}</g>`);
  return panel('Prefect runs the pipeline. An embedding model converts each text chunk to a vector. PostgreSQL stores the vectors with pgvector. Nearby points illustrate similar meanings.',
    `<rect x="32" y="30" width="536" height="247" rx="17" class="envelope"/>
    <rect x="50" y="14" width="102" height="31" rx="15" class="stamp"/>${label(101,37,'Prefect')}
    ${series(3,i=>stream('M120 '+(113+i*21)+' L148 '+(86+i*58),1,1.3))}
    ${pages}${chunkCards()}${embeddingRows()}${vectorProjection()}
    ${label(85,248,'Extract')}${label(185,248,'Chunks')}${label(307,248,'Embeddings')}
    <g class="store-symbol" transform="translate(422 235)"><ellipse rx="10" ry="4"/><path d="M-10 0v11a10 4 0 0 0 20 0V0M-10 6a10 4 0 0 0 20 0"/></g>
    ${label(485,248,'pgvector')}`);
}

const questions = [
  ['Leave policy','Where do I request leave?','Submit a request in the HR portal.','Employee handbook','Open the HR portal, choose Leave, and enter your dates.'],
  ['Project notes','When is the project review?','The team meets on Friday.','Project notes','Friday’s review covers the prototype and feedback from the pilot.'],
  ['Security guide','How do I report a suspicious email?','Use the report button in your inbox.','Security guide','Select the message and choose Report phishing.']
];
function assistantFlow(index=0){
  const [,question,answer,source,passage]=questions[index];
  return `<div class="reader">
    <div class="choices" role="group" aria-label="Example questions">${questions.map(([title],i)=>`<button data-question="${i}" aria-pressed="${index===i}">${title}</button>`).join('')}</div>
    <div class="conversation" aria-live="polite">
      <div class="query">${question}</div>
      <div class="response"><img src="mark.svg" width="28" height="28" alt=""><div><p>${answer}</p>
      <button class="cite" data-source aria-expanded="true"><span>1</span> <b>${source}</b></button>
      <div class="passage"><mark>${passage}</mark></div></div></div>
    </div><small>Example conversation</small>
  </div>`;
}
function simulation(control,on,action,status){
  return `<div class="experiment"><button data-${control} aria-pressed="${on}">${action}</button><span role="status">${status}</span></div>`;
}
function kafkaFlow(blocked=false){
  const crawlers=series(3,i=>`<g transform="translate(54 ${55+57*i})">
    <rect width="64" height="43" rx="5" class="surface"/><path d="M0 12h64M10 23h43M10 31h24" class="ink"/>
    <circle cx="8" cy="6" r="2"/><circle cx="15" cy="6" r="2"/></g>
    ${stream('M118 '+(76+i*57)+' C166 '+(76+i*57)+' 155 '+(90+i*43)+' 212 '+(90+i*43),4,1.7)}`);
  const brokers=series(3,i=>`<g transform="translate(208 ${72+i*43})">
    <path d="M0 0l13-9h160l-13 9Z" class="lid"/><path d="M160 0l13-9v34l-13 9Z" class="side"/>
    <rect width="160" height="34" rx="2" class="surface"/>
    ${series(10,j=>`<rect class="slot ${j<3?'busy':blocked?'waiting':''}" x="${9+14.5*j}" y="8" width="10" height="18" rx="2" style="--delay:${j*.12}s"/>`)}
  </g>`);
  return panel('Crawler records pass through replicated Kafka brokers. During a MongoDB outage the queue retains them.',
    crawlers+brokers+label(86,235,'Crawlers')+label(292,235,'Kafka')+label(292,263,'3 replicated brokers')+
    (blocked?'<path d="M381 133H468" class="wire idle"/><circle class="halt" cx="426" cy="133" r="17"/><path d="M422 126v14m8-14v14" stroke="white" stroke-width="4"/>':stream('M381 133H468',4,1.6))+
    storeShape(510,144,'MongoDB',blocked))+
    simulation('outage',blocked,blocked?'Restore database':'Simulate database outage',blocked?'Queue retains incoming records.':'Records move downstream.');
}
function chip(x,y,active){
  return `<g class="chip ${active?'':'asleep'}" transform="translate(${x} ${y})">
    ${series(4,j=>`<g transform="rotate(${90*j})">${series(7,i=>`<path class="ink" d="M${i*9-27} -35v-11"/>`)}</g>`)}
    <rect x="-35" y="-35" width="70" height="70" rx="8" class="surface"/>
    ${series(25,i=>`<rect x="${-24+i%5*10}" y="${-24+Math.floor(i/5)*10}" width="8" height="8" rx="1" style="--delay:${-i*.17}s" class="core"/>`)}
    ${label(0,72,'GPU')}</g>`;
}
function cacheFlow(hit=true){
  const route=(path,active)=>active?stream(path,9,2.9):`<path d="${path}" class="wire idle"/>`;
  return panel('Requests check Redis first. A cache hit returns a stored result. A miss runs GPU inference and caches the result.',
    stream('M95 130H164',3,1.5)+
    route('M243 116C300 45 435 45 502 115',hit)+
    route('M239 155Q262 212 317 212M401 212Q467 212 504 150',!hit)+
    `<g class="signal">${series(13,i=>`<path class="ink" d="M${46+4*i} 130v${(i%2?1:-1)*(11+18*Math.sin(i*.26))}"/>`)}</g>`+
    label(72,218,'Request')+storeShape(201,127,'Redis HA')+chip(359,212,!hit)+
    `<circle class="result" cx="521" cy="132" r="31"/><path d="M506 132l10 10 19-22" stroke="white" fill="none" stroke-width="4"/>`+
    label(521,218,'Result')+label(360,46,'Cached result'))+
    simulation('cache',!hit,hit?'Try a new input':'Repeat the same input',hit?'Cache hit · GPU call avoided':'Cache miss · result stored for reuse');
}

// Public artwork for the dashboard when internal images are unavailable.
function dashboardDemo(active=0){
  const titles=['Image search','Moderation','Ads','AI workflow presets','Image search gallery'];
  const product=(x,y,n,selected)=>`<g transform="translate(${x} ${y})">
    <rect width="110" height="88" rx="8" fill="${selected?'#e8efff':'#f7f8fb'}" stroke="${selected?'currentColor':'#d5daea'}"/>
    <g transform="translate(55 45)" fill="${['#1c51f9','#182950','#99adf8','#e18b60'][n]}">
    ${n===3?'<path d="M-22-15h44l6 39h-56Z"/><path d="M-11-10v-6a11 11 0 1 1 22 0v6" class="ink"/>':
    '<path d="M-22-28l-19 12 9 17 11-5v31h42V-4l11 5 9-17-19-12H12a12 10 0 0 1-24 0Z"/><path d="M-10-6H10M-10 0H4" stroke="white" stroke-width="3"/>'}
    </g>
    ${selected?'<circle cx="99" cy="10" r="11"/><path d="M94 10l4 4 7-8" fill="none" stroke="white" stroke-width="2"/>':''}</g>`;
  const frame='<rect x="37" y="30" width="526" height="258" rx="12" fill="white"/><path d="M37 75H563" stroke="#dae1ef"/><circle cx="60" cy="53" r="5"/><circle cx="77" cy="53" r="5"/><circle cx="94" cy="53" r="5"/>';
  const drawings=[
    ()=>product(60,133,0,true)+stream('M170 178H274',4,2)+product(278,96,1,false)+product(408,96,0,true)+product(278,193,2,false)+product(408,193,3,false),
    ()=>product(90,126,1,false)+stream('M200 170H350',5,2)+'<path d="M415 99l61 24v45q0 48-61 76-61-28-61-76v-45Z"/><path d="M390 167l18 18 34-39" stroke="white" stroke-width="7" fill="none"/>',
    ()=>product(67,130,3,false)+stream('M177 174H264',4,1.5)+series(3,i=>`<rect x="265" y="${116+i*49}" width="${233-i*58}" height="28" rx="5" opacity="${1-i*.28}"/>`),
    ()=>product(70,130,0,false)+stream('M180 174H265',4,2)+chip(310,174,true)+stream('M355 174H450',4,2)+'<circle cx="478" cy="174" r="29"/><path d="M464 174l10 10 18-21" fill="none" stroke="white" stroke-width="4"/>',
    ()=>series(8,i=>product(61+i%4*122,87+Math.floor(i/4)*96,[2,0,3,1,3,1,0,2][i],i===1))
  ];
  return panel(titles[active],frame+drawings[active]());
}
