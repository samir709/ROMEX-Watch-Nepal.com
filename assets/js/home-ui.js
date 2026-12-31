/*
 * ROMEX homepage interactions for women's and men's collections.
 */
RomexStore.ready().then(() => {
  const grid=document.getElementById('product-grid'), prev=document.getElementById('product-prev'), next=document.getElementById('product-next');
  const menGrid=document.getElementById('men-product-grid'), menPrev=document.getElementById('men-prev'), menNext=document.getElementById('men-next');
  const greenGrid=document.getElementById('green-product-grid'), greenPrev=document.getElementById('green-prev'), greenNext=document.getElementById('green-next');
  if(!grid)return;
  let gender='women';
  function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function card(p){return '<article class="card product-rail-card"><a class="card-image" style="'+(p.code==='R-07'?'background:#000':'')+'" href="product.html?id='+encodeURIComponent(p.id)+'"><img src="'+esc(p.images?.[0]||'')+'" alt="'+esc(p.name||'ROMEX Watch')+'" loading="lazy" decoding="async"></a><div class="card-info"><div class="card-code">'+esc(p.code||'')+'</div><div class="card-title">'+esc(p.name||'ROMEX Watch')+'</div><div class="price">'+(Number(p.discount)>0?'<span class="sale">-'+Number(p.discount)+'%</span><span class="now">'+RomexStore.format(p.price)+'</span><span class="mrp">M.R.P.: <s>'+RomexStore.format(p.mrp)+'</s></span>':'<span class="now">'+RomexStore.format(p.price)+'</span>')+'</div><a class="card-link" href="product.html?id='+encodeURIComponent(p.id)+'">Discover watch</a></div></article>';}
  function renderRail(el,items){if(el)el.innerHTML=items.length?items.map(card).join(''):'<div class="collection-empty">Watches will appear here soon.</div>';}
  function update(el,a,b){if(!el)return;const max=el.scrollWidth-el.clientWidth;if(a)a.disabled=el.scrollLeft<=4;if(b)b.disabled=max<=4||el.scrollLeft>=max-4;}
  function scroll(el,d){el?.scrollBy({left:d*el.clientWidth,behavior:'smooth'});}
  function render(){
    const all=RomexStore.products.filter(p=>p.active!==false);
    renderRail(grid,all.filter(p=>p.gender===gender).sort((a,b)=>String(a.code).localeCompare(String(b.code))));
    renderRail(menGrid,all.filter(p=>p.gender==='men').sort((a,b)=>String(a.code).localeCompare(String(b.code))));
    renderRail(greenGrid,all.filter(p=>p.gender==='women'&&String(p.collection)==='green'));
    [grid,menGrid,greenGrid].forEach((el)=>{if(el)el.scrollLeft=0;});
    update(grid,prev,next);update(menGrid,menPrev,menNext);update(greenGrid,greenPrev,greenNext);
  }
  document.querySelectorAll('[data-home-gender]').forEach(btn=>btn.addEventListener('click',()=>{
    gender=btn.dataset.homeGender;
    document.querySelectorAll('[data-home-gender]').forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
    render();
  }));
  document.querySelectorAll('[data-collection]').forEach(btn=>btn.addEventListener('click',()=>{
    const c=btn.dataset.collection;
    if(c==='green')document.getElementById('green-dial-products')?.scrollIntoView({behavior:'smooth'});
    else window.location.href='collection.html?collection='+encodeURIComponent(c)+'&gender=women';
  }));
  [[prev,grid,-1],[next,grid,1],[menPrev,menGrid,-1],[menNext,menGrid,1],[greenPrev,greenGrid,-1],[greenNext,greenGrid,1]].forEach(([btn,el,d])=>btn?.addEventListener('click',()=>scroll(el,d)));
  [grid,menGrid,greenGrid].forEach(el=>el?.addEventListener('scroll',()=>{if(el===grid)update(grid,prev,next);if(el===menGrid)update(menGrid,menPrev,menNext);if(el===greenGrid)update(greenGrid,greenPrev,greenNext);},{passive:true}));
  window.addEventListener('resize',()=>{update(grid,prev,next);update(menGrid,menPrev,menNext);update(greenGrid,greenPrev,greenNext);});
  render();
  window.addEventListener('romex:catalog-updated',render);
});
