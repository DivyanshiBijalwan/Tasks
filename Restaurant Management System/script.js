const KEY='rms-v1';
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
let db={
 restaurants:[{id:'r1',name:'Green Leaf Kitchen',cuisine:'North Indian',address:'12 Main Road',phone:'9800000000',tax:5}],
 menu:[['m1','Paneer Tikka','Starter',220],['m2','Dal Makhani','Main course',240],['m3','Butter Naan','Bread',50],['m4','Masala Chai','Drink',30]].map(([id,name,category,price])=>({id,rid:'r1',name,category,price,status:'Available'})),
 orders:[]
};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.restaurants)db=s}catch(e){}
// Sample data: added once, without overwriting your own entries
if(!db.seeded){
 const C={S:'Starter',M:'Main course',B:'Bread',D:'Dessert',K:'Drink'};
 [
 ['Green Leaf Kitchen','North Indian','12 Main Road','9800000000','Paneer Tikka S220,Hara Bhara Kebab S180,Veg Seekh Kebab S200,Dal Makhani M240,Shahi Paneer M260,Chole Masala M190,Mix Veg M200,Butter Naan B50,Tandoori Roti B25,Gulab Jamun D70,Masala Chai K30,Sweet Lassi K80'],
 ['Sky High','North Indian, Chinese','Rajpur Road, Dehradun','9846635174','Paneer Butter Masala M220,Veg Biryani M180,Chocolate Ice Cream D80,Spring Roll S120,Chilli Paneer S210,Veg Manchurian S170,Hakka Noodles M160,Fried Rice M150,Garlic Naan B60,Brownie D130,Cold Coffee K110,Lemon Iced Tea K90'],
 ['Spice Route','South Indian','Clement Town, Dehradun','9800000001','Medu Vada S80,Idli Sambar S70,Paneer 65 S180,Masala Dosa M120,Rava Dosa M130,Onion Uttapam M110,Curd Rice M100,Lemon Rice M110,Malabar Parotta B45,Rava Kesari D70,Filter Coffee K50,Buttermilk K40'],
 ['Dragon Bowl','Chinese','Ballupur Chowk, Dehradun','9800000002','Veg Momos S90,Chicken Momos S130,Honey Chilli Potato S150,Crispy Corn S160,Schezwan Noodles M180,Chicken Fried Rice M210,Chilli Chicken M260,Sweet and Sour Veg M190,Steamed Bao B90,Date Pancake D140,Green Tea K60,Fresh Lime Soda K70'],
 ['Pizza Piazza','Italian','Jakhan, Dehradun','9800000003','Garlic Bread S120,Bruschetta S140,Cheese Balls S160,Margherita Pizza M250,Farmhouse Pizza M340,Pepperoni Pizza M390,White Sauce Pasta M220,Arrabbiata Pasta M210,Focaccia B130,Tiramisu D190,Virgin Mojito K120,Espresso K90'],
 ['Tandoor Junction','Mughlai','Paltan Bazaar, Dehradun','9800000004','Chicken Tikka S280,Mutton Seekh Kebab S320,Tandoori Mushroom S210,Butter Chicken M340,Mutton Rogan Josh M420,Chicken Biryani M290,Kadhai Paneer M250,Rumali Roti B30,Laccha Paratha B55,Phirni D90,Shahi Tukda D120,Rose Sharbat K60'],
 ['Cafe Meadows','Cafe','Sahastradhara Road, Dehradun','9800000005','French Fries S100,Nachos S170,Peri Peri Wings S240,Veg Burger M130,Chicken Burger M170,Club Sandwich M160,Pancake Stack M180,Waffle D160,Blueberry Cheesecake D210,Cappuccino K120,Hot Chocolate K140,Mango Shake K130']
 ].forEach(([name,cuisine,address,phone,items])=>{
  let r=db.restaurants.find(x=>x.name.trim().toLowerCase()===name.toLowerCase());
  if(!r)db.restaurants.push(r={id:uid(),name,cuisine,address,phone,tax:5});
  items.split(',').forEach(t=>{
   const [,n,c,price]=t.match(/^(.*) ([SMBDK])(\d+)$/);
   if(!db.menu.some(m=>m.rid===r.id&&m.name.toLowerCase()===n.toLowerCase()))db.menu.push({id:uid(),rid:r.id,name:n,category:C[c],price:+price,status:'Available'});
  });
 });
 db.seeded=true;
 try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}
}
let drawer=false,filter='All',timer,tab='Dashboard',edit=null,bill=null,armed=null,query='',active=db.restaurants[0]?.id;
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const money=n=>'₹'+n.toFixed(2);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){say('Changes could not be saved in this browser.')}};
const say=t=>{$('#msg').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#msg').textContent='',2800)};
const state=o=>o.paid?'Paid':o.status;
const find=(k,id)=>db[k].find(x=>x.id===id);
const subtotal=o=>o.items.reduce((s,i)=>s+i.price*i.qty,0);
function totals(o){
 const sub=subtotal(o),disc=sub*(o.discount||0)/100;
 const rate=o.paid?o.taxRate:+find('restaurants',o.rid).tax;
 const tax=(sub-disc)*rate/100;
 return{sub,disc,rate,tax,total:sub-disc+tax};
}
const field=(n,l,v='',extra='')=>`<label>${l}<input name="${n}" value="${esc(v)}" required ${extra}></label>`;
const choose=(n,l,opts,v)=>`<label>${l}<select name="${n}">${opts.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select></label>`;
const btn=(act,id,text,cls='')=>`<button type="button" class="${cls}" data-act="${act}" data-id="${id}">${text}</button>`;
const actions=(k,id,more='')=>more+btn('edit',id,'Edit')+btn('del',k+':'+id,armed===k+':'+id?'Confirm delete':'Delete','del');
const table=(heads,rows)=>rows.length?`<div class="scroll"><table><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>`<td data-label="${heads[i]}"><span>${c}</span></td>`).join('')}</tr>`).join('')}</table></div>`:'<p class="empty">Nothing here yet. Add an entry using the form, or clear your search.</p>';
const form=(title,body)=>edit||drawer?`<div class="shade"><div class="drawer" role="dialog" aria-modal="true" aria-label="${title}"><h2>${edit?'Edit':'Add'} ${title}</h2><form id="form">${body}<output id="live"></output><button class="main">${edit?'Save changes':'Add '+title}</button>${btn('cancel','','Cancel')}</form></div></div>`:btn('new','','+ Add '+title,'main');
const match=x=>JSON.stringify(x).toLowerCase().includes(query.toLowerCase());
const search=()=>`<p class="tools"><input id="search" type="search" placeholder="Search ${tab.toLowerCase()}" aria-label="Search" value="${esc(query)}">${tab==='Orders'?['All','Pending','Preparing','Served','Paid'].map(f=>btn('filter',f,f,f===filter?'chip on':'chip')).join(''):''}</p><div id="list"></div>`;

const views={
 Dashboard(){
  const os=db.orders.filter(o=>o.rid===active),paid=os.filter(o=>o.paid),rev=paid.reduce((s,o)=>s+totals(o).total,0);
  const sold={};os.forEach(o=>o.items.forEach(i=>sold[i.name]=(sold[i.name]||0)+i.qty));
  const top=Object.entries(sold).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const card=(l,v)=>`<div class="card kpi"><span>${l}</span><b>${v}</b></div>`;
  const bar=(l,v,max)=>`<div class="bar"><span>${esc(l)}</span><i><u style="width:${max?v/max*100:0}%"></u></i><b>${v}</b></div>`;
  return`<section class="grid">${card('Revenue',money(rev))}${card('Open orders',os.length-paid.length)}${card('Average bill',money(paid.length?rev/paid.length:0))}${card('Menu items',db.menu.filter(m=>m.rid===active).length)}</section><section class="two"><div class="card"><h2>Top-selling items</h2>${top.map(([n,q])=>bar(n,q,top[0][1])).join('')||'<p class="empty">Take an order to see best sellers.</p>'}</div><div class="card"><h2>Order status</h2>${['Pending','Preparing','Served','Paid'].map(s=>bar(s,os.filter(o=>state(o)===s).length,os.length)).join('')}</div></section><h2>Recent orders</h2>`+table(['Customer','Table','Total','Status'],os.slice(-5).reverse().map(o=>[esc(o.customer),esc(o.table),money(totals(o).total),tag(state(o))]))+btn('tab','Orders','Go to orders','main')},
 Restaurants(){const e=find('restaurants',edit)||{};return form('restaurant',field('name','Name',e.name)+field('cuisine','Cuisine',e.cuisine)+field('address','Address',e.address)+field('phone','Phone',e.phone,'type="tel" pattern="[0-9+ \\-]{7,15}"')+field('tax','Tax %',e.tax??5,'type="number" min="0" max="50" step="0.1"'))+search()},
 Menu(){const e=find('menu',edit)||{};return form('menu item',field('name','Item name',e.name)+choose('category','Category',['Starter','Main course','Bread','Dessert','Drink'],e.category)+field('price','Price (₹)',e.price,'type="number" min="1" step="0.01"')+choose('status','Availability',['Available','Sold out'],e.status))+search()},
 Orders(){const e=find('orders',edit)||{items:[]};
  const items=db.menu.filter(m=>m.rid===active&&(m.status==='Available'||e.items.some(i=>i.id===m.id)));
  if(!items.length)return'<p class="empty">Add an available menu item before taking an order.</p>';
  return form('order',field('customer','Customer name',e.customer)+field('table','Table number',e.table,'type="number" min="1"')+choose('status','Status',['Pending','Preparing','Served'],e.status)+`<div class="qty">${items.map(m=>{const i=e.items.find(i=>i.id===m.id);return`<label>${esc(m.name)} (${money(+(i?.price??m.price))})<input type="number" min="0" step="1" name="q_${m.id}" value="${i?.qty||0}"></label>`}).join('')}</div>`)+search()},
 Billing(){
  const os=db.orders.filter(o=>o.rid===active);
  const revenue=os.filter(o=>o.paid).reduce((s,o)=>s+totals(o).total,0);
  let h=`<h2>Paid revenue: ${money(revenue)}</h2>`+table(['Customer','Table','Total','Payment',''],os.map(o=>[esc(o.customer),esc(o.table),money(totals(o).total),tag(o.paid?'Paid by '+o.method:'Unpaid'),btn('bill',o.id,'View bill')]));
  const o=find('orders',bill);
  if(!o||o.rid!==active)return h;
  const r=find('restaurants',active),t=totals(o),line=(a,b)=>`<div><span>${a}</span><span>${b}</span></div>`;
  if(!o.paid)h+=`<h2>Take payment</h2><form id="form">${field('discount','Discount %',o.discount||0,'type="number" min="0" max="100" step="0.1"')}${choose('method','Payment method',['Cash','Card','UPI'],o.method)}<button name="go" value="apply">Apply discount</button><button class="main" name="go" value="pay">Mark as paid</button></form>`;
  return h+`<div class="receipt"><h3>${esc(r.name)}</h3><p>${esc(r.address)}<br>${esc(r.phone)}</p><p>${esc(o.customer)}, table ${esc(o.table)}<br>${o.date}</p><hr>${o.items.map(i=>line(`${esc(i.name)} × ${i.qty}`,money(i.price*i.qty))).join('')}<hr>${line('Subtotal',money(t.sub))}${line(`Discount (${o.discount||0}%)`,'−'+money(t.disc))}${line(`Tax (${t.rate}%)`,money(t.tax))}<hr><strong>${line('Total',money(t.total))}</strong><p>${o.paid?'Paid. Thank you!':'Payment due'}</p></div>`}
};
const lists={
 Restaurants:()=>table(['Name','Cuisine','Address','Phone','Tax','Actions'],db.restaurants.filter(match).map(r=>[esc(r.name),esc(r.cuisine),esc(r.address),esc(r.phone),r.tax+'%',actions('restaurants',r.id,btn('open',r.id,'Manage'))])),
 Menu:()=>table(['Item','Category','Price','Availability','Actions'],db.menu.filter(m=>m.rid===active&&match(m)).map(m=>[esc(m.name),m.category,money(+m.price),tag(m.status),actions('menu',m.id)])),
 Orders:()=>table(['Customer','Table','Items','Status','Actions'],db.orders.filter(o=>o.rid===active&&match(o)&&(filter==='All'||state(o)===filter)).map(o=>[esc(o.customer),esc(o.table),o.items.map(i=>esc(i.name)+' × '+i.qty).join('<br>'),tag(o.paid?'Paid':o.status),o.paid?btn('bill',o.id,'View bill'):actions('orders',o.id,(o.status==='Served'?'':btn('next',o.id,o.status==='Pending'?'Start cooking':'Mark served','main'))+btn('bill',o.id,'Bill'))]))
};
const tag=t=>`<span class="tag ${t.split(' ')[0]}">${t}</span>`;
function render(){
 if(!find('restaurants',active))active=db.restaurants[0]?.id;
 $('#active').innerHTML=db.restaurants.map(r=>`<option value="${r.id}" ${r.id===active?'selected':''}>${esc(r.name)}</option>`).join('');
 $('#nav').innerHTML=['Dashboard','Restaurants','Menu','Orders','Billing'].map(t=>btn('tab',t,t,t===tab?'on':'')).join('');
 $('#title').textContent=tab;
 $('#view').innerHTML=!active&&tab!=='Restaurants'?'<p class="empty">Add a restaurant first.</p>':views[tab]();
 renderList();
}
function renderList(){if($('#list'))$('#list').innerHTML=lists[tab]()}

document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-act]');if(!b)return;
 const{act,id}=b.dataset;say('');
 if(act==='del'){
  if(armed!==id){armed=id;return renderList()}
  const[k,x]=id.split(':');
  db[k]=db[k].filter(i=>i.id!==x);
  if(k==='restaurants'){db.menu=db.menu.filter(i=>i.rid!==x);db.orders=db.orders.filter(i=>i.rid!==x)}
  if(edit===x)edit=null;
  armed=null;save();say('Deleted');return render();
 }
 armed=null;
 if(['tab','open','bill','cancel','edit'].includes(act))drawer=false;
 if(act==='new')drawer=true;
 if(act==='filter')filter=id;
 if(act==='next'){const o=find('orders',id);o.status=o.status==='Pending'?'Preparing':'Served';save();say('Order is now '+o.status.toLowerCase())}
 if(act==='tab'){tab=id;edit=null;query=''}
 if(act==='edit')edit=id;
 if(act==='cancel')edit=null;
 if(act==='open'){active=id;tab='Menu';edit=null;query=''}
 if(act==='bill'){bill=id;tab='Billing';edit=null}
 render();
 $('.drawer input')?.focus();
});
$('#active').onchange=e=>{active=e.target.value;edit=bill=armed=null;drawer=false;say('');render()};
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;renderList()}});
document.addEventListener('submit',ev=>{
 ev.preventDefault();say('');
 const d=Object.fromEntries(new FormData(ev.target));
 for(const k in d){d[k]=d[k].trim();if(!d[k]&&!k.startsWith('q_'))return say('Fill in every field.')}
 if(tab==='Billing'){
  const o=find('orders',bill);
  o.discount=+d.discount;o.method=d.method;
  if(ev.submitter?.value==='pay'){o.taxRate=totals(o).rate;o.paid=true}
  save();say(o.paid?'Payment recorded':'Discount applied');return render();
 }
 const key=tab.toLowerCase(),old=find(key,edit);
 if(tab==='Orders'){
  const items=db.menu.filter(m=>+d['q_'+m.id]>0).map(m=>{const was=old?.items.find(i=>i.id===m.id);return{id:m.id,name:was?.name??m.name,price:+(was?.price??m.price),qty:+d['q_'+m.id]}});
  if(!items.length)return say('Enter a quantity for at least one item.');
  for(const k in d)if(k.startsWith('q_'))delete d[k];
  d.items=items;
 }
 if(old)Object.assign(old,d);
 else{
  const n={id:uid(),...d};
  if(tab!=='Restaurants')n.rid=active;
  if(tab==='Orders')n.date=new Date().toLocaleString('en-IN');
  db[key].push(n);
  if(tab==='Restaurants')active=n.id;
 }
 edit=null;drawer=false;save();say('Saved');render();
});
render();
document.addEventListener('input',e=>{const f=e.target.closest('#form');if(!f||tab!=='Orders')return;
 let t=0;f.querySelectorAll('[name^=q_]').forEach(i=>{const m=find('menu',i.name.slice(2)),was=find('orders',edit)?.items.find(x=>x.id===m.id);t+=(was?.price??m.price)*i.value});
 $('#live').textContent='Subtotal '+money(t)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(edit||drawer)){edit=null;drawer=false;render()}});