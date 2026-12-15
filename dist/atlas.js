(() => {
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const layers=document.querySelector('.layers');
  const entries=[...document.querySelectorAll('.timeline article')];
  const stages=['AI','Data','Backend','Education'];
  const etchings=[
    repeat(14,i=>`<ellipse rx="38" ry="16" transform="rotate(${i*13})"/>`),
    repeat(9,i=>`<path d="M-43 ${i*8-33}q21-19 43 0t43 0"/>`),
    repeat(4,i=>`<g transform="rotate(${i*90})"><rect x="6" y="6" width="32" height="32" rx="4"/><path d="M12 14h18m-18 7h12"/></g>`),
    '<rect x="-25" y="-25" width="50" height="50" rx="5"/>'+repeat(4,i=>`<g transform="rotate(${90*i})">${repeat(6,j=>`<path d="M${j*8-20} -25v-17"/>`)}</g>`)
  ];
  layers.innerHTML=stages.map((stage,i)=>{
    entries[i].id=['frisidea','kazee','halofina','andalas'][i];
    return `<a href="#${entries[i].id}">
      <svg viewBox="0 0 250 130" aria-hidden="true">
        <path class="slab" d="M10 58v10l115 55 115-55V58L125 4Z"/>
        <path class="face" d="M10 58L125 3 240 58 125 113Z"/>
        <g transform="matrix(1 .48 -1 .48 125 58)">${etchings[i]}</g>
      </svg><span>${stage}</span></a>`;
  }).join('');
  localize(layers);
  scheduleCareer();

  // One line drawing per skill family, following the geometry of the hero.
  const drawings=[
    repeat(13,i=>`<ellipse rx="26" ry="10" transform="rotate(${i*14})"/>`),
    repeat(9,i=>`<path d="M-26 ${i*4-16}q13-18 26 0t26 0"/>`),
    repeat(6,i=>`<rect x="-25" y="-24" width="31" height="29" rx="3" transform="translate(${i*4} ${i*4})"/>`),
    repeat(8,i=>`<ellipse cy="${i*5-18}" rx="22" ry="8"/>`),
    repeat(6,i=>`<path d="M0 -26L23 13H-23Z" transform="rotate(${i*10})"/>`),
    repeat(9,i=>`<g transform="rotate(${i*40})"><path d="M0-24L16 18 -24-4Z"/><circle cy="-24" r="3" fill="currentColor"/></g>`),
    repeat(9,i=>`<ellipse rx="${25-i*2.55}" ry="${16-i*1.5}"/>`)
  ];
  const rows=[...document.querySelectorAll('.skill-row')];
  const normalize=value=>value.toLowerCase().replace(/[\s.\-_/]/g,'');
  const catalogue=rows.map((row,i)=>{
    const heading=row.querySelector('h3');
    heading.insertAdjacentHTML('beforebegin',`<svg class="skill-glyph" viewBox="-32 -32 64 64" aria-hidden="true">${drawings[i]}</svg>`);
    const title=originalText.get(heading.firstChild)||heading.textContent;
    return {row, category:normalize(title+' '+(indonesianCopy[title]||'')), items:[...row.querySelectorAll('li')]};
  });
  const input=document.querySelector('#skill-search');
  const empty=document.querySelector('.empty-skills');
  function filter(){
    const query=normalize(input.value);
    let found=false;
    for(const {row,category,items} of catalogue){
      const entireGroup=category.includes(query);
      items.forEach(item=>item.hidden=!entireGroup&&!normalize(item.textContent).includes(query));
      row.hidden=items.every(item=>item.hidden);
      if(!row.hidden)found=true;
    }
    empty.hidden=found;
  }
  input.addEventListener('input',filter);
  empty.querySelector('button').onclick=()=>{input.value='';filter();input.focus()};
})();
