const d=document,r=d.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer: fine)').matches;
d.getElementById('theme').onclick=()=>{const t=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});
d.querySelectorAll('.card').forEach(c=>{io.observe(c);
c.onpointermove=e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height,s=(k,v)=>c.style.setProperty(k,v);
s('--x',x*100+'%');s('--y',y*100+'%');s('--g',x*360+'deg');if(!calm&&fine){s('--rx',(.5-y)*4+'deg');s('--ry',(x-.5)*4+'deg')}};
c.onpointerleave=()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}});
if(fine&&!calm){const make=n=>{const e=d.createElement('div');e.className=n;e.hidden=true;d.body.append(e);return e},glow=make('glow'),ring=make('ring');let x=0,y=0,a=0,b=0;
addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;glow.hidden=ring.hidden=false;glow.style.translate=x+'px '+y+'px';ring.classList.toggle('big',!!e.target.closest('a,button'))});
(function loop(){a+=(x-a)*.18;b+=(y-b)*.18;ring.style.translate=a+'px '+b+'px';requestAnimationFrame(loop)})()}
