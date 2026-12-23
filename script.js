// Animated name letters
const h1=document.getElementById('name');
h1.innerHTML=h1.innerHTML.split('<br>').map(w=>[...w].map(c=>`<span aria-hidden="true">${c}</span>`).join('')).join('<br>');
h1.querySelectorAll('span').forEach((s,i)=>s.style.animationDelay=(i*60+200)+'ms');

// Typing effect
const roles=['an MCA student','learning something new daily','curious about code','building projects to grow'];
const el=document.getElementById('typed');let r=0,c=0,del=false;
(function type(){
  const t=roles[r];c+=del?-1:1;el.textContent=t.slice(0,c);
  let d=del?35:80;
  if(!del&&c===t.length){d=1500;del=true}
  else if(del&&c===0){del=false;r=(r+1)%roles.length;d=300}
  setTimeout(type,d);
})();

// Scroll reveal + count up + staggered children
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
  e.target.querySelectorAll('[data-n]').forEach(n=>{
    const to=+n.dataset.n;let v=0;const step=Math.max(1,Math.ceil(to/40));
    const t=setInterval(()=>{v=Math.min(to,v+step);n.textContent=v;if(v>=to)clearInterval(t)},30);
  });
}),{threshold:.15});
document.querySelectorAll('.sec').forEach(s=>{s.classList.add('reveal');io.observe(s)});
document.querySelectorAll('.skills,.projects,.stats,.timeline').forEach(s=>{s.classList.add('stagger');[...s.children].forEach((c,i)=>c.style.transitionDelay=i*120+'ms');io.observe(s)});

// Scroll progress + timeline draw
const tl=document.querySelector('.timeline');
addEventListener('scroll',()=>{
  const h=document.documentElement;
  document.getElementById('progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
  const b=tl.getBoundingClientRect();
  tl.style.setProperty('--tl',Math.max(0,Math.min(100,(innerHeight*.7-b.top)/b.height*100))+'%');
},{passive:true});

// Scramble headings
const chars='!<>-_\\/[]{}=+*^?#';
const hio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;hio.unobserve(e.target);
  const el=e.target,txt=el.textContent;let f=0;
  const t=setInterval(()=>{
    el.textContent=[...txt].map((ch,i)=>ch===' '?' ':i<f/2?ch:chars[Math.random()*chars.length|0]).join('');
    if(++f>txt.length*2){clearInterval(t);el.textContent=txt}
  },35);
}),{threshold:.8});
document.querySelectorAll('h2').forEach(h=>hio.observe(h));

// 3D tilt
document.querySelectorAll('.tilt').forEach(t=>{
  t.addEventListener('mousemove',e=>{
    const b=t.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
    t.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`;
  });
  t.addEventListener('mouseleave',()=>t.style.transform='');
});

// Magnetic buttons
document.querySelectorAll('.btn').forEach(b=>{
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();
    b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});
  b.addEventListener('mouseleave',()=>b.style.transform='');
});

// Cursor glow
const glow=document.getElementById('glow');
addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'},{passive:true});

// Theme toggle (dark by default, remembers choice)
const btn=document.getElementById('theme');
const set=m=>{document.documentElement.dataset.theme=m;btn.textContent=m==='dark'?'☀':'☾';try{localStorage.setItem('theme',m)}catch(e){}};
let saved;try{saved=localStorage.getItem('theme')}catch(e){}
set(saved||'dark');
btn.onclick=e=>{
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  const rt=document.documentElement.style;rt.setProperty('--x',e.clientX+'px');rt.setProperty('--y',e.clientY+'px');
  document.startViewTransition?document.startViewTransition(()=>set(next)):set(next);
};
document.getElementById('yr').textContent=new Date().getFullYear();

// Constellation background
const cv=document.getElementById('stars'),cx=cv.getContext('2d');
let W,H,pts=[],mouse={x:-999,y:-999};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;
  pts=Array.from({length:Math.min(90,W*H/16000|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}
size();addEventListener('resize',size);
addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY},{passive:true});
(function draw(){
  cx.clearRect(0,0,W,H);
  const col=document.documentElement.dataset.theme==='dark'?'154,133,255':'108,76,255';
  pts.forEach((p,i)=>{
    if(!reduce){p.x+=p.vx;p.y+=p.vy}
    if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    cx.fillStyle=`rgba(${col},.7)`;cx.beginPath();cx.arc(p.x,p.y,1.8,0,7);cx.fill();
    for(let k=i+1;k<pts.length;k++){const q=pts[k],d=Math.hypot(p.x-q.x,p.y-q.y);
      if(d<120){cx.strokeStyle=`rgba(${col},${.25*(1-d/120)})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}
    const dm=Math.hypot(p.x-mouse.x,p.y-mouse.y);
    if(dm<160){cx.strokeStyle=`rgba(255,125,110,${.5*(1-dm/160)})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(mouse.x,mouse.y);cx.stroke()}
  });
  requestAnimationFrame(draw);
})();
