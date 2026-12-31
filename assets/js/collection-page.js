/*
 * ROMEX collection page: gender and finish filters work together.
 */
RomexStore.ready().then(() => {
  const grid = document.getElementById('collection-page-grid');
  const finishButtons = [...document.querySelectorAll('[data-filter]')];
  const genderButtons = [...document.querySelectorAll('[data-gender]')];
  const heading = document.querySelector('.collection-page-head h1');
  if (!grid) return;
  function collectionOf(p) {
    const value=String(p.collection||'').toLowerCase();
    if (['R-14','R-17','R-18','R-22','R-24'].includes(String(p.code||'').toUpperCase())) return 'green';
    for (const key of ['green','rose','silver','gold']) if(value.includes(key)) return key;
    const text=String(p.name||'').toLowerCase()+' '+String(p.specs?.Dial||'').toLowerCase();
    for (const key of ['green','rose','silver']) if(text.includes(key)) return key;
    return 'gold';
  }
  function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function priceMarkup(p){return Number(p.discount)>0?'<span class="sale">-'+Number(p.discount)+'%</span><span class="now">'+RomexStore.format(p.price)+'</span><span class="mrp">M.R.P.: <s>'+RomexStore.format(p.mrp)+'</s></span>':'<span class="now">'+RomexStore.format(p.price)+'</span>';}
  function cardMarkup(p){return '<article class="card"><a class="card-image" style="'+(p.code==='R-07'?'background:#000':'')+'" href="product.html?id='+encodeURIComponent(p.id)+'"><img src="'+esc(p.images?.[0]||'')+'" alt="'+esc(p.name||'ROMEX Watch')+'" loading="lazy" fetchpriority="low" decoding="async"></a><div class="card-info"><div class="card-code">'+esc(p.code||'')+'</div><div class="card-title">'+esc(p.name||'ROMEX Watch')+'</div><div class="price">'+priceMarkup(p)+'</div><a class="card-link" href="product.html?id='+encodeURIComponent(p.id)+'">Discover watch</a></div></article>';}
  let gender='all', finish='all';
  function render(){
    let products=[...RomexStore.products].filter(p=>p.active!==false);
    if(gender!=='all') products=products.filter(p=>p.gender===gender);
    if(finish!=='all') products=products.filter(p=>collectionOf(p)===finish);
    products.sort((a,b)=>Number(b.featured)-Number(a.featured)||String(a.code||'').localeCompare(String(b.code||'')));
    grid.innerHTML=products.length?products.map(cardMarkup).join(''):'<div class="collection-page-empty">No timepieces in this selection yet.</div>';
    if(heading){const g=gender==='all'?'All':gender==='women'?'Girls':'Men';const f=finish==='all'?'timepieces':({gold:'Royal Gold',rose:'Rose Classic',silver:'Silver Classic',green:'Emerald Green'}[finish]);heading.textContent=finish==='all'?g+' timepieces.':g+' · '+f+'.';}
  }
  function setGender(value){gender=['all','women','men'].includes(value)?value:'all';genderButtons.forEach(b=>b.classList.toggle('active',b.dataset.gender===gender));render();}
  function setFinish(value){finish=['all','gold','rose','silver','green'].includes(value)?value:'all';finishButtons.forEach(b=>b.classList.toggle('active',b.dataset.filter===finish));render();}
  genderButtons.forEach(b=>b.addEventListener('click',()=>setGender(b.dataset.gender)));
  finishButtons.forEach(b=>b.addEventListener('click',()=>setFinish(b.dataset.filter)));
  const params=new URLSearchParams(window.location.search);
  setGender(params.get('gender')||'all');setFinish(params.get('collection')||'all');
  window.addEventListener('romex:catalog-updated',render);
});
