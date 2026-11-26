/* PART 3: FOUNDER STORY. Fade-in on scroll. */
(function(){
  const els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  els.forEach((e,i)=>{e.style.transitionDelay=(i%4)*90+'ms';io.observe(e)});
})();
