/* SHARED DATA: all 26 products. rate = base factory rate in Rs per kg (PLACEHOLDER, replace with real rates).
   Pack prices: 7g or less = Rs 5 pouch, up to 25g = Rs 10 box (as on the leaflet), 100g and above = rate-based. */
(function(){
  const raw=[
  ["Special Kolhapuri Mutton Masala","मटण मसाला","7g,15g,100g Box","nv",620,"assets/mutton.png"],["Special Kolhapuri Chicken Masala","चिकन मसाला","7g,15g,100g Box","nv",600,"assets/chicken.png"],
  ["Special Kolhapuri Biryani Masala","बिर्याणी मसाला","7g,10g,100g Box","nv",640,"assets/biryani.png"],["Special Kolhapuri Garam Masala","गरम मसाला","7g,15g,100g Box","st",680],
  ["Special Kolhapuri Kitchen King Masala","किचन किंग मसाला","7g,15g,100g Box","st",560],["Kolhapuri Kanda Lasun Chatni","कांदा-लसूण चटणी","100g,250g,500g,1kg Pouch","mh",480,"assets/chutney.png"],
  ["Special Kolhapuri Anda Curry Masala","अंडा करी मसाला","7g,15g,100g,500g","nv",580],["Special Kolhapuri Chicken 65 Masala","चिकन ६५ मसाला","7g,20g,100g,500g","nv",600],
  ["Special Kolhapuri Fish Fry Masala (Instant)","फिश फ्राय मसाला","7g,15g,100g,500g","nv",620],["Special Kolhapuri Fish Curry Masala","फिश करी मसाला","7g,15g,100g,500g","nv",620],
  ["Special Kolhapuri Akkha Masoor Masala","अख्खा मसूर मसाला","7g,15g,100g,500g","mh",540],["Special Kolhapuri Pav Bhaji Masala","पाव भाजी मसाला","7g,15g,100g,500g","mh",540],
  ["Special Kolhapuri Paneer Tikka Masala","पनीर टिक्का मसाला","7g,10g,100g,500g","mh",580],["Special Kolhapuri Misal Masala","मिसळ मसाला","7g,15g,100g,500g","mh",560],
  ["Veg. Kurma Masala","व्हेज कुर्मा मसाला","7g,15g,100g,500g","mh",540],["Veg. Pulav Masala","व्हेज पुलाव मसाला","7g,15g,100g,500g","mh",540],
  ["Special Kolhapuri Chhole Masala","छोले मसाला","7g,15g,100g,500g","mh",540],["Special Kolhapuri Sambar Masala","सांबर मसाला","7g,15g,100g,500g","mh",520],
  ["Special Kolhapuri Jeera Powder","जिरा पावडर","15g,100g,500g","st",480],["Special Kolhapuri Dhana Powder","धना पावडर","25g,100g,500g","st",260],
  ["Veg. Chaat Masala","चाट मसाला","15g,100g,500g","st",520],["Organic Turmeric Powder","हळद पावडर · 100% Natural","₹5 Pouch=12,100g,500g","st",220],
  ["Special Kolhapuri Chilli Powder","मिरची पावडर · 100% Natural","₹5 Pouch=12,20g,100g,500g","st",380],["Pandhara Rassa Masala","पांढरा रस्सा मसाला","7g,15g,100g,500g","nv",600],
  ["Chicken Gravy Masala","चिकन ग्रेव्ही मसाला","7g,15g,100g,500g","nv",600],["Gulab Jamun Mix","गुलाब जामुन · पारंपारिक मिठाई","160g Pack=160","sw",320]];
  window.RASOI_CATS={all:"All",nv:"Signature Non-Veg",mh:"Maharashtrian Heritage",st:"Pure Staples",sw:"Traditional Sweets"};
  window.RASOI_PRODUCTS=raw.map((d,i)=>{
    const packs=d[2].split(",").map(s=>{let[l,g]=s.split("=");g=g||s;let n=parseFloat(g.replace(/[^\d.]/g,""));if(/kg/i.test(g))n*=1000;
      const price=/₹5/.test(l)?5:n<=7?5:n<=25?10:Math.round(d[4]*n/1000*1.3/5)*5;return{l:l.replace(/ (Box|Pouch|Pack)$/,""),g:n,price}});
    return{id:i,name:d[0],mr:d[1],cat:d[3],rate:d[4],packs,img:d[5]||null};
  });
  window.RASOI_SLAB=kg=>kg>50?.12:kg>10?.05:0;
  window.RASOI_BULK=[];
  /* Business details used on invoices. Add the real FSSAI licence number before going live. */
  window.RASOI_FIRM={name:"Sakshi's Rasoi",addr:"Bahirewadi, Tal. Panhala, Dist. Kolhapur, Maharashtra, India",phone:"+91 9673875614 / +91 9960903404",email:"saritakarmbalkar576@gmail.com",fssai:"FSSAI Lic. No.: [add licence number]",gstin:"[add GSTIN]"};
})();
