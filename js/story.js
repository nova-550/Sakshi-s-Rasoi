/* PART 3: FOUNDER STORY. Fade-in on scroll + journey slideshow (progress bar drives autoplay, pauses on hover/focus). */
(function(){
  const els=document.querySelectorAll('.story .reveal');
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'))}
  else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
    els.forEach((e,i)=>{e.style.transitionDelay=(i%4)*90+'ms';io.observe(e)})}
  const show=document.getElementById('show'),slides=[...show.querySelectorAll('.slide')],segs=[...document.querySelectorAll('#segs button')],cnt=document.getElementById('cnt');
  slides.forEach(s=>{const h=s.querySelector('h3');h.innerHTML=h.textContent.trim().split(/\s+/).map((w,k)=>`<span class="w"><i style="--k:${k}">${w}</i></span>`).join('')});
  slides.forEach(s=>{const p=s.querySelector('.stxt p');p.innerHTML=p.textContent.trim().split(/\s+/).map((w,k)=>`<span class="pw" style="--k:${k}">${w}</span>`).join(' ');
    const d=s.querySelector('.depth'),cols=['#e9c76f','#c8261b','#f4e4be'];
    for(let k=0;k<16;k++){const e=document.createElement('span'),z=40+Math.random()*220,sz=2+Math.random()*(z>180?7:4);
      e.className='dust';e.style.cssText=`left:${48+Math.random()*50}%;bottom:${10+Math.random()*50}%;width:${sz}px;height:${sz}px;background:${cols[k%3]};--z:${z.toFixed(0)}px;--dx:${(Math.random()*120-60).toFixed(0)}px;--t:${(7+Math.random()*7).toFixed(1)}s;--d:${(Math.random()*5).toFixed(1)}s;--o:${(.35+Math.random()*.55).toFixed(2)};--b:${z>180?'2px':'0'}`;d.appendChild(e)}});
  let cur=0,t;
  function go(n){const old=cur;cur=(n+slides.length)%slides.length;
    slides.forEach(s=>s.classList.remove('prev'));
    if(old!==cur){slides[old].classList.add('prev');clearTimeout(t);t=setTimeout(()=>slides[old].classList.remove('prev'),1400)}
    slides.forEach((s,i)=>{s.classList.toggle('on',i===cur);s.setAttribute('aria-hidden',i!==cur)});
    segs.forEach((b,i)=>{b.classList.remove('on','done');void b.offsetWidth;if(i<cur)b.classList.add('done');if(i===cur)b.classList.add('on')});
    cnt.textContent=String(cur+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')}
  segs.forEach((b,i)=>b.onclick=()=>go(i));
  document.getElementById('prev').onclick=()=>go(cur-1);document.getElementById('next').onclick=()=>go(cur+1);
  segs.forEach(b=>b.addEventListener('animationend',()=>go(cur+1)));
  show.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
  let x0=null;show.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
  show.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(cur+(d<0?1:-1));x0=null});
  show.addEventListener('mousemove',e=>{const r=show.getBoundingClientRect();show.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));show.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3))});
  go(0);
  /* start the cinematic sequence only once the slideshow is on screen */
  if('IntersectionObserver' in window){new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){show.classList.add('live');o.disconnect()}},{threshold:.35}).observe(show)}else show.classList.add('live');
})();
