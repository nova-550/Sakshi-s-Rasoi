/* PART 5: FLAVOR FINDER. Two questions, one recommendation. Product numbers below are 1-based positions in js/data.js. */
(function(){
  const P=RASOI_PRODUCTS,panel=document.getElementById("finderPanel");
  const dishes={"Mutton / Chicken":{mr:"मटण · चिकन",pick:[1,4,24],tip:"Bloom the masala in hot oil for 20 seconds before the onions go in."},
    "Seafood":{mr:"मासे",pick:[10,9,10],tip:"Rub into the fish and rest it 15 minutes before it meets the pan."},
    "Rice & Biryani":{mr:"भात · बिर्याणी",pick:[3,16,16],tip:"Layer it between the rice and the meat, then seal the pot and cook slow."},
    "Traditional Veg":{mr:"भाजी",pick:[17,15,18],tip:"Add it with the tomatoes so the spices cook through, then finish with fresh coriander."},
    "Maharashtrian Street Food":{mr:"मिसळ · पाव भाजी",pick:[14,12,21],tip:"Cook it in butter or oil until it darkens slightly. That is where the flavor comes from."}};
  const levels=[["Fiery Kolhapuri","झणझणीत","Expect proper heat. Use less if guests are unsure."],["Deeply Aromatic","सुगंधी","Warm, layered spice with a rounded finish."],["Mild & Tangy","सौम्य व आंबट","Gentle heat with a bright finish. Good for families."]];
  let dish=null;
  const bar=n=>`<div class="fbar"><i class="${n>=1?"on":""}"></i><i class="${n>=2?"on":""}"></i></div>`;
  function step1(){dish=null;panel.innerHTML=`${bar(1)}<p class="fstep">Step 1 of 2</p><h3>What are you cooking today?</h3><div class="ftiles">${Object.entries(dishes).map(([k,d])=>`<button data-dish="${k}"><b>${k}</b><span>${d.mr}</span></button>`).join("")}</div>`}
  function step2(){panel.innerHTML=`${bar(2)}<p class="fstep">Step 2 of 2 · <a href="#" id="fback">Back</a></p><h3>Preferred spice intensity?</h3><div class="ftiles three">${levels.map((l,i)=>`<button data-lvl="${i}"><b>${l[0]}</b><span>${l[1]}</span></button>`).join("")}</div>`}
  function result(i){const p=P[dishes[dish].pick[i]-1],w=document.body.dataset.mode=="wholesale",j=Math.max(0,p.packs.findIndex(k=>k.g>=100)),k=p.packs[j];
    const media=p.img?`<img src="${p.img}" alt="${p.name}">`:`<div class="product-media-slot" data-label="Insert Original Image Here: ${p.name}">Insert Original Image Here:<br>${p.name}</div>`;
    panel.innerHTML=`${bar(2)}<div class="fres"><div class="fmedia">${media}</div><div><p class="fstep">Your match</p><h3>${p.name}</h3><p class="fmr">${p.mr}</p>
      <p class="ftip"><b>How to use it.</b> ${dishes[dish].tip}</p><p class="ftip"><b>${levels[i][0]}.</b> ${levels[i][2]}</p>
      <div class="fact"><button class="btn red" id="fadd">${w?"Add 1 kg to invoice":`Add ${k.l} to cart · ₹${k.price}`}</button><button class="btn ghost" id="fagain">Start over</button></div></div></div>`;
    document.getElementById("fadd").onclick=()=>w?RasoiVault.addBulk(p.id,1):RasoiVault.addPack(p.id,j);
    document.getElementById("fagain").onclick=step1}
  panel.onclick=e=>{const t=e.target.closest("button,a");if(!t)return;
    if(t.dataset.dish){dish=t.dataset.dish;step2()}if(t.dataset.lvl)result(+t.dataset.lvl);
    if(t.id=="fback"){e.preventDefault();step1()}};
  step1();
})();
