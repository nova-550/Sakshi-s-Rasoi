/* PART 4: SPICE VAULT. Filters, retail pack pricing, wholesale bulk pricing, cart drawer. */
(function(){
  const P=RASOI_PRODUCTS,$=s=>document.querySelector(s),inr=n=>"₹"+n.toLocaleString("en-IN",{maximumFractionDigits:2});
  const grid=$("#vaultGrid"),cart=[];let cat="all";
  $("#vaultChips").innerHTML=Object.entries(RASOI_CATS).map(([k,v])=>`<button class="vchip${k=="all"?" on":""}" data-k="${k}">${v}</button>`).join("");
  function card(p){
    const media=p.img?`<img src="${p.img}" alt="${p.name}" loading="lazy">`:`<div class="product-media-slot" data-label="Insert Original Image Here: ${p.name}">Insert Original Image Here:<br>${p.name}</div>`;
    return `<article class="vcard" data-id="${p.id}" data-pack="0"><div class="vmedia">${media}</div>
    <div class="vinfo"><h3>${p.name}</h3><p class="vmr">${p.mr}</p>
    <div class="retail"><div class="packs">${p.packs.map((k,j)=>`<button class="pk${j?"":" on"}" data-j="${j}">${k.l}</button>`).join("")}</div>
      <div class="buy"><b class="price"></b><button class="add" data-act="cart">Add to cart</button></div></div>
    <div class="wholesale"><label>Loose bulk weight (min 1 kg)</label><div class="kg"><button data-d="-1" aria-label="less">−</button><input type="number" min="1" value="1" aria-label="kg"><button data-d="1" aria-label="more">+</button></div>
      <div class="buy"><b class="price"></b><button class="add" data-act="bulk">Add to invoice</button></div><p class="slab"></p><span class="fssai">FSSAI compliant</span></div></div></article>`}
  function price(el){const p=P[el.dataset.id];
    el.querySelector(".retail .price").textContent=inr(p.packs[el.dataset.pack].price);
    const kg=Math.max(1,+el.querySelector("input").value||1),d=RASOI_SLAB(kg);
    el.querySelector(".wholesale .price").textContent=inr(p.rate*kg*(1-d));
    el.querySelector(".slab").textContent=`${inr(p.rate)}/kg`+(d?` · ${d*100}% slab discount`:"")+(kg>50?" · freight guidance on request":"")}
  function render(){grid.innerHTML=P.filter(p=>cat=="all"||p.cat==cat).map(card).join("");grid.querySelectorAll(".vcard").forEach(price)}
  $("#vaultChips").onclick=e=>{const k=e.target.dataset.k;if(!k)return;cat=k;document.querySelectorAll(".vchip").forEach(c=>c.classList.toggle("on",c===e.target));render()};
  grid.onclick=e=>{const el=e.target.closest(".vcard");if(!el)return;const p=P[el.dataset.id],t=e.target;
    if(t.dataset.j){el.dataset.pack=t.dataset.j;el.querySelectorAll(".pk").forEach(b=>b.classList.toggle("on",b===t));price(el)}
    if(t.dataset.d){const i=el.querySelector("input");i.value=Math.max(1,(+i.value||1)+ +t.dataset.d);price(el)}
    if(t.dataset.act=="cart"){const k=p.packs[el.dataset.pack],id=p.id+"-"+k.l,f=cart.find(c=>c.id==id);f?f.q++:cart.push({id,n:p.name,l:k.l,u:k.price,q:1});sync();toast(`${p.name} (${k.l}) added to cart`)}
    if(t.dataset.act=="bulk"){const kg=Math.max(1,+el.querySelector("input").value||1),f=RASOI_BULK.find(b=>b.id==p.id);f?f.kg+=kg:RASOI_BULK.push({id:p.id,kg});sync();document.dispatchEvent(new CustomEvent("bulkchange"));toast(`${kg} kg ${p.name} added to the invoice builder`)}};
  grid.oninput=e=>{if(e.target.tagName=="INPUT")price(e.target.closest(".vcard"))};
  /* cart drawer */
  const dr=document.createElement("aside");dr.id="drawer";dr.innerHTML=`<div class="dh"><h3>Your cart</h3><button id="dx" aria-label="Close">✕</button></div><div id="dl"></div><p class="dt" id="dtot"></p><button class="btn red" id="dco">Checkout (UPI / Card)</button><p id="dmsg"></p>`;document.body.appendChild(dr);
  const tst=document.createElement("div");tst.id="toast";document.body.appendChild(tst);let tt;
  function toast(m){tst.textContent=m;tst.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>tst.classList.remove("on"),2200)}
  function sync(){const w=document.body.dataset.mode=="wholesale";RasoiCart.setCount(w?RASOI_BULK.length:cart.reduce((a,c)=>a+c.q,0));
    $("#dl").innerHTML=cart.length?cart.map((c,j)=>`<div class="di"><span>${c.n}<small>${c.l}</small></span><span class="dq"><button data-j="${j}" data-d="-1">−</button>${c.q}<button data-j="${j}" data-d="1">+</button></span><b>${inr(c.u*c.q)}</b></div>`).join(""):"<p class='empty'>Your cart is empty.</p>";
    $("#dtot").textContent="Total "+inr(cart.reduce((a,c)=>a+c.u*c.q,0))}
  $("#dl").onclick=e=>{const j=e.target.dataset.j;if(j==null)return;cart[j].q+=+e.target.dataset.d;if(cart[j].q<1)cart.splice(j,1);sync()};
  $("#dx").onclick=()=>dr.classList.remove("open");
  $("#dco").onclick=()=>$("#dmsg").textContent=cart.length?"Order request noted. Payment gateway to be connected.":"Add a pack first.";
  $("#cartBtn").onclick=()=>{if(document.body.dataset.mode=="wholesale"){const d=$("#desk");d?d.scrollIntoView():toast(RASOI_BULK.length+" line(s) in the invoice builder")}else dr.classList.add("open")};
  document.addEventListener("modechange",()=>{sync();dr.classList.remove("open")});
  /* hooks for other parts (Flavor Finder) */
  window.RasoiVault={
    addPack(id,j){const p=P[id],k=p.packs[j],key=id+"-"+k.l,f=cart.find(c=>c.id==key);f?f.q++:cart.push({id:key,n:p.name,l:k.l,u:k.price,q:1});sync();toast(`${p.name} (${k.l}) added to cart`);dr.classList.add("open")},
    addBulk(id,kg){const f=RASOI_BULK.find(b=>b.id==id);f?f.kg+=kg:RASOI_BULK.push({id,kg});sync();document.dispatchEvent(new CustomEvent("bulkchange"));toast(`${kg} kg ${P[id].name} added to the invoice builder`)}};
  render();sync();
})();
