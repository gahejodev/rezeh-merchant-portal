(() => {
  const KEY='rezehMerchantPortalDemoV1';
  const seed=()=>({products:[
    {id:'P-101',name:'Zinger Burger',category:'Fast Food',price:450,stock:24,active:true},
    {id:'P-102',name:'Chicken Biryani',category:'Meals',price:380,stock:18,active:true},
    {id:'P-103',name:'Fresh Lime',category:'Drinks',price:180,stock:0,active:false}
  ],orders:[
    {id:'RZ-45234',customer:'Ayesha K.',items:'Zinger Burger × 2, Fresh Lime × 1',total:1080,status:'Needs review',date:'2026-12-10',changeRequest:''},
    {id:'RZ-45233',customer:'Ali R.',items:'Chicken Biryani × 2',total:760,status:'Preparing',date:'2026-12-10',changeRequest:''},
    {id:'RZ-45230',customer:'Sara M.',items:'Zinger Burger × 1',total:450,status:'Delivered',date:'2026-12-09',changeRequest:''}
  ]});
  let db;try{db=JSON.parse(localStorage.getItem(KEY)||'null');}catch(_){}
  if(!db||!Array.isArray(db.products)||!Array.isArray(db.orders))db=seed();
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db));}catch(_){alert('This browser could not save the preview data.');}};
  const money=n=>'Rs. '+Number(n||0).toLocaleString('en-PK',{maximumFractionDigits:0});
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const statusClass=s=>s==='Delivered'?'delivered':s==='Rejected'?'rejected':s==='Needs review'?'needs-review':'';
  const badge=s=>'<span class="status '+statusClass(s)+'">'+esc(s)+'</span>';
  const commission=o=>Math.round(o.total*.08);
  const delivered=db.orders.filter(o=>o.status==='Delivered');
  const sales=delivered.reduce((n,o)=>n+o.total,0);
  const net=sales-delivered.reduce((n,o)=>n+commission(o),0);
  function renderDashboard(){
    const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
    set('salesValue',money(sales));set('pendingCount',db.orders.filter(o=>o.status==='Needs review').length);set('productCount',db.products.length);set('earningsValue',money(net));
    const el=document.getElementById('dashboardOrders');if(!el)return;
    const rows=db.orders.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4);
    el.innerHTML=rows.length?rows.map(o=>'<article class="order-card"><div class="order-main"><strong>'+esc(o.id)+' · '+esc(o.customer)+'</strong><p>'+esc(o.items)+'</p>'+badge(o.status)+'</div><div class="order-meta"><strong>'+money(o.total)+'</strong><small class="muted">'+esc(o.date)+'</small></div></article>').join(''):'<div class="empty">No demo orders yet.</div>';
  }
  function renderOrders(filter='all'){
    const el=document.getElementById('ordersList');if(!el)return;
    const rows=db.orders.filter(o=>filter==='all'||(filter==='Needs review'?o.status==='Needs review':o.status===filter));
    el.innerHTML=rows.length?rows.map(o=>'<article class="order-card"><div class="order-main"><strong>'+esc(o.id)+' · '+esc(o.customer)+'</strong><p>'+esc(o.items)+'</p>'+badge(o.status)+(o.changeRequest?'<p><b>Proposed changes:</b> '+esc(o.changeRequest)+'</p>':'')+'<div class="order-actions">'+(o.status==='Needs review'?'<button class="primary" data-action="accept" data-id="'+esc(o.id)+'">Accept all</button><button data-action="change" data-id="'+esc(o.id)+'">Accept with changes</button><button data-action="reject" data-id="'+esc(o.id)+'">Reject</button>':'')+(o.status==='Confirmed'?'<button class="primary" data-action="prepare" data-id="'+esc(o.id)+'">Start preparing</button>':'')+(o.status==='Preparing'?'<button class="primary" data-action="dispatch" data-id="'+esc(o.id)+'">Mark out for delivery</button>':'')+(o.status==='Out for delivery'?'<button class="primary" data-action="deliver" data-id="'+esc(o.id)+'">Mark delivered</button>':'')+'</div></div><div class="order-meta"><strong>'+money(o.total)+'</strong><small class="muted">'+esc(o.date)+'</small></div></article>').join(''):'<div class="empty">No orders in this filter.</div>';
  }
  function renderProducts(){
    const el=document.getElementById('productsRows');if(!el)return;
    el.innerHTML=db.products.length?db.products.map(p=>'<tr><td><strong>'+esc(p.name)+'</strong><br><small>'+esc(p.id)+'</small></td><td>'+esc(p.category)+'</td><td>'+money(p.price)+'</td><td>'+p.stock+'</td><td>'+badge(p.active&&p.stock>0?'Available':'Unavailable')+'</td><td><div class="table-actions"><button data-product="edit" data-id="'+esc(p.id)+'">Edit</button><button data-product="toggle" data-id="'+esc(p.id)+'">'+(p.active?'Pause':'Activate')+'</button><button data-product="delete" data-id="'+esc(p.id)+'">Delete</button></div></td></tr>').join(''):'<tr><td colspan="6" class="empty">No products. Add your first product.</td></tr>';
  }
  function renderStatement(){
    const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
    const comm=delivered.reduce((n,o)=>n+commission(o),0);
    set('statementSales',money(sales));set('statementCommission',money(comm));set('statementBalance',money(sales-comm));
    const el=document.getElementById('statementRows');if(!el)return;
    el.innerHTML=delivered.length?delivered.map(o=>'<tr><td>'+esc(o.date)+'</td><td><strong>'+esc(o.id)+'</strong></td><td>'+money(o.total)+'</td><td>'+money(commission(o))+'</td><td><strong>'+money(o.total-commission(o))+'</strong></td><td>'+badge(o.status)+'</td></tr>').join(''):'<tr><td colspan="6" class="empty">Delivered demo orders will appear here.</td></tr>';
  }
  document.addEventListener('click',e=>{
    const action=e.target.closest('[data-action]');
    if(action){const o=db.orders.find(x=>x.id===action.dataset.id);if(!o)return;const a=action.dataset.action;
      if(a==='accept')o.status='Confirmed';
      if(a==='change'){const note=prompt('Describe the proposed substitution or removal. The customer must approve it before fulfilment.');if(!note||!note.trim())return;o.changeRequest=note.trim();o.status='Awaiting customer approval';}
      if(a==='reject'){if(!confirm('Reject this order?'))return;o.status='Rejected';}
      if(a==='prepare')o.status='Preparing';
      if(a==='dispatch')o.status='Out for delivery';
      if(a==='deliver')o.status='Delivered';
      save();renderAll();return;
    }
    const product=e.target.closest('[data-product]');
    if(product){const p=db.products.find(x=>x.id===product.dataset.id);if(!p)return;
      if(product.dataset.product==='toggle')p.active=!p.active;
      if(product.dataset.product==='delete'){if(!confirm('Delete '+p.name+' from this demo catalogue?'))return;db.products=db.products.filter(x=>x.id!==p.id);}
      if(product.dataset.product==='edit'){const name=prompt('Product name',p.name);if(name===null)return;const price=Number(prompt('Price in PKR',p.price));const stock=Number(prompt('Stock quantity',p.stock));if(!name.trim()||!Number.isFinite(price)||price<0||!Number.isInteger(stock)||stock<0){alert('Enter a name, a valid non-negative price and a whole-number stock quantity.');return;}p.name=name.trim();p.price=price;p.stock=stock;p.active=stock>0;}
      save();renderAll();return;
    }
    const filter=e.target.closest('[data-filter]');if(filter){document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b===filter));renderOrders(filter.dataset.filter);}
  });
  const add=document.getElementById('addProduct');if(add)add.addEventListener('click',()=>{const name=prompt('Product name');if(!name||!name.trim())return;const category=prompt('Category','General')||'General';const price=Number(prompt('Price in PKR','0'));const stock=Number(prompt('Stock quantity','0'));if(!Number.isFinite(price)||price<0||!Number.isInteger(stock)||stock<0){alert('Enter a valid price and whole-number stock quantity.');return;}db.products.push({id:'P-'+Date.now(),name:name.trim(),category:category.trim(),price,stock,active:stock>0});save();renderAll();});
  const reset=document.getElementById('resetDemo');if(reset)reset.addEventListener('click',()=>{if(confirm('Reset all local demo products and orders?')){db=seed();save();renderAll();}});
  const exp=document.getElementById('exportStatement');if(exp)exp.addEventListener('click',()=>{const rows=[['Date','Order','Gross sales','Commission','Merchant net','Status'],...delivered.map(o=>[o.date,o.id,o.total,commission(o),o.total-commission(o),o.status])];const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='rezeh-demo-account-statement.csv';a.click();URL.revokeObjectURL(url);});
  const menu=document.getElementById('menuToggle');if(menu)menu.addEventListener('click',()=>document.querySelector('.sidebar').classList.toggle('open'));
  function renderAll(){renderDashboard();renderOrders(document.querySelector('[data-filter].active')?.dataset.filter||'all');renderProducts();renderStatement();}
  renderAll();
})();