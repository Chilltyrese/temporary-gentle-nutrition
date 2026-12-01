// Gentle Nutrition: site interactions (menu, search, product pages, Constructors page). Payments are handled by Stripe Payment Links.
const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#main-nav');
if(menuToggle&&nav){
 menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
 nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.focus();}});
}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const search=document.querySelector('#product-search');
if(search){const cards=[...document.querySelectorAll('#products-list .product-card')];const count=document.querySelector('#results-count');const empty=document.querySelector('#empty-results');search.addEventListener('input',()=>{const q=search.value.trim().toLowerCase();let visible=0;cards.forEach(card=>{const match=card.textContent.toLowerCase().includes(q);card.hidden=!match;if(match)visible++;});count.textContent=`${visible} result${visible===1?'':'s'} found`;empty.hidden=visible!==0;});}
const products={
 guide:{name:'Gentle Nutrition Guide',price:'£9.99',headline:'Your Personal Guide to a Healthy Lifestyle — Without Guilt or Rules',description:'An introduction to the Gentle Nutrition philosophy and everyday practice.',format:'73-page PDF.',delivery:'After payment you’ll be taken to a page where you can download your file.'},
 challenge:{name:'30-Day Challenge',price:'£29.99',contents:'Welcome word · How This Challenge Works · Your Self-Care Notebook · Week 1 — Come Back to Yourself · Week 2 — Make It Real · Week 3 — Clear the Noise · Week 4 — Return to Trust · Integration & Celebration · Closing Message · Final Journal Prompts · About · What’s Next',headline:'A daily invitation to reconnect with your body… gently',description:'A guided programme with a PDF and 16 cards.',format:'44-page PDF and 16 cards.',delivery:'After payment you’ll be taken to a page where you can download your file.'},
 lunchboxes:{name:'Healthy Packed Lunch',price:'£9.99',contents:'Why Food Matters for Focus & Calm · How to Use This Guide · Omnivore Lunches · Vegetarian Lunches · Vegan Lunches · Gluten-Free Lunches · Allergy-Friendly Lunches · Smart Swaps & Mix-and-Match · Tips for Real Life · About',headline:'A calm, illustrated resource for school lunch-boxes',description:'Practical packed-lunch ideas for parents and carers.',format:'12-page PDF.',delivery:'After payment you’ll be taken to a page where you can download your file.'},
 constructors:{name:'Constructors',price:'Free',headline:'Mix. Match. Make it yours.',description:'Five build-your-own meal guides: bowls, smoothies, soups, chia pudding and pancakes.',format:'Digital guides.',delivery:'Download instantly — no payment needed.'}
};
const extra={
 "lunchboxes": {
  "reviews": [
   {
    "n": "Daniela",
    "t": "Coming up with fresh lunch ideas is hard in a busy routine, especially when the children keep asking for something different. This guide makes it much easier to put together healthy, varied lunchboxes."
   },
   {
    "n": "Lina",
    "t": "My children don’t have any dietary restrictions, but I’ve found the different menu options really practical. We mix in vegan and vegetarian ideas for variety—there are plenty of tasty combinations to try."
   }
  ],
  "rec": "guide",
  "why": "The lunchbox guide solves the packed lunch; the Gentle Nutrition Guide covers the rest of the day — the same gentle approach applied to the whole family’s meals, not just what goes in the box.",
  "faq": [
   {
    "q": "Who is this for?",
    "a": "Parents and carers packing lunches for children — including anyone cooking for a family with mixed diets."
   },
   {
    "q": "My child is vegetarian / vegan / gluten-free — is it covered?",
    "a": "Yes. There are separate sections for omnivore, vegetarian, vegan, gluten-free and allergy-friendly lunches, so you can go straight to the one that fits."
   },
   {
    "q": "Is it a meal plan I have to follow?",
    "a": "No. It’s a set of ideas grouped by diet, with a Smart Swaps section for building a lunch from what you already have. Use it as a source, not a schedule."
   },
   {
    "q": "Do I need special ingredients?",
    "a": "No. The ideas are built around everyday lunches, and the swaps section exists precisely for the days when something is missing from the fridge."
   },
   {
    "q": "Can I print it?",
    "a": "Yes, for your own use — many people print a few pages and keep them in a kitchen drawer. It is licensed for personal use, so please don’t share the file."
   }
  ]
 },
 "guide": {
  "reviews": [
   {
    "n": "Gary",
    "t": "This guide brought together bits of health advice I’d picked up over the years into one clear picture. The 80/20 approach and practical ideas for healthier food swaps were especially useful."
   },
   {
    "n": "Liudmyla",
    "t": "Knowing what’s good for you and putting it into practice are two different things. This guide has become my everyday companion—I can open almost any page and find a helpful reminder to return to healthy habits or try a new one."
   }
  ],
  "rec": "challenge",
  "why": "If the Guide gave you the understanding, the 30-Day Challenge gives you the momentum — one small action a day for four weeks, built on exactly the same principles.",
  "faq": [
   {
    "q": "What do I get?",
    "a": "A single PDF file. It opens on a phone, tablet or computer, and every page is designed to be printed."
   },
   {
    "q": "Can I print it?",
    "a": "Yes — print as much as you like for your own use. It is licensed for personal use only, so please don’t share the file or resell printed copies."
   },
   {
    "q": "Do I have to read it in order?",
    "a": "No. The chapters stand on their own; most people read the first two and then use the rest as a reference."
   },
   {
    "q": "I’m vegetarian / vegan — is it still for me?",
    "a": "Yes. The recipe section covers omnivore, vegetarian, vegan and raw options, and the principles apply however you eat."
   },
   {
    "q": "How long do I have access?",
    "a": "Your copy is yours to keep. Download it after payment and save it somewhere you’ll find it again — a phone, a laptop, or a folder in the cloud."
   }
  ]
 },
 "challenge": {
  "reviews": [
   {
    "n": "Olha",
    "t": "The changes felt gentle and easy, yet meaningful. I became more mindful of my body, what I eat and how I eat. The whole experience felt calm and inspiring."
   },
   {
    "n": "Daria",
    "t": "I kept going even when I didn’t complete every task, and noticed positive changes—including a better bedtime routine. Small steps really do add up. I’d happily join again!"
   }
  ],
  "rec": "guide",
  "why": "The Challenge keeps you moving for a month; the Gentle Nutrition Guide is what you return to afterwards — the full thinking, the habits chapter and the recipes, for the weeks when no card is telling you what to do next.",
  "faq": [
   {
    "q": "Do I need the Guide first?",
    "a": "It works best after the Guide, because the Challenge turns the same ideas into daily practice — but you can start with the Challenge on its own."
   },
   {
    "q": "How much time does it take each day?",
    "a": "Ten to fifteen minutes. One small action a day, plus a short note in the notebook if you want to keep a record."
   },
   {
    "q": "What if I miss a day?",
    "a": "Nothing breaks. Pick up the next day and carry on — there is no catching up and no starting again."
   },
   {
    "q": "Do I need a separate notebook?",
    "a": "The self-care notebook is part of the PDF. Print those pages and keep them together, or copy the prompts into a notebook you already use."
   }
  ]
 }
};
const detailName=document.querySelector('#detail-name');
if(detailName){
 const $=s=>document.querySelector(s);
 const id=new URLSearchParams(location.search).get('id');const item=products[id];
 if(id==='constructors'){location.replace('constructors.html');}
 if(!item){
  detailName.textContent='Product not found';$('#crumb-name').textContent='Not found';
  $('#detail-description').textContent='Please select a product from the catalogue.';
  ['#detail-headline','.rating-row','#detail-price','.pdp-rest','.pdp-extra','#buy-bar'].forEach(s=>{const e=$(s);if(e)e.hidden=true;});
 }else{
  let label='Buy now';
  detailName.textContent=item.name;$('#crumb-name').textContent=item.name;
  $('#detail-headline').textContent=item.headline;$('#detail-price').textContent=item.price;
  $('#detail-description').textContent=item.description;$('#detail-contents').textContent=item.contents||item.format;
  $('#detail-format').textContent=item.format;
  $('#detail-delivery').textContent=item.delivery;
  $('#detail-cover').innerHTML='<div class="cover cover-large"><img class="product-cover-image" src="assets/'+id+'.webp" alt="'+item.name+' cover"></div>';
  document.title=item.name+' | Gentle Nutrition';
  $('.wide-btn').textContent=label;$('#buy-bar-btn').textContent=label;$('#buy-bar-name').textContent=item.name;$('#buy-bar-price').textContent=item.price;
  // preview carousel: real sample pages from assets/previews/<id>-1.webp ... -4.webp when they exist, otherwise cover plus labelled placeholders
  const previewAlts={lunchboxes:['Healthy Packed Lunch sample page: table of contents','Healthy Packed Lunch sample page: why food matters for focus and calm','Healthy Packed Lunch sample page: how to use this guide'],challenge:['30-Day Challenge sample page: table of contents','30-Day Challenge sample page: welcome word and a note from Lea','30-Day Challenge sample page: how this challenge works','30-Day Challenge sample page: your self-care notebook']};// optional descriptive alt text per product, e.g. guide:['Gentle Nutrition Guide, cover','Gentle Nutrition Guide, page 12']
  let slides=[{src:'assets/'+id+'.webp',alt:item.name+' cover'},{ph:1},{ph:1}];let cur=0;
  const html=(i,full)=>{const s=slides[i];return s.ph?'<div class="slide-ph"><strong>Preview '+(i+1)+'</strong><span>Approved preview images pending</span></div>':(full&&s.src.indexOf('assets/previews/')===0?'<a class="slide-zoom" href="'+s.src+'" target="_blank" rel="noopener" aria-label="Open '+s.alt+' larger (opens in a new tab)"><img class="product-cover-image" src="'+s.src+'" alt="'+s.alt+'"></a>':'<img class="product-cover-image" src="'+s.src+'" alt="'+(full?s.alt:'')+'">');};
  const draw=()=>{const n=slides.length;const many=n>1;
   ['#car-prev','#car-next','#slide-prev','#slide-next'].forEach(s=>{$(s).hidden=!many;});
   $('#slide-prev').innerHTML=many?html((cur+n-1)%n,false):'';$('#slide-next').innerHTML=many?html((cur+1)%n,false):'';
   $('#slide-cur').innerHTML=html(cur,true);$('#car-status').textContent='Preview '+(cur+1)+' of '+n;};
  $('#car-prev').addEventListener('click',()=>{cur=(cur+slides.length-1)%slides.length;draw();});
  $('#car-next').addEventListener('click',()=>{cur=(cur+1)%slides.length;draw();});
  draw();
  Promise.all([1,2,3,4].map(n=>new Promise(res=>{const src='assets/previews/'+id+'-'+n+'.webp';const im=new Image();im.onload=()=>res({src:src,alt:(previewAlts[id]&&previewAlts[id][n-1])||item.name+', sample page '+n});im.onerror=()=>res(null);im.src=src;}))).then(r=>{const found=r.filter(Boolean);if(found.length){slides=found;cur=0;draw();}});
  // reviews: desktop shows them always; "View more" toggles extra placeholders
  const reviews=$('#reviews');const mq=window.matchMedia('(min-width:701px)');
  const sync=()=>{if(mq.matches)reviews.open=true;};
  if(mq.addEventListener)mq.addEventListener('change',sync);sync();
  $('#view-reviews').addEventListener('click',()=>{reviews.open=true;});
  // reviews, product FAQ and recommendation reason come from the `extra` data above
  const ex=extra[id]||{reviews:[],faq:[]};
  const grid=$('#reviews-grid');
  ex.reviews.forEach(r=>{const a=document.createElement('article');a.className='review-card pdp-review';const q=document.createElement('p');q.className='review-quote';q.textContent='“'+r.t+'”';const n=document.createElement('p');n.className='muted';const b=document.createElement('strong');b.textContent=r.n;n.appendChild(b);a.appendChild(q);a.appendChild(n);grid.appendChild(a);});
  $('#review-count').textContent=ex.reviews.length+' customer review'+(ex.reviews.length===1?'':'s');
  if(!ex.reviews.length){$('#reviews').hidden=true;$('.rating-row').hidden=true;}
  const faqBody=$('#product-faq-body');
  ex.faq.forEach(f=>{const d=document.createElement('details');d.className='faq-item';const s=document.createElement('summary');s.textContent=f.q;const c=document.createElement('span');c.className='faq-chevron';c.setAttribute('aria-hidden','true');c.textContent='⌄';s.appendChild(c);const w=document.createElement('div');w.className='faq-answer';const p=document.createElement('p');p.textContent=f.a;w.appendChild(p);d.appendChild(s);d.appendChild(w);faqBody.appendChild(d);});
  if(!ex.faq.length)$('#product-faq').hidden=true;
  $('#recs-reason').textContent=ex.why||'';
  // recommendations: the other products
  $('#recs-grid').innerHTML=Object.keys(products).filter(k=>k!==id).sort((a,b)=>(b===(extra[id]||{}).rec)-(a===(extra[id]||{}).rec)).map(k=>'<a class="product-card rec-card'+(k===(extra[id]||{}).rec?' rec-featured':'')+'" href="'+(k==='constructors'?'constructors.html':'product.html?id='+k)+'"><div class="cover"><img class="product-cover-image" loading="lazy" src="assets/'+k+'.webp" alt="'+products[k].name+' cover"></div><div class="product-card-content"><h3>'+products[k].name+'</h3><p class="price-small">'+products[k].price+'</p></div></a>').join('');
 }
}

// Constructors page (free product): builders carousel, random Breakfast/Lunch/Dinner combination, paid recommendations.
if(document.querySelector('#trio')){
 const $=s=>document.querySelector(s);const IMG='assets/constructors.webp',S=1254;
 // regions of the approved cover image (no new image files): card crop 370x500, circle crop 300px
 const builders=[
  {n:'Bowl Builder',d:'Build a balanced bowl from base, protein, veg, toppings and dressing.',x:55,y:110,cx:265,cy:430},{n:'Smoothie Builder',d:'Mix liquid, base, fruit and boosts into a smoothie that suits you.',x:458,y:95,cx:672,cy:420},
  {n:'Creamy Soup Builder',d:'Combine base, veg, protein and a creamy element for comforting soups.',x:840,y:100,cx:1040,cy:425},{n:'Chia Pudding Builder',d:'Pair chia with your favourite liquid, flavour and toppings.',x:232,y:650,cx:420,cy:985},
  {n:'Pancake Builder',d:'Choose flour, boost mix, binder and add-ins for flexible pancakes.',x:640,y:640,cx:835,cy:975}];
 const card=b=>'background-image:url('+IMG+');background-size:'+(S/370*100)+'%;background-position:'+(b.x/(S-370)*100)+'% '+(b.y/(S-500)*100)+'%';
 const circ=b=>'background-image:url('+IMG+');background-size:'+(S/300*100)+'%;background-position:'+((b.cx-150)/(S-300)*100)+'% '+((b.cy-150)/(S-300)*100)+'%';
 const total=builders.length;let cur=0;
 const slide=(b,full)=>'<div class="builder-crop" style="'+card(b)+'"'+(full?' role="img" aria-label="'+b.n+' guide"':'')+'></div>'+(full?'<div class="slide-cap"><strong>'+b.n+'</strong>'+b.d+'</div>':'');
 const draw=()=>{$('#slide-prev').innerHTML=slide(builders[(cur+total-1)%total],false);$('#slide-next').innerHTML=slide(builders[(cur+1)%total],false);$('#slide-cur').innerHTML=slide(builders[cur],true);$('#car-status').textContent=builders[cur].n+' ('+(cur+1)+' of '+total+')';};
 $('#car-prev').addEventListener('click',()=>{cur=(cur+total-1)%total;draw();});
 $('#car-next').addEventListener('click',()=>{cur=(cur+1)%total;draw();});draw();
 const meals=['Breakfast','Lunch','Dinner'];
 const shuffle=()=>{const pool=builders.slice();for(let i=pool.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[pool[i],pool[r]]=[pool[r],pool[i]];}
  const pick=pool.slice(0,3);
  $('#trio').innerHTML=pick.map((b,i)=>'<div class="trio-item"><div class="trio-meal">'+meals[i]+'</div><div class="trio-circle" role="img" aria-label="'+b.n+'" style="'+circ(b)+'"></div><div class="trio-name">'+b.n+'</div></div>').join('');
  $('#trio-status').textContent='New combination: '+pick.map((b,i)=>meals[i]+' '+b.n).join(', ');};
 $('#shuffle').addEventListener('click',shuffle);shuffle();
 $('#recs-grid').innerHTML=['guide','challenge','lunchboxes'].map(k=>'<a class="product-card rec-card" href="product.html?id='+k+'"><div class="cover"><img class="product-cover-image" loading="lazy" src="assets/'+k+'.webp" alt="'+products[k].name+' cover"></div><div class="product-card-content"><h3>'+products[k].name+'</h3><p class="price-small">'+products[k].price+'</p></div></a>').join('');
}
