/* PART 1: HEADER. Owns the Retail/Wholesale mode. Other parts listen for the "modechange" event. */
(function(){
  const body=document.body, btns=document.querySelectorAll('.mode button');
  function setMode(m){
    body.dataset.mode=m; body.classList.toggle('b2b',m==='wholesale');
    btns.forEach(b=>b.classList.toggle('on',b.dataset.mode===m));
    try{localStorage.setItem('rasoiMode',m)}catch(e){}
    document.dispatchEvent(new CustomEvent('modechange',{detail:{mode:m}}));
  }
  btns.forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
  window.RasoiMode={set:setMode};
  let saved='retail'; try{saved=localStorage.getItem('rasoiMode')||'retail'}catch(e){}
  setMode(saved);
  /* Cart counter hook: later parts call RasoiCart.setCount(n) */
  window.RasoiCart={setCount:n=>document.getElementById('cartCount').textContent=n};
})();
