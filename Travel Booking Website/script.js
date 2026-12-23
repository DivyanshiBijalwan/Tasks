const $=s=>document.querySelector(s);
const places={Manali:['Snow peaks and cedar valleys','#31577a,#8fb6c9'],Goa:['Beaches and old Portuguese lanes','#0b7d83,#e59a35'],Jaipur:['Forts, palaces and bazaars','#a94462,#e58b6d'],Kerala:['Backwaters and tea hills','#14593f,#73a857'],Ladakh:['High passes and blue lakes','#263f73,#a27955'],Andaman:['Coral reefs and quiet islands','#075a8c,#32b5a6']};
const trips=[
['m1','Manali snow escape','Manali','Mountains',4,12500,['Arrive and walk Old Manali','Solang Valley','Atal Tunnel and Sissu','Hadimba Temple and departure']],
['g1','Goa beach break','Goa','Beach',3,9800,['North Goa beaches','Old Goa and Fontainhas','Sunset cruise and departure']],
['j1','Jaipur royal weekend','Jaipur','Heritage',3,8200,['City Palace and Hawa Mahal','Amber and Nahargarh forts','Bazaar walk and departure']],
['k1','Kerala backwaters and hills','Kerala','Nature',6,24500,['Arrive in Kochi','Drive to Munnar','Tea estates','Thekkady','Alleppey houseboat','Departure']],
['l1','Ladakh high road','Ladakh','Mountains',7,32000,['Rest in Leh to acclimatise','Leh monasteries','Sham Valley','Nubra Valley','Pangong Lake','Return to Leh','Departure']],
['a1','Andaman island hopper','Andaman','Beach',5,28900,['Port Blair','Havelock Island','Radhanagar Beach','Neil Island','Departure']]
].map(([id,name,place,style,days,price,plan])=>({id,name,place,style,days,price,plan}));
const money=n=>'₹'+n.toLocaleString('en-IN');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const find=id=>trips.find(t=>t.id===id);
let bookings=[];
try{bookings=JSON.parse(localStorage.getItem('safarnama'))||[]}catch(e){}
const save=()=>{try{localStorage.setItem('safarnama',JSON.stringify(bookings))}catch(e){}};
const tomorrow=()=>{const d=new Date(Date.now()+864e5);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
const nice=d=>new Date(d+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});

const P=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const palm=(x,y)=>`<g transform="translate(${x} ${y})">`+P('M-4 0Q4-45 0-80L7-80Q14-40 6 0Z','#7a5230')+P('M3-80Q-25-105-48-72Q-20-88 3-80Q-5-115-30-112Q0-112 3-80Q15-118 42-108Q15-105 3-80Q35-98 52-68Q28-85 3-80','#21854f')+'</g>';
const pine=x=>P(`M${x} 140l18 45h-36ZM${x} 165l24 55h-48Z`,'#1f5c4a');
const scenes={
Manali:['#bfe3ff',P('M0 190L100 50L175 140L260 30L400 185V250H0Z','#6c8fb5')+P('M100 50l-30 42 18-8 14 12 24-10ZM260 30l-35 45 20-8 17 14 28-12Z','#fff')+P('M0 195Q200 165 400 205V250H0Z','#dcefe2')+[35,75,330,370].map(pine).join('')],
Goa:['#ffe3b3',C(280,80,35,'#ff9f43')+P('M0 140H400V250H0Z','#22a6b3')+P('M0 200Q150 165 400 215V250H0Z','#f6d58e')+palm(70,220)+palm(120,235)],
Jaipur:['#cdeafd',P('M60 250V120H110V85H160V55H240V85H290V120H340V250Z','#e08a72')+[[85,120],[135,85],[200,55],[265,85],[315,120]].map(([x,y])=>P(`M${x-25} ${y}Q${x} ${y-42} ${x+25} ${y}Z`,'#c9654f')).join('')+[110,150,190].map(y=>[80,120,160,200,240,280,320].map(x=>P(`M${x-8} ${y+25}v-16q8-14 16 0v16Z`,'#fff1e6')).join('')).join('')],
Kerala:['#d5f2e3',P('M0 130Q90 60 190 125T400 100V250H0Z','#4c9a61')+P('M0 165H400V250H0Z','#69b7b0')+P('M120 195H290L265 220H145Z','#6b4226')+P('M140 195Q205 125 270 195Z','#c99a52')+palm(45,185)+palm(360,180)],
Ladakh:['#8ecbff',P('M0 165L80 80L150 145L240 70L330 140L400 95V250H0Z','#b98a64')+P('M0 175H400V250H0Z','#1f7fc4')+P('M0 215L110 200L170 250H0Z','#d9b98c')+P('M45 215h50v-12H85v-12Q70 160 55 191v12H45ZM66 172l4-25 4 25Z','#fff')],
Andaman:['#d9f4ff',C(70,60,28,'#ffd35a')+P('M0 130H400V250H0Z','#1fc0c7')+P('M170 165Q275 80 390 165Z','#2f9e62')+P('M160 165Q280 145 400 168Q280 188 160 165Z','#f8e2a6')+palm(300,155)+P('M55 205H145L128 220H70Z','#fff')+P('M100 200V145L140 198Z','#ff7a59')]};
const pic=(n,cls='')=>`<div class="pic ${cls}" data-photo="${n}"><svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of ${n}">${P('M0 0H400V250H0Z',scenes[n][0])+scenes[n][1]}</svg>${photoTag(n)}</div>`;
// Real photos: the lead image of each Wikipedia article below
const pages={Manali:'Solang Valley',Goa:'Palolem Beach',Jaipur:'Hawa Mahal',Kerala:'Kerala backwaters',Ladakh:'Pangong Tso',Andaman:'Swaraj Dweep'};
const photos={};
function photoTag(n){
  const p=photos[n];
  return p?`<img src="${p.big}" data-small="${p.small}" alt="${pages[n]}, ${n}" onerror="if(this.src!==this.dataset.small)this.src=this.dataset.small;else this.remove()">`:'';
}
Object.entries(pages).forEach(async([n,title])=>{
  try{
    const r=await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title.replace(/ /g,'_')));
    const d=await r.json();
    if(!d.thumbnail)return;
    const small=d.thumbnail.source;
    photos[n]={small,big:small.replace(/\/\d+px-/,'/960px-'),page:d.content_urls.desktop.page};
    document.querySelectorAll(`[data-photo="${n}"]`).forEach(el=>{
      el.querySelectorAll('img,.credit').forEach(x=>x.remove());
      el.insertAdjacentHTML('beforeend',photoTag(n));
    });
  }catch(e){console.warn('Photo not loaded for '+n,e)}
});
let favs=[];
try{favs=JSON.parse(localStorage.getItem('safarnama-favs'))||[]}catch(e){}
for(const [n,[text,c]] of Object.entries(places)){
  $('#dests').insertAdjacentHTML('beforeend',`<button class="card dest" data-place="${n}" >${pic(n)}<strong>${n}</strong><span>${text}</span></button>`);
  $('[name=place]').add(new Option(n));
}
function renderTrips(){
  const f=Object.fromEntries(new FormData($('#search')));
  const r=trips.filter(t=>(!f.place||t.place===f.place)&&(!f.style||t.style===f.style)&&(!f.max||t.price<=+f.max))
    .sort((a,b)=>f.sort==='days'?a.days-b.days:f.sort==='fav'?favs.includes(b.id)-favs.includes(a.id):a.price-b.price);
  $('#count').textContent=r.length+(r.length===1?' package':' packages');
  $('#list').innerHTML=r.map(t=>`<article class="card fade">${pic(t.place)}<h3>${t.name}</h3><p class="mute">${t.place}, ${t.days} days, ${t.style.toLowerCase()}</p><p><span class="price">${money(t.price)}</span> per person</p><div class="row"><button class="fav" data-fav="${t.id}" aria-pressed="${favs.includes(t.id)}">${favs.includes(t.id)?'♥ Saved':'♡ Save'}</button><button data-view="${t.id}">View package</button><button class="main" data-book="${t.id}">Book trip</button></div></article>`).join('')||'<p>No trips match. Raise the price limit or choose “Anywhere”.</p>';
}
function renderBookings(){
  $('#mine').innerHTML=bookings.map(b=>{const t=find(b.trip),x=b.status==='Cancelled';return `<article class="ticket ${x?'cancelled':''}"><div><h3>${t.name}</h3><p>${esc(b.name)}, ${b.people} traveller(s)</p><p class="mute">Departs ${nice(b.date)}</p><div class="row"><span><button data-detail="${b.ref}">View details</button> ${x?'':`<button data-edit="${b.ref}">Change booking</button>`}</span></div></div><div class="stub"><p class="price">${b.ref}</p><p>${b.status}</p><p>${money(b.total)}</p></div></article>`}).join('')||'<p>No bookings yet. <a href="#trips" style="color:var(--brand)">Find a trip</a> to make your first one.</p>';
}
function open(html){$('#dlg').innerHTML=html+'<div class="row"><button data-close>Close</button></div>';if(!$('#dlg').open)$('#dlg').showModal()}
const plan=t=>`<ol>${t.plan.map(p=>`<li>${p}</li>`).join('')}</ol>`;
function view(id){const t=find(id);open(`<h2>${t.name}</h2><p>${money(t.price)} per person. Includes stay, breakfast and local transfers.</p>${plan(t)}<button class="main" data-book="${id}">Book trip</button>`)}
function bookForm(id,b){
  const t=find(id);
  open(`<h2>${b?'Change booking':'Book '+t.name}</h2><form id="book" data-trip="${id}" data-ref="${b?b.ref:''}">
  <label>Lead traveller<input name="name" required pattern=".*\\S.*" value="${b?esc(b.name):''}"></label>
  <label>Email<input name="email" type="email" required value="${b?esc(b.email):''}"></label>
  <label>Phone (10 digits)<input name="phone" inputmode="numeric" pattern="[0-9]{10}" required value="${b?b.phone:''}"></label>
  <label>Departure date<input name="date" type="date" required min="${tomorrow()}" value="${b?b.date:''}"></label>
  <label>Travellers<input name="people" type="number" min="1" max="10" required value="${b?b.people:2}"></label>
  <p class="price" id="total">Total ${money(t.price*(b?b.people:2))}</p>
  <button class="main">${b?'Save changes':'Confirm booking'}</button></form>`);
}
function detail(ref,msg=''){
  const b=bookings.find(x=>x.ref===ref),t=find(b.trip);
  open(`<h2>${msg||'Booking details'}</h2><p class="price">${ref}</p><p>${t.name} (${b.status})</p><p>Departs ${nice(b.date)}, ${t.days} days</p><p>${esc(b.name)}, ${b.people} traveller(s)</p><p>${esc(b.email)}, ${b.phone}</p><p>Total ${money(b.total)}</p>${plan(t)}${b.status==='Cancelled'?'':`<button data-cancel="${ref}">Cancel booking</button>`}`);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button');if(!el)return;const d=el.dataset;
  if(d.place){$('#search').reset();$('[name=place]').value=d.place;renderTrips();location.hash='trips'}
  if(d.view)view(d.view);
  if(d.fav){favs=favs.includes(d.fav)?favs.filter(x=>x!==d.fav):[...favs,d.fav];try{localStorage.setItem('safarnama-favs',JSON.stringify(favs))}catch(e){}renderTrips()}
  if(d.book)bookForm(d.book);
  if(d.detail)detail(d.detail);
  if(d.edit){const b=bookings.find(x=>x.ref===d.edit);bookForm(b.trip,b)}
  if(d.cancel){if(!d.sure){d.sure=1;el.textContent='Yes, cancel this booking';return}
    bookings.find(x=>x.ref===d.cancel).status='Cancelled';save();renderBookings();detail(d.cancel,'Booking cancelled')}
  if('close' in d)$('#dlg').close();
});
document.addEventListener('input',e=>{
  const f=e.target.form;if(!f)return;
  if(f.id==='search')renderTrips();
  if(f.id==='book')$('#total').textContent='Total '+money(find(f.dataset.trip).price*(+f.elements.people.value||0));
});
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target;if(f.id!=='book')return;
  const v=Object.fromEntries(new FormData(f));v.people=+v.people;
  let b=bookings.find(x=>x.ref===f.dataset.ref);const old=!!b;
  if(!b){b={ref:'SF'+Date.now().toString(36).toUpperCase().slice(-6),trip:f.dataset.trip,status:'Confirmed'};bookings.unshift(b)}
  Object.assign(b,v,{total:find(b.trip).price*v.people});save();renderBookings();
  detail(b.ref,old?'Changes saved':'Booking confirmed');
});
function route(){
  const h=['trips','bookings'].includes(location.hash.slice(1))?location.hash.slice(1):'explore';
  document.querySelectorAll('section').forEach(s=>s.hidden=s.id!==h);
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+h));
  if($('#dlg').open)$('#dlg').close();
}
addEventListener('hashchange',route);
renderTrips();renderBookings();route();
const names=Object.keys(places);
let at=0,paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
function slide(){
  const n=names[at];
  $('#slide').innerHTML=pic(n,'fade');
  $('#capText').textContent=places[n][0];
  $('#go').textContent='See '+n+' trips';
  $('#go').dataset.place=n;
}
slide();
if(paused)$('#pause').textContent='Play slideshow';
setInterval(()=>{if(!paused&&!document.hidden){at=(at+1)%names.length;slide()}},4500);