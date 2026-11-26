/* PART 6: BULK DESK. Reads RASOI_BULK (filled by the Vault), builds a GST proforma invoice in the browser as a blob. */
(function(){
  const P=RASOI_PRODUCTS,F=RASOI_FIRM,$=s=>document.querySelector(s),inr=n=>"₹"+n.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2});
  const esc=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  $("#deskSel").innerHTML=P.map(p=>`<option value="${p.id}">${p.name}</option>`).join("");
  const lines=()=>RASOI_BULK.map(b=>{const p=P[b.id],d=RASOI_SLAB(b.kg);return{...b,n:p.name,r:p.rate,d,a:p.rate*b.kg*(1-d)}});
  const tot=()=>{const L=lines(),s=L.reduce((a,l)=>a+l.a,0);return{L,s,g:s*.05,t:s*1.05}};
  function render(){const{L,s,g,t}=tot();
    $("#deskRows").innerHTML=L.length?L.map((l,j)=>`<tr><td>${l.n}</td><td><input type="number" min="1" value="${l.kg}" data-j="${j}" aria-label="kg"></td><td>${inr(l.r)}</td><td>${l.d?l.d*100+"%":"-"}</td><td>${inr(l.a)}</td><td><button class="rm" data-j="${j}" aria-label="Remove">✕</button></td></tr>`).join(""):`<tr><td colspan="6" class="none">No lines yet. Add blends from the Spice Vault or pick one below.</td></tr>`;
    $("#deskSum").innerHTML=`<span>Subtotal</span><b>${inr(s)}</b><span>GST 5%</span><b>${inr(g)}</b><span class="gt">Total</span><b class="gt">${inr(t)}</b>`+(L.some(l=>l.kg>50)?`<p>Orders above 50 kg: freight is quoted separately by our commercial desk.</p>`:"")}
  $("#deskRows").onchange=e=>{if(e.target.dataset.j!=null){RASOI_BULK[e.target.dataset.j].kg=Math.max(1,+e.target.value||1);render()}};
  $("#deskRows").onclick=e=>{if(e.target.className=="rm"){RASOI_BULK.splice(e.target.dataset.j,1);render();RasoiCart.setCount(RASOI_BULK.length)}};
  $("#deskAdd").onclick=()=>{const id=+$("#deskSel").value,kg=Math.max(1,+$("#deskKg").value||1),f=RASOI_BULK.find(b=>b.id==id);f?f.kg+=kg:RASOI_BULK.push({id,kg});render();RasoiCart.setCount(RASOI_BULK.length)};
  document.addEventListener("bulkchange",render);
  $("#deskTeaser button").onclick=()=>RasoiMode.set("wholesale");
  const val=()=>{const g=$("#bGst").value.trim().toUpperCase(),m=$("#deskErr");
    if(!RASOI_BULK.length)return m.textContent="Add at least one blend first.",null;
    if(!$("#bName").value.trim()||!$("#bPhone").value.trim())return m.textContent="Enter the business name and a phone number.",null;
    if(!/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/.test(g))return m.textContent="Enter a valid 15-character GSTIN.",null;
    m.textContent="";return g};
  function invoice(g){const{L,s,gst,t}={...tot(),gst:tot().g},no="PI-"+Date.now().toString().slice(-8),f=id=>esc($(id).value.trim());
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${no} Proforma Invoice</title><style>
*{box-sizing:border-box}body{font:14px/1.5 Arial,sans-serif;color:#1a1a1a;max-width:820px;margin:0 auto;padding:36px}
.top{display:flex;justify-content:space-between;border-bottom:3px solid #C8261B;padding-bottom:16px}h1{margin:0;font:700 26px Georgia,serif;color:#C8261B}
h2{margin:0;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#8a6a1d}.cols{display:flex;gap:40px;margin:22px 0}.cols>div{flex:1}
table{width:100%;border-collapse:collapse;margin:8px 0}th{background:#1a1a1a;color:#fff;text-align:left;padding:8px;font-size:12px}td{padding:8px;border-bottom:1px solid #ddd}.r{text-align:right}
.tot td{border:0;padding:4px 8px}.gt td{font-weight:700;font-size:16px;border-top:2px solid #1a1a1a}small{color:#666}.btn{background:#C8261B;color:#fff;border:0;padding:10px 22px;border-radius:99px;font-weight:700;cursor:pointer;margin-bottom:20px}@media print{.btn{display:none}body{padding:0}}</style></head><body>
<button class="btn" onclick="print()">Print / Save as PDF</button>
<div class="top"><div><h1>${esc(F.name)}</h1><small>${esc(F.addr)}<br>${esc(F.phone)} · ${esc(F.email)}<br>${esc(F.fssai)} · GSTIN ${esc(F.gstin)}</small></div><div class="r"><h2>Proforma Invoice</h2><b>${no}</b><br>${new Date().toLocaleDateString("en-IN")}</div></div>
<div class="cols"><div><h2>Billed to</h2><b>${f("#bName")}</b><br>${f("#bPerson")}<br>${f("#bPhone")}<br>${f("#bCity")}<br>GSTIN ${esc(g)}</div><div><h2>Terms</h2>Loose bulk spices, ground and packed to order.<br>Slab discount applied per line. GST at 5%.<br>${$("#bSample").checked?"Commercial sample pack requested.<br>":""}Freight extra above 50 kg.</div></div>
<table><tr><th>Item</th><th class="r">Qty (kg)</th><th class="r">Rate/kg</th><th class="r">Slab</th><th class="r">Amount</th></tr>${L.map(l=>`<tr><td>${esc(l.n)}</td><td class="r">${l.kg}</td><td class="r">${inr(l.r)}</td><td class="r">${l.d?l.d*100+"%":"-"}</td><td class="r">${inr(l.a)}</td></tr>`).join("")}</table>
<table class="tot"><tr><td class="r">Subtotal</td><td class="r" style="width:150px">${inr(s)}</td></tr><tr><td class="r">GST 5%</td><td class="r">${inr(gst)}</td></tr><tr class="gt"><td class="r">Total</td><td class="r">${inr(t)}</td></tr></table>
<p><small>This is a proforma invoice, not a tax invoice. Prices are valid for 7 days from the date above. Confirm availability and freight with the commercial desk.</small></p></body></html>`}
  function open_(download){const g=val();if(!g)return;const u=URL.createObjectURL(new Blob([invoice(g)],{type:"text/html"}));
    if(download){const a=document.createElement("a");a.href=u;a.download="Sakshis-Rasoi-Proforma-Invoice.html";a.click()}else window.open(u,"_blank")}
  $("#deskInv").onclick=()=>open_(false);$("#deskDl").onclick=()=>open_(true);
  $("#deskCat").onclick=()=>{const h=`<!DOCTYPE html><meta charset="utf-8"><title>Sakshi's Rasoi Catalog</title><style>body{font:14px Arial;max-width:820px;margin:30px auto}h1{font:26px Georgia;color:#C8261B}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #ddd;padding:7px;text-align:left}th{background:#1a1a1a;color:#fff}@media print{.b{display:none}}</style><button class="b" onclick="print()">Print / Save as PDF</button><h1>${esc(F.name)} Catalog</h1><p>${esc(F.addr)} · ${esc(F.phone)}<br>${esc(F.fssai)}</p><table><tr><th>#</th><th>Product</th><th>Retail packs</th><th>Bulk</th></tr>${P.map(p=>`<tr><td>${p.id+1}</td><td>${esc(p.name)}<br>${esc(p.mr)}</td><td>${p.packs.map(k=>k.l).join(", ")}</td><td>1 kg+</td></tr>`).join("")}</table>`;
    window.open(URL.createObjectURL(new Blob([h],{type:"text/html"})),"_blank")};
  render();
})();
