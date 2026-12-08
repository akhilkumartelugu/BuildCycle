const M={Bricks:{e:'🧱',r:'Construction, pathways',p:[3,6],u:'pc',k:2.5},Wood:{e:'🪵',r:'Furniture, doors, frames',p:[40,120],u:'ft',k:1.2},Metal:{e:'🔩',r:'Fabrication, recycling',p:[25,45],u:'kg',k:1},Tiles:{e:'🔲',r:'Flooring, decoration',p:[8,25],u:'pc',k:1.5},Concrete:{e:'🪨',r:'Suitable aggregates, blocks',p:[2,5],u:'kg',k:1},Glass:{e:'🪟',r:'Windows, partitions',p:[60,180],u:'sq ft',k:2},Pipes:{e:'🚰',r:'Plumbing, suitable applications',p:[30,90],u:'ft',k:.8},'Doors & Windows':{e:'🚪',r:'Renovation, resale',p:[800,3500],u:'pc',k:15},'Sanitary Fixtures':{e:'🚽',r:'Reinstallation, resale',p:[300,1800],u:'pc',k:12}};
const A={Gachibowli:[17.44,78.35],Kukatpally:[17.49,78.40],Madhapur:[17.45,78.39],Secunderabad:[17.44,78.50],Uppal:[17.40,78.56],'LB Nagar':[17.35,78.55]};
const SEED=[{id:'s1',m:'Bricks',t:'Red clay bricks from a demolished wall',q:500,pr:4,loc:'Gachibowli',c:'Reusable'},{id:'s2',m:'Wood',t:'Teak window frames',q:24,pr:90,loc:'Kukatpally',c:'Reusable'},{id:'s3',m:'Doors & Windows',t:'Panel doors, set of six',q:6,pr:1800,loc:'Uppal',c:'Reusable'},{id:'s4',m:'Tiles',t:'Vitrified floor tiles',q:300,pr:12,loc:'Madhapur',c:'Reusable'},{id:'s5',m:'Metal',t:'Steel rods and angles',q:800,pr:32,loc:'Secunderabad',c:'Requires inspection'},{id:'s6',m:'Sanitary Fixtures',t:'Washbasins and toilets',q:10,pr:700,loc:'LB Nagar',c:'Reusable'},{id:'s7',m:'Pipes',t:'PVC pipes, 4 inch',q:120,pr:45,loc:'Kukatpally',c:'Reusable'}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function mine(){try{return JSON.parse(localStorage.getItem('bc')||'[]')}catch(e){return[]}}
function store(a){try{localStorage.setItem('bc',JSON.stringify(a));return true}catch(e){return false}}
const all=()=>SEED.concat(mine());
let cur=null,S=null;
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',3200)}
const opts=(o,sel)=>o.map(x=>`<option${x==sel?' selected':''}>${x}</option>`).join('');
const cond=c=>`<span class="tag ${c=='Reusable'?'ok':c=='Damaged'?'bad':'warn'}">${c}</span>`;
function dist(a,b){const[p,q]=A[a],[r,s]=A[b],d=Math.PI/180,x=Math.sin((r-p)*d/2)**2+Math.cos(p*d)*Math.cos(r*d)*Math.sin((s-q)*d/2)**2;return 12742*Math.asin(Math.sqrt(x))}
function score(l,q,a){const t=(l.m+' '+l.t+' '+M[l.m].r).toLowerCase(),h=q.length?q.filter(w=>t.includes(w)).length/q.length:.5;return Math.round(55*h+30*Math.max(0,1-dist(l.loc,a)/25)+15*(l.c=='Reusable'?1:l.c=='Damaged'?.3:.5))}
const thumb=l=>`<div class="thumb">${l.img?`<img src="${l.img}" alt="">`:M[l.m].e}</div>`;

function route(){let h=location.hash.slice(1)||'home';if(h=='detail'&&!cur)h='market';if(!$('#v-'+h))h='home';
$$('.v').forEach(s=>s.hidden=s.id!='v-'+h);$$('nav a').forEach(a=>a.classList.toggle('on',a.hash=='#'+(h=='detail'?'market':h)));
if(h=='market')mk();if(h=='dashboard')dash();if(h=='detail')det();if(h=='sell')sellView();scrollTo(0,0)}
addEventListener('hashchange',route);

function mk(){const q=$('#q').value.toLowerCase().split(/\s+/).filter(Boolean),c=$('#fc').value,a=$('#fa').value,s=$('#fs').value;
const r=all().filter(l=>!c||l.m==c).map(l=>({l,d:dist(l.loc,a),s:score(l,q,a)}));
r.sort(s=='price'?(x,y)=>x.l.pr-y.l.pr:s=='near'?(x,y)=>x.d-y.d:(x,y)=>y.s-x.s);
$('#grid').innerHTML=r.map(({l,d,s})=>`<button class="c card" data-id="${l.id}">${thumb(l)}<h3>${esc(l.t)}</h3><span class="mut">${l.m} · ${l.q} ${M[l.m].u} at ${fmt(l.pr)}</span><span class="mut">${esc(l.loc)} · ${d<1?'under 1':Math.round(d)} km away</span><span>${cond(l.c)}</span><span class="mut" style="font-size:14px">Reuse match ${s}%</span><div class="score"><i style="width:${s}%"></i></div></button>`).join('')||'<p class="mut">No listings match. Clear a filter or try another search.</p>'}
$('#grid').onclick=e=>{const b=e.target.closest('[data-id]');if(b){cur=all().find(l=>l.id==b.dataset.id);location.hash='detail'}};

function det(){const l=cur,m=M[l.m],tot=l.q*l.pr,nw=tot*2,kg=l.q*m.k;
$('#det').innerHTML=`<a href="#market" class="mut">Back to marketplace</a><div class="two" style="margin-top:16px"><div>${thumb(l).replace('110px','260px')}</div><div><h2 style="margin:0 0 8px">${esc(l.t)}</h2><p>${cond(l.c)} <span class="mut">${l.m} · ${esc(l.loc)}</span></p>
<dl class="kv"><dt>Quantity</dt><dd>${l.q} ${m.u}</dd><dt>Price</dt><dd>${fmt(l.pr)} per ${m.u}, ${fmt(tot)} total</dd><dt>Waste diverted</dt><dd>about ${Math.round(kg).toLocaleString('en-IN')} kg</dd></dl>
${l.d?`<p>${esc(l.d)}</p>`:''}<p>${m.r.split(', ').map(x=>`<span class="chip">${x}</span>`).join('')}</p>
<div class="c"><h3>Smart alternative</h3><p>If new material costs about twice as much (an assumption), buying this saves roughly ${fmt(nw-tot)}.</p></div><p><button class="btn" id="ct">Contact seller</button></p></div></div>`;
$('#ct').onclick=()=>toast('Request noted. Real messaging arrives with the Flask backend.')}

function dash(){const a=mine(),kg=a.reduce((s,l)=>s+l.q*M[l.m].k,0),v=a.reduce((s,l)=>s+l.q*l.pr,0);
$('#stats').innerHTML=[['Active listings',a.length],['Waste diverted',Math.round(kg).toLocaleString('en-IN')+' kg'],['Listed value',fmt(v)]].map(([k,x])=>`<div class="c"><p>${k}</p><h3 style="font-size:30px">${x}</h3></div>`).join('');
$('#mine').innerHTML=a.length?`<table><tr><th>Listing</th><th>Material</th><th>Qty</th><th>Price</th><th></th></tr>${a.map(l=>`<tr><td>${esc(l.t)}</td><td>${l.m}</td><td>${l.q}</td><td>${fmt(l.pr)}</td><td><button class="btn sm" data-del="${l.id}">Remove</button></td></tr>`).join('')}</table>`:'<p class="mut">No listings yet. <a href="#scanner">Scan a material</a> or <a href="#sell">create a listing</a>.</p>'}
$('#mine').onclick=e=>{const b=e.target.closest('[data-del]');if(b){store(mine().filter(l=>l.id!=b.dataset.del));dash()}};

function sellView(){$('#sthumb').innerHTML=S&&S.thumb?`<div class="thumb" style="height:140px;max-width:240px"><img src="${S.thumb}" alt="Scanned material"></div>`:'';
if(S&&S.cat){$('#sm').value=S.cat;$('#sc').value=S.cond;if(S.qty)$('#sqty').value=S.qty}}
$('#sf').onsubmit=e=>{e.preventDefault();const m=$('#sm').value,t=$('#st').value.trim(),q=+$('#sqty').value,p=+$('#sp').value,loc=$('#sl').value,er=[];
if(!t)er.push('a title');if(!(q>0))er.push('a quantity');if(!(p>0))er.push('a price');if(!loc)er.push('a location');
if(er.length){$('#ferr').textContent='Add '+er.join(', ')+' before publishing.';return}
const l={id:'u'+Date.now(),m,t,q,pr:p,loc,c:$('#sc').value,d:$('#sd').value.trim(),img:S&&S.thumb||''};
if(!store(mine().concat(l))){$('#ferr').textContent='Could not save the listing. Try again.';return}
$('#ferr').textContent='';$('#sf').reset();S=null;toast('Listing published');location.hash='dashboard'};

/* scanner */
function sres(){if(!S)return;const m=M[S.cat],q=Math.max(1,+$('#sq').value||1),r=$('#sres');S.qty=q;r.hidden=false;
const low=S.conf<.55;
r.innerHTML=`<div class="thumb" style="height:150px"><img src="${S.url}" alt="Uploaded material"></div><h3 style="margin-top:12px">${S.flag?'Requires inspection':m.e+' '+S.cat}</h3><p>${cond(S.cond)} <span class="mut">${S.flag?'Photo is too blurry to judge':'Confidence '+Math.round(S.conf*100)+'%'}</span></p>
${low?`<label for="mc">Choose the category yourself</label><select id="mc">${opts(Object.keys(M),S.cat)}</select>`:''}
<dl class="kv" style="margin-top:12px"><dt>Reuse ideas</dt><dd>${m.r}</dd><dt>Price range</dt><dd>${fmt(q*m.p[0])} to ${fmt(q*m.p[1])} (${q} ${m.u}, illustrative)</dd><dt>Waste diverted</dt><dd>about ${Math.round(q*m.k)} kg</dd></dl>
<p><button class="btn" id="lt">List this material</button></p>`;
const mc=$('#mc');if(mc)mc.onchange=()=>{S.cat=mc.value;S.conf=1;S.flag=false;S.cond='Reusable';sres()};
$('#lt').onclick=()=>{location.hash='sell'}}
$('#sq').oninput=sres;
$('#file').onchange=async e=>{const f=e.target.files[0],er=$('#serr');er.textContent='';if(!f)return;
if(!f.type.startsWith('image/')){er.textContent='That file is not an image. Choose a JPG or PNG.';return}
if(f.size>5*1024*1024){er.textContent='Image is over 5 MB. Choose a smaller photo.';return}
try{const url=await new Promise((o,x)=>{const r=new FileReader();r.onload=()=>o(r.result);r.onerror=x;r.readAsDataURL(f)});
const im=await new Promise((o,x)=>{const i=new Image();i.onload=()=>o(i);i.onerror=x;i.src=url});
const cv=document.createElement('canvas');cv.width=cv.height=96;const g=cv.getContext('2d');g.drawImage(im,0,0,96,96);const d=g.getImageData(0,0,96,96).data;
let R=0,G=0,B=0,sh=0;const L=i=>.3*d[i]+.59*d[i+1]+.11*d[i+2];
for(let y=0;y<95;y++)for(let x=0;x<95;x++){const i=(y*96+x)*4;R+=d[i];G+=d[i+1];B+=d[i+2];sh+=Math.abs(L(i)-L(i+4))+Math.abs(L(i)-L(i+384))}
const n=96*96;R/=n;G/=n;B/=n;sh/=n*2;const lum=.3*R+.59*G+.11*B,sat=Math.max(R,G,B)-Math.min(R,G,B);
let cat,conf;const nm=f.name.toLowerCase(),key={brick:'Bricks',wood:'Wood',metal:'Metal',steel:'Metal',tile:'Tiles',concrete:'Concrete',glass:'Glass',pipe:'Pipes',door:'Doors & Windows',window:'Doors & Windows',sanitary:'Sanitary Fixtures'},k=Object.keys(key).find(w=>nm.includes(w));
if(k){cat=key[k];conf=.9}else if(R>G*1.25&&R>B*1.5&&R>110){cat='Bricks';conf=.62}else if(R>G&&G>B&&R-B>30&&lum<150){cat='Wood';conf=.6}else if(sat<25){cat=lum<180?'Concrete':'Tiles';conf=.58}else if(B>R){cat='Glass';conf=.5}else{cat='Metal';conf=.4}
const flag=sh<5;
const c=document.createElement('canvas');c.width=160;c.height=Math.round(160*im.height/im.width)||120;c.getContext('2d').drawImage(im,0,0,c.width,c.height);
S={url,thumb:c.toDataURL('image/jpeg',.7),cat,conf:flag?0:conf,flag,cond:flag||conf<.55||sh<8?'Requires inspection':'Reusable'};sres()}
catch(x){er.textContent='Could not read that image. Try another photo.'}};

/* init */
$('#matgrid').innerHTML=Object.entries(M).map(([n,m])=>`<div class="c"><div class="em">${m.e}</div><h3>${n}</h3><p>${m.r}</p></div>`).join('');
$('#fc').innerHTML='<option value="">All materials</option>'+opts(Object.keys(M));
$('#fa').innerHTML=opts(Object.keys(A),'Madhapur');
$('#sm').innerHTML=opts(Object.keys(M));$('#sl').innerHTML='<option value="">Select area</option>'+opts(Object.keys(A));
['#q','#fc','#fa','#fs'].forEach(s=>$(s).oninput=mk);
route();

removeEventListener('hashchange',route);
const V=['home','scanner','market','sell','detail','dashboard','saved','account'],T={home:'Home',scanner:'AI Scanner',market:'Marketplace',sell:'Sell Materials',detail:'Material details',dashboard:'Dashboard',saved:'Saved',account:'Account'};
const ls=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},ss=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const favs=()=>ls('bcf',[]),user=()=>ls('bcu',null),PS=6;let page=1;
function cnt(e,n,pre='',suf=''){const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/800);e.textContent=pre+Math.round(n*p).toLocaleString('en-IN')+suf;if(p<1)requestAnimationFrame(f)})(t0)}
function hc(){const k=SEED.reduce((s,l)=>s+l.q*M[l.m].k,0);$('#cn').innerHTML=[[Object.keys(M).length,'material categories',''],[SEED.length,'sample listings',''],[k,'waste in sample listings',' kg']].map(x=>`<div class="c"><h3 style="font-size:30px" data-n="${x[0]}" data-s="${x[2]}">0</h3><p>${x[1]}</p></div>`).join('');$$('#cn h3').forEach(h=>cnt(h,+h.dataset.n,'',h.dataset.s))}
function hdr(){const u=user();$('#acl').textContent=u?u.name.split(' ')[0]:'Sign in'}
const md=h=>{$('#mb').innerHTML=h+'<p><button class="ib" id="mx">Close</button></p>';$('#md').classList.add('on');$('#mx').focus();$('#mx').onclick=()=>$('#md').classList.remove('on')};
const card=(l,s)=>{const m=M[l.m],f=favs().includes(l.id),d=dist(l.loc,$('#fa').value);return `<div class="c card" tabindex="0" role="button" data-id="${l.id}"><span class="fav" data-f="${l.id}" role="button" aria-pressed="${f}" aria-label="Bookmark">${f?'★':'☆'}</span>${thumb(l)}<h3>${esc(l.t)}</h3><span class="mut">${l.m} · ${l.q} ${m.u} at ${fmt(l.pr)}</span><span class="mut">${esc(l.loc)} · ${Math.round(d)} km</span><span>${cond(l.c)}</span>${s==null?'':`<span class="mut" style="font-size:14px">Reuse match ${s}%</span><div class="score"><i style="width:${s}%"></i></div>`}</div>`};
function route2(k){let h=location.hash.slice(1)||'home';const nf=!V.includes(h)||(h=='detail'&&!cur);
$$('.v').forEach(s=>s.hidden=true);$('#v-'+(nf?'nf':h)).hidden=false;
$$('nav>a,nav>.dd>a').forEach(a=>a.classList.toggle('on',a.hash=='#'+(h=='detail'?'market':h)));
$('#nav').classList.remove('open');$('#hb').setAttribute('aria-expanded',false);
document.title=(nf?'Page not found':T[h])+' · BuildCycle';
$('#bc').innerHTML=h=='home'||nf?'':`<a href="#home">Home</a> / ${h=='detail'?'<a href="#market">Marketplace</a> / ':''}${T[h]}`;
if(!nf)({market:mk2,detail:det2,dashboard:dash2,saved:sv,account:ac,sell:sellView,home:hc})[h]?.();
if(!k)scrollTo(0,0)}
function mk2(){const g=$('#grid');if(!mk2.d){g.innerHTML='<div class="sk"></div>'.repeat(3);mk2.d=1;setTimeout(mk2,500);return}
const q=$('#q').value.toLowerCase().split(/\s+/).filter(Boolean),c=$('#fc').value,a=$('#fa').value,s=$('#fs').value,k=$('#fk').value;
const r=all().filter(l=>(!c||l.m==c)&&(!k||l.c==k)).map(l=>({l,d:dist(l.loc,a),s:score(l,q,a)}));
r.sort(s=='price'?(x,y)=>x.l.pr-y.l.pr:s=='near'?(x,y)=>x.d-y.d:(x,y)=>y.s-x.s);
const n=Math.ceil(r.length/PS)||1;page=Math.min(page,n);
g.innerHTML=r.slice((page-1)*PS,page*PS).map(x=>card(x.l,x.s)).join('')||'<p class="mut">No listings match. Clear a filter or try another search.</p>';
$('#pg').innerHTML=n>1?Array.from({length:n},(_,i)=>`<button class="ib" data-p="${i+1}"${i+1==page?' aria-current="page"':''}>${i+1}</button>`).join(' '):''}
function sv(){$('#sg').innerHTML=favs().map(i=>all().find(l=>l.id==i)).filter(Boolean).map(l=>card(l)).join('')||'<p class="mut">Nothing saved yet. Tap the star on a listing in the <a href="#market">marketplace</a>.</p>'}
function dash2(){dash();$$('#stats h3').forEach(h=>{const t=h.textContent;cnt(h,parseFloat(t.replace(/[^\d.]/g,''))||0,t.startsWith('₹')?'₹':'',t.endsWith('kg')?' kg':'')});$('#rv').innerHTML=ls('bcr',[]).map(i=>all().find(l=>l.id==i)).filter(Boolean).map(l=>card(l)).join('')||'<p class="mut">Listings you open appear here.</p>'}
function det2(){const l=cur,m=M[l.m],tot=l.q*l.pr,kg=Math.round(l.q*m.k);ss('bcr',[l.id].concat(ls('bcr',[]).filter(x=>x!=l.id)).slice(0,4));
const P=[`<dl class="kv"><dt>Quantity</dt><dd>${l.q} ${m.u}</dd><dt>Price</dt><dd>${fmt(l.pr)} per ${m.u}, ${fmt(tot)} total</dd><dt>Location</dt><dd>${esc(l.loc)}</dd></dl>${l.d?`<p>${esc(l.d)}</p>`:''}`,`<p>${m.r.split(', ').map(x=>`<span class="chip">${x}</span>`).join('')}</p>`,`<p>Waste diverted: about ${kg.toLocaleString('en-IN')} kg.</p><p>If new material costs about twice as much (an assumption), buying this saves roughly ${fmt(tot)}.</p>`];
const z=l.img?`<img src="${l.img}" alt="">`:m.e;
$('#det').innerHTML=`<div class="two"><div class="thumb" id="zm" style="height:260px;cursor:zoom-in" data-tip="Click to zoom">${z}</div><div><h2 style="margin:0 0 8px">${esc(l.t)}</h2><p>${cond(l.c)} <span class="mut">${l.m} · ${esc(l.loc)}</span></p><div class="tabs" role="tablist">${['Overview','Reuse ideas','Eco and savings'].map((t,i)=>`<button class="ib" role="tab" data-t="${i}">${t}</button>`).join('')}</div><div id="tp"></div><p><button class="btn" id="ct">Contact seller</button> <button class="ib" id="fv">${favs().includes(l.id)?'★ Saved':'☆ Save'}</button> <button class="ib" id="cp" data-tip="Copy a summary">Copy details</button></p></div></div>`;
const tab=i=>{$('#tp').innerHTML=P[i];$$('.tabs button').forEach((b,j)=>{b.classList.toggle('on',i==j);b.setAttribute('aria-selected',i==j)})};tab(0);
$('.tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b)tab(+b.dataset.t)};
$('#zm').onclick=()=>md(`<div class="thumb" style="height:min(60vh,380px);font-size:120px">${l.img?`<img src="${l.img}" alt="" style="object-fit:contain">`:m.e}</div>`);
$('#fv').onclick=()=>{tf(l.id)};
$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(`${l.t}: ${l.q} ${m.u} at ${fmt(l.pr)}, ${l.loc}`);toast('Details copied')}catch(e){toast('Copy is blocked in this browser')}};
$('#ct').onclick=()=>{md('<h3>Contact seller</h3><label for="cm">Message</label><textarea id="cm" rows="3">Hi, is this still available?</textarea><p><button class="btn" id="sn">Send request</button></p>');$('#sn').onclick=()=>{$('#md').classList.remove('on');toast('Request noted. Real messaging arrives with the backend.')}}}
function tf(id){const a=favs();ss('bcf',a.includes(id)?a.filter(x=>x!=id):a.concat(id));route2(1)}
function ac(){const u=user(),b=$('#acb');
if(u){b.innerHTML=`<div class="c" style="max-width:420px"><h3>${esc(u.name)}</h3><p>${esc(u.email)}</p><p><button class="btn sm" id="so">Sign out</button></p></div>`;$('#so').onclick=()=>{try{localStorage.removeItem('bcu')}catch(e){}hdr();ac()};return}
b.innerHTML=`<form id="af" class="f" novalidate style="max-width:420px"><div class="w"><label for="an">Name</label><input id="an"></div><div class="w"><label for="ae">Email</label><input id="ae" type="email"></div><div class="w"><label for="ap">Password</label><div style="display:flex;gap:8px"><input id="ap" type="password" autocomplete="new-password"><button type="button" class="ib" id="pw">Show</button></div></div><div class="w"><div class="err" id="aer" role="alert"></div><button class="btn">Create profile</button><p class="mut" style="font-size:14px">Demo only: your password is not saved. Real accounts need the backend.</p></div></form>`;
$('#pw').onclick=()=>{const p=$('#ap'),s=p.type=='password';p.type=s?'text':'password';$('#pw').textContent=s?'Hide':'Show'};
$('#af').onsubmit=e=>{e.preventDefault();const n=$('#an').value.trim(),m=$('#ae').value.trim(),p=$('#ap').value,er=!n?'Enter your name.':!/^\S+@\S+\.\S+$/.test(m)?'Enter a valid email.':p.length<8?'Use a password of at least 8 characters.':'';if(er){$('#aer').textContent=er;return}ss('bcu',{name:n,email:m});hdr();toast('Profile created');location.hash='dashboard'}}
const gc=e=>{const f=e.target.closest('[data-f]');if(f){tf(f.dataset.f);return}const b=e.target.closest('[data-id]');if(b){cur=all().find(l=>l.id==b.dataset.id);location.hash='detail'}};
['#grid','#sg','#rv'].forEach(s=>$(s).onclick=gc);
addEventListener('keydown',e=>{if(e.key=='Escape')$('#md').classList.remove('on');if(e.key=='Enter'&&e.target.matches('.card'))e.target.click()});
$('#md').onclick=e=>{if(e.target.id=='md')e.target.classList.remove('on')};
$('#pg').onclick=e=>{const b=e.target.closest('[data-p]');if(b){page=+b.dataset.p;mk2()}};
$('#fa').value=ls('bca','Madhapur');
['#q','#fc','#fa','#fs','#fk'].forEach(s=>$(s).oninput=()=>{page=1;ss('bca',$('#fa').value);mk2()});
$('#dm').innerHTML=Object.entries(M).map(([n,m])=>`<a href="#market" data-cat="${n}">${m.e} ${n}</a>`).join('');
$('#dm').onclick=e=>{const a=e.target.closest('[data-cat]');if(a){$('#fc').value=a.dataset.cat;page=1;if(location.hash=='#market')mk2()}};
$('#hb').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#hb').setAttribute('aria-expanded',o)};
$('#th').onclick=()=>{const r=document.documentElement,d=(r.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))=='dark';r.dataset.theme=d?'light':'dark';ss('bct',r.dataset.theme)};
const th=ls('bct',null);if(th)document.documentElement.dataset.theme=th;
$('#mp').onclick=()=>$('#matgrid').scrollBy({left:-260,behavior:'smooth'});$('#mn').onclick=()=>$('#matgrid').scrollBy({left:260,behavior:'smooth'});
const dz=$('.drop');['dragover','drop'].forEach(n=>dz.addEventListener(n,e=>{e.preventDefault();if(n=='drop'&&e.dataTransfer.files.length){$('#file').files=e.dataTransfer.files;$('#file').onchange({target:$('#file')})}}));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}));
$$('#v-home h2,#v-home .c,#v-home .steps li').forEach(e=>{e.classList.add('rv');io.observe(e)});
addEventListener('scroll',()=>{$('#top').style.display=scrollY>400?'block':'none';const h=$('.hero h1');if(h&&scrollY<600)h.style.transform=`translateY(${scrollY*.12}px)`},{passive:true});
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('storage',e=>{if(['bc','bcf'].includes(e.key)){route2(1);toast('Updated from another open tab')}});
addEventListener('hashchange',()=>route2());
addEventListener('load',()=>setTimeout(()=>$('#load').classList.add('x'),600));
hdr();route2(1);
