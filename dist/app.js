(() => {
  const {sin,cos,PI,hypot} = Math;
  const tau = 2 * PI;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const controls = [...document.querySelectorAll('.shapes button')];

  // One grid of particles, three surfaces. Keep the particle indices stable
  // so each point follows a continuous path when the surface changes.
  function surface(u, v, mode) {
    const a = u * tau, b = v * tau;
    if (mode === 1) {
      const y = 2*v - 1, r = Math.sqrt(1-y*y);
      return [r*cos(a), y, r*sin(a)];
    }
    if (mode === 2) {
      return [(u-.5)*2.35, .34*sin(9*u + v*4) + .16*cos(12*v - 4*u) + (v-.5)*.85, v-.5];
    }
    const x = sin(a) + 2*sin(2*a), y = cos(a) - 2*cos(2*a);
    const dx = cos(a) + 4*cos(2*a), dy = -sin(a) + 4*sin(2*a);
    const dz = -3*cos(3*a), planar = hypot(dx,dy), length = hypot(planar,dz);
    const r = .86 + .09*cos(3*a);
    const across = r*cos(b), around = r*sin(b)/length;
    return [
      (x + (dy*across - dx*dz*around)/planar)/3.72,
      (y - (dx*across + dy*dz*around)/planar + .38)/3.72,
      (-sin(3*a) + planar*around)/3.72
    ];
  }

  function sculpture(canvas, initial) {
    const ctx = canvas.getContext('2d');
    const small = innerWidth < 700;
    const rows = small ? 34 : 64, cols = small ? 148 : 310;
    const forms = [0,1,2].map(mode => {
      const points = new Float32Array(rows*cols*3);
      for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
        points.set(surface((i+.3*j)/cols % 1, (j+.5)/rows, mode), (j*cols+i)*3);
      }
      return points;
    });
    let mode=initial, points=forms[mode].slice(), start=points.slice();
    let w=0,h=0, visible=false, frame=0, last=0, time=0, morph=1;
    let targetX=0,targetY=0,tilt=0,yaw=0;
    const inks=['#aec5ff','#85a8ff','#5889ff','#376aff','#1a50ff','#133efa','#0a2ce4','#071dbd','#081899'];
    const paths=inks.map(()=>[]);
    function queue(){
      if(visible && !frame) frame=requestAnimationFrame(draw);
    }
    function draw(now){
      frame=0;
      if(!visible || !w || !h) return;
      const dt=Math.min(.05,(now-last)/1000);
      last=now;
      if(!reduced.matches) time+=dt;
      tilt+=(targetY-tilt)*.085;
      yaw+=(targetX-yaw)*.085;
      if(morph<1){
        morph=reduced.matches ? 1 : Math.min(1,morph+dt*1.12);
        const eased=morph*morph*(3-2*morph);
        const end=forms[mode];
        for(let k=0;k<points.length;k++) points[k]=start[k]+(end[k]-start[k])*eased;
      }
      const scale=Math.min(w*.43,h*.435);
      const ax=.25*sin(time*.41+.3)+tilt, ay=.36*cos(time*.32)+yaw;
      const az=-.39+.13*sin(time*.32);
      const cx=cos(ax),sx=sin(ax),cy=cos(ay),sy=sin(ay),cz=cos(az),sz=sin(az);
      ctx.clearRect(0,0,w,h);
      ctx.save();
      ctx.translate(w/2,h/2);
      // Registration marks surrounding the print.
      ctx.fillStyle='#a5a9b4';
      for(const x of [-w*.446,w*.446]) for(const y of [-h*.394,h*.394]){
        ctx.fillRect(x-5,y,11,1);ctx.fillRect(x,y-5,1,11);
      }
      for(const path of paths) path.length=0;
      const radius=scale*(small?.0095:.0059);
      for(let i=0;i<points.length;i+=3){
        let x=points[i],y=points[i+1],z=points[i+2];
        if(mode===1){
          const angle=time*.23*morph, orig=x;
          x=orig*cos(angle)-z*sin(angle);z=orig*sin(angle)+z*cos(angle);
        }
        if(mode===2) y+=morph*.16*sin(time*1.4+x*5+z*3);
        const X=x*cy-z*sy, depth=x*sy+z*cy;
        const Y=y*cx-depth*sx, Z=y*sx+depth*cx;
        const d=scale*(1+.08*Z);
        const ink=Math.max(0,Math.min(8,Math.floor(4.6+Z*5.1)));
        paths[ink].push((X*cz-Y*sz)*d,(X*sz+Y*cz)*d);
      }
      for(let n=0;n<paths.length;n++){
        const path=paths[n],r=radius*(.54+.093*n);
        ctx.fillStyle=inks[n];
        ctx.beginPath();
        for(let i=0;i<path.length;i+=2){
          ctx.moveTo(path[i]+r,path[i+1]);
          ctx.arc(path[i],path[i+1],r,0,tau);
        }
        ctx.fill();
      }
      ctx.restore();
      if(!reduced.matches) queue();
    }
    new ResizeObserver(()=>{
      w=canvas.clientWidth;h=canvas.clientHeight;
      const ratio=Math.min(devicePixelRatio,2);
      canvas.width=w*ratio;canvas.height=h*ratio;
      ctx.setTransform(ratio,0,0,ratio,0,0);
      queue();
    }).observe(canvas);
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;queue()}).observe(canvas);
    reduced.addEventListener('change',queue);
    canvas.addEventListener('pointermove',event=>{
      if(reduced.matches)return;
      targetX=(event.offsetX/w-.5)*1.1;
      targetY=(event.offsetY/h-.5)*.9;
    });
    canvas.addEventListener('pointerleave',()=>{targetX=targetY=0});
    return next=>{
      if(next===mode)return;
      start.set(points);
      mode=next;morph=0;queue();
    };
  }
  const select=sculpture(document.querySelector('#network'),0);
  sculpture(document.querySelector('#echo'),2);
  controls.forEach((button,index)=>button.addEventListener('click',()=>{
    controls.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    select(index);
  }));
  const links=[...document.querySelectorAll('nav a')];
  const sections=links.map(link=>document.querySelector(link.hash));
  function indicate(){
    const current=sections.findLastIndex(section=>section.getBoundingClientRect().top<=innerHeight*.36);
    links.forEach((link,index)=>{
      if(index===Math.max(0,current))link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll',indicate,{passive:true});
  indicate();
})();
