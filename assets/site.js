{
const $=i=>document.getElementById(i),q=(s,r=document)=>[...r.querySelectorAll(s)],R=document.documentElement,red=matchMedia('(prefers-reduced-motion:reduce)').matches,im=(n,a='')=>`<img src="assets/img/${n}.jpg" alt="${a}" loading="lazy">`;
R.classList.add('js');
let lg;try{lg=localStorage.getItem('tc-lang')}catch(e){}lg=lg||((navigator.language||'es').startsWith('es')?'es':'en');
const setL=v=>{R.dataset.lang=R.lang=v;try{localStorage.setItem('tc-lang',v)}catch(e){}};setL(lg);
q('.la').forEach(b=>b.onclick=()=>setL(R.dataset.lang==='es'?'en':'es'));
const D=DATA,one=D.booth.map(n=>`<span>${n}</span>`).join('');$('mq').innerHTML=one+one;
$('sl').innerHTML=D.sets.map((x,i)=>`<button class="sc" data-i="${i}"><span class="im">${im(x.img)}<span class="pl">${L('Ver set','Watch set')} ▶\uFE0E</span></span><h3>${x.t}</h3><p>${x.s}</p></button>`).join('');
$('rel').innerHTML=D.releases.map((x,i)=>`<${x.u?`a href="${x.u}" target="_blank" rel="noopener"`:'div'} class="rl" data-r style="--d:${i*.07}s"><span class="im">${x.img?im(x.img,'Portada de '+x.t):`<span class="ph">${x.t}</span>`}${x.tag?`<span class="tg">${x.tag}</span>`:''}</span><h3>${x.t}</h3><p>${x.l}</p></${x.u?'a':'div'}>`).join('');
$('sa').innerHTML=D.support.map(x=>`<li data-r><b>${x[0]}</b><span>${x[1]}</span></li>`).join('');
const n=new Date(),td=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;
$('dl').innerHTML=D.dates.map(x=>`<div data-r><h3>${x.e}</h3><span>${[x.w,x.c].filter(Boolean).join('<br>')}</span>${x.d&&x.d>=td?`<em>${x.f}</em>`:`<span>${x.f||''}</span>`}</div>`).join('');
$('ga').innerHTML=D.photos.map((x,i)=>`<button class="im ${x[1]}" data-i="${i}" data-r aria-label="Foto ${i+1}">${im(x[0])}</button>`).join('');
$('ig').innerHTML=D.ig.map(x=>`<a class="c" href="https://www.instagram.com/${x[0]}/" target="_blank" rel="noopener"><span class="im">${im(x[1])}</span><p>${x[2]}</p></a>`).join('');
let le=null;if(!red&&window.Lenis){le=new Lenis({duration:1.1});const f=t=>{le.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}
const nav=document.querySelector('nav'),ov=document.querySelector('.ov'),mb=document.querySelector('.mb');
const menu=o=>{ov.classList.toggle('on',o);mb.setAttribute('aria-expanded',o);le&&(o?le.stop():le.start());sc()};mb.onclick=()=>menu(!ov.classList.contains('on'));
q('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));menu(false);if(le&&t){e.preventDefault();le.scrollTo(t)}}));
const zones=q('[data-n]'),hp=$('hp'),fx=$('fx');let ly=0;
function sc(){const y=scrollY,h=innerHeight,op=ov.classList.contains('on');let c='k';for(const z of zones)if(z.getBoundingClientRect().top<=34)c=z.dataset.n;
 nav.classList.toggle('lt',c==='w'||op);nav.classList.toggle('sm',y>h*.7);nav.classList.toggle('hide',y>ly+2&&y>h*.3&&!op);ly=y;if(red){fx.style.clipPath='none';return}
 if(y<h){const p=y/h;hp.style.transform=`translate3d(0,${y*.3}px,0)`;$('h1').style.transform=`translate3d(${-p*14}vw,0,0)`;$('h2').style.transform=`translate3d(${p*14}vw,0,0)`}
 const b=fx.closest('.big').getBoundingClientRect(),p=Math.min(1,Math.max(0,(h*.75-b.top)/(h*1.1)));fx.style.clipPath=`inset(${22*(1-p)}% ${24*(1-p)}%)`}
addEventListener('scroll',sc,{passive:true});addEventListener('resize',sc);sc();
const io=new IntersectionObserver(s=>s.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6%'});q('[data-r]').forEach(e=>io.observe(e));
const vio=new IntersectionObserver(s=>s.forEach(e=>e.isIntersecting&&!red?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.15});q('.vs video').forEach(v=>vio.observe(v));
q('[data-s]').forEach(b=>b.onclick=()=>{const[i,d]=b.dataset.s.split(','),e=$(i);e.scrollBy({left:d*(e.firstElementChild.offsetWidth+20),behavior:'smooth'})});
const md=$('md'),lb=$('lb');let cur=0,bk;const open=m=>{bk=document.activeElement;m.classList.add('on');le&&le.stop();m.querySelector('[data-x]').focus()},close=()=>{q('.md.on').forEach(m=>m.classList.remove('on'));$('fr').innerHTML='';le&&le.start();bk&&bk.focus()};
$('sl').onclick=e=>{const b=e.target.closest('.sc');if(!b)return;const x=D.sets[b.dataset.i];$('fr').innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${x.id}?autoplay=1&rel=0" title="${x.t}" allow="autoplay;encrypted-media;picture-in-picture" allowfullscreen></iframe>`;$('yt').href='https://www.youtube.com/watch?v='+x.id;open(md)};
const show=i=>{cur=(i+D.photos.length)%D.photos.length;$('li').src=`assets/img/${D.photos[cur][0]}.jpg`};
$('ga').onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);open(lb)}};$('lp').onclick=()=>show(cur-1);$('ln').onclick=()=>show(cur+1);
q('[data-x]').forEach(b=>b.onclick=close);q('.md').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)close()}));
addEventListener('keydown',e=>{if(e.key==='Escape'){close();menu(false)}if(lb.classList.contains('on')){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)}});
}
