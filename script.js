/* ---------- LOGIN GATE ---------- */
(function () {
  'use strict';
  var USER_KEY = 'bunkmate.users';
  var SESSION_KEY = 'bunkmate.session';

  function getUsers() { try { return JSON.parse(localStorage.getItem(USER_KEY)) || {}; } catch (e) { return {}; } }
  function saveUsers(u) { localStorage.setItem(USER_KEY, JSON.stringify(u)); }

  function showLogin(done) {
    var ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;background:#17152D;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Inter,sans-serif;';
    ov.innerHTML =
      '<div style="background:#282044;border:1px solid rgba(196,181,253,.14);border-radius:16px;padding:32px;max-width:420px;width:100%;color:#F8FAFC;">' +
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">' +
          '<div style="width:36px;height:36px;border-radius:10px;background:#8B5CF6;display:grid;place-items:center;font-weight:700;color:#fff;">B</div>' +
          '<h1 style="font-size:22px;margin:0;">BunkMate</h1>' +
        '</div>' +
        '<p style="color:#A7A2BD;margin:0 0 22px;font-size:13px;">Attend Smart. Bunk Safe.</p>' +
        '<div style="display:flex;gap:8px;margin-bottom:20px;">' +
          '<button id="tabL" style="flex:1;padding:10px;border-radius:10px;border:0;font-weight:600;cursor:pointer;font-family:inherit;">Login</button>' +
          '<button id="tabR" style="flex:1;padding:10px;border-radius:10px;font-weight:600;cursor:pointer;font-family:inherit;">Register</button>' +
        '</div>' +
        '<input id="liU" placeholder="Username" style="width:100%;box-sizing:border-box;padding:11px 14px;background:#1F1A38;border:1px solid rgba(196,181,253,.14);border-radius:10px;color:#F8FAFC;margin-bottom:12px;font-family:inherit;font-size:14px;">' +
        '<input id="liP" type="password" placeholder="Password" style="width:100%;box-sizing:border-box;padding:11px 14px;background:#1F1A38;border:1px solid rgba(196,181,253,.14);border-radius:10px;color:#F8FAFC;margin-bottom:10px;font-family:inherit;font-size:14px;">' +
        '<label style="display:flex;align-items:center;gap:8px;color:#A7A2BD;font-size:13px;margin-bottom:12px;cursor:pointer;"><input type="checkbox" id="liSh" style="width:auto;padding:0;margin:0;"> Show password</label>' +
        '<div id="liE" style="color:#F87171;font-size:13px;margin-bottom:12px;min-height:18px;"></div>' +
        '<button id="liS" style="width:100%;padding:12px;background:#8B5CF6;color:#fff;border:0;border-radius:10px;font-weight:600;cursor:pointer;font-family:inherit;font-size:14px;"></button>' +
      '</div>';
    document.body.appendChild(ov);

    var mode = 'login';
    function setMode(m) {
      mode = m;
      var l = document.getElementById('tabL'), r = document.getElementById('tabR'), s = document.getElementById('liS');
      l.style.background = m === 'login' ? '#8B5CF6' : 'transparent';
      l.style.color = m === 'login' ? '#fff' : '#A7A2BD';
      l.style.border = m === 'login' ? '0' : '1px solid rgba(196,181,253,.14)';
      r.style.background = m === 'register' ? '#8B5CF6' : 'transparent';
      r.style.color = m === 'register' ? '#fff' : '#A7A2BD';
      r.style.border = m === 'register' ? '0' : '1px solid rgba(196,181,253,.14)';
      s.textContent = m === 'login' ? 'Login' : 'Create Account';
      document.getElementById('liE').textContent = '';
    }
    document.getElementById('tabL').onclick = function () { setMode('login'); };
    document.getElementById('tabR').onclick = function () { setMode('register'); };

    function submit() {
      var u = document.getElementById('liU').value.trim();
      var p = document.getElementById('liP').value;
      var e = document.getElementById('liE');
      if (u.length < 2) { e.textContent = 'Username must be at least 2 characters.'; return; }
      if (p.length < 3) { e.textContent = 'Password must be at least 3 characters.'; return; }
      var users = getUsers();
      if (mode === 'register') {
        if (users[u]) { e.textContent = 'Username already taken.'; return; }
        users[u] = p; saveUsers(users);
        sessionStorage.setItem(SESSION_KEY, u);
        ov.remove(); done(u);
      } else {
        if (!users[u] || users[u] !== p) { e.textContent = 'Invalid username or password.'; return; }
        sessionStorage.setItem(SESSION_KEY, u);
        ov.remove(); done(u);
      }
    }
    document.getElementById('liS').onclick = submit;
    document.getElementById('liP').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') submit(); });
    document.getElementById('liSh').onchange = function () { document.getElementById('liP').type = this.checked ? 'text' : 'password'; };
    setMode('login');
  }

  /* Check session IMMEDIATELY, before the app script runs */
  var existingUser = sessionStorage.getItem(SESSION_KEY);
  if (existingUser) {
    window.__BUNKMATE_USER = existingUser;
  } else {
    showLogin(function () { location.reload(); });
  }
})();

/* ======================= MAIN APP ======================= */
(function(){
'use strict';

/* ======================= THEME ======================= */
const THEME_KEY='bunkmate.theme';
function applyTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  try{localStorage.setItem(THEME_KEY,t);}catch(e){}
  $$('.theme[data-theme]').forEach(b=>b.classList.toggle('on',b.dataset.theme===t));
}
/* ======================= CALCULATION CORE ======================= */
/* CALC-START */
const EPS=1e-9;
const pct=(a,c)=>c>0?(a/c)*100:null;
const meets=(a,c,t)=>100*a>=t*c-EPS;
const safeBunks=(a,c,t)=>{const n=100*a-t*c;return n<0?0:Math.floor(n/t+EPS);};
const recoveryNeeded=(a,c,t)=>{const n=t*c-100*a;if(n<=0)return 0;if(t>=100)return Infinity;return Math.ceil(n/(100-t)-EPS);};
/* CALC-END */

/* ======================= STATE & STORAGE ======================= */
const KEY='bunkmate.v1.'+(window.__BUNKMATE_USER||'guest');
const SAMPLE=[['Mathematics',34,40,75,2],['Physics',25,35,75,0],['Programming',38,42,80,0],['Chemistry',23,30,75,1],['English',22,25,75,0]];
const uid=()=>'s'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const defaults=()=>({
  subjects:SAMPLE.map(([name,attended,conducted,target,cancelled])=>({id:uid(),name,attended,conducted,target,cancelled})),
  settings:{name:'Student',semester:'Semester 1 · 2026–27',defaultTarget:75}
});
const isInt=v=>Number.isInteger(v)&&v>=0;
function validData(d){
  if(!d||!Array.isArray(d.subjects)||!d.settings) return false;
  const st=d.settings;
  if(typeof st.name!=='string'||typeof st.semester!=='string'||typeof st.defaultTarget!=='number') return false;
  return d.subjects.every(s=>s&&typeof s.id==='string'&&typeof s.name==='string'&&isInt(s.attended)&&isInt(s.conducted)&&isInt(s.cancelled)&&s.attended<=s.conducted&&typeof s.target==='number'&&s.target>0&&s.target<=100);
}
let storageOK=true;
function load(){
  try{const raw=localStorage.getItem(KEY);if(raw){const d=JSON.parse(raw);if(validData(d))return d;}}catch(e){storageOK=false;}
  return defaults();
}
function save(){
  let ok;
  try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true;ok=true;}catch(e){storageOK=false;ok=false;}
  try{afterSave();}catch(e){}
  return ok;
}
let state=load();
const ui={selected:state.subjects[0]?state.subjects[0].id:null,page:'dashboard',manageOpen:false,manageMode:'edit',last:null,simMode:'attend',recT:'75',pendingFocus:null};

/* ======================= HELPERS ======================= */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TONE={success:'var(--success)',warning:'var(--warning)',danger:'var(--danger)',muted:'var(--muted)'};
const ICON={success:'check-circle-2',warning:'alert-circle',danger:'triangle-alert',muted:'info'};
const fmtPct=(p,d=2)=>{
  if(p===null||p===undefined) return '—';
  let s=p.toFixed(d);
  if(p<100&&Number(s)>=100) s=(100-Math.pow(10,-d)).toFixed(d);
  return s+'%';
};
const fmtT=t=>(+Number(t).toFixed(2))+'%';
const pl=(n,one,many)=>n+' '+(n===1?one:many);
const NO_DATA='No classes recorded yet.';
const sel=()=>state.subjects.find(s=>s.id===ui.selected)||null;
const icon=n=>`<i data-lucide="${n}"></i>`;
function refreshIcons(){ if(window.lucide&&lucide.createIcons) lucide.createIcons(); }

function statusOf(s){
  const p=pct(s.attended,s.conducted);
  if(p===null) return {key:'none',label:'No classes yet',cls:'muted'};
  if(!meets(s.attended,s.conducted,s.target)) return {key:'danger',label:'Below target',cls:'danger'};
  if(p<s.target+5) return {key:'warning',label:'Borderline',cls:'warning'};
  return {key:'safe',label:'On track',cls:'success'};
}
function totals(){
  const a=state.subjects.reduce((n,s)=>n+s.attended,0);
  const c=state.subjects.reduce((n,s)=>n+s.conducted,0);
  const x=state.subjects.reduce((n,s)=>n+s.cancelled,0);
  return {a,c,x,pct:pct(a,c)}; // total attended / total conducted, never an average of percentages
}
function overallTone(p){
  const t=state.settings.defaultTarget;
  if(p===null) return 'muted';
  if(p<t) return 'danger';
  return p<t+5?'warning':'success';
}
function badge(st){ return `<span class="badge ${st.cls}">${esc(st.label)}</span>`; }

function toast(msg,type='success'){
  const el=document.createElement('div');
  el.className='toast '+type;
  el.innerHTML=`${icon(ICON[type]||'info')}<span>${esc(msg)}</span>`;
  $('#toasts').appendChild(el); refreshIcons();
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),260);},3400);
}
function showErr(el,msg){ el.innerHTML=`${icon('triangle-alert')}<span>${esc(msg)}</span>`; el.hidden=false; refreshIcons(); }
function hideErr(el){ el.hidden=true; el.innerHTML=''; }

/* strict parsers: reject negatives, decimals, blanks, junk */
function parseCount(raw,label){
  const v=String(raw).trim();
  if(v==='') return {err:`${label} is required.`};
  if(/^-/.test(v)) return {err:`${label} can't be negative.`};
  if(!/^\d+$/.test(v)) return {err:`${label} must be a whole number (0, 1, 2…).`};
  const n=Number(v);
  if(n>100000) return {err:`${label} is too large.`};
  return {v:n};
}
function parseTarget(raw,label='Target'){
  const v=String(raw).trim();
  if(v==='') return {err:`${label} is required.`};
  if(/^-/.test(v)) return {err:`${label} can't be negative.`};
  if(!/^\d+(\.\d+)?$/.test(v)) return {err:`${label} must be a number between 1 and 100.`};
  const n=Number(v);
  if(n<=0||n>100) return {err:`${label} must be between 1 and 100.`};
  return {v:n};
}

/* ======================= REUSABLE VISUALS ======================= */
function ring(p,size,stroke,tone,sub){
  const r=(size-stroke)/2, c=size/2, v=p===null?0:Math.min(100,Math.max(0,p));
  const center=p===null
    ?`<span>${NO_DATA}</span>`
    :`<b style="font-size:${Math.round(size*0.17)}px">${fmtPct(p)}</b><span>${sub}</span>`;
  return `<div class="ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${p===null?NO_DATA:fmtPct(p)}">
      <circle cx="${c}" cy="${c}" r="${r}" fill="none" style="stroke:var(--track)" stroke-width="${stroke}"/>
      ${v>0?`<circle class="ring-fill" cx="${c}" cy="${c}" r="${r}" fill="none" style="stroke:${TONE[tone]}" stroke-width="${stroke}" stroke-linecap="round" pathLength="100" stroke-dasharray="${v} 100" transform="rotate(-90 ${c} ${c})"/>`:''}
    </svg><div class="ring-center">${center}</div></div>`;
}
function bar(p,target,tone){
  return `<div class="bar" role="img" aria-label="${p===null?NO_DATA:fmtPct(p)}${target!=null?', required '+fmtT(target):''}"><div class="fill" style="width:${p===null?0:Math.min(100,p)}%;background:${TONE[tone]}"></div>${target!=null?`<span class="tick" style="left:${target}%"></span>`:''}</div>`;
}
function columns(items,h=200,cls=''){
  return `<div class="cols ${cls}" style="--h:${h}px">`+items.map(i=>`
    <div class="col"><div class="col-val" style="color:${TONE[i.tone]}">${i.pct===null?'—':fmtPct(i.pct,1)}</div>
    <div class="col-track"><div class="col-fill" style="height:${i.pct===null?0:Math.min(100,i.pct)}%;background:${TONE[i.tone]}"></div>${i.target!=null?`<div class="col-target" style="bottom:${i.target}%" title="Required ${fmtT(i.target)}"></div>`:''}</div>
    <div class="col-label" title="${esc(i.label)}">${esc(i.label)}</div></div>`).join('')+`</div>`;
}
function hBars(items){
  return items.map(i=>`<div class="hb"><div class="hb-top"><span class="hb-name">${esc(i.label)}</span><b style="color:${TONE[i.tone]}">${fmtPct(i.pct)}</b></div>${bar(i.pct,i.target,i.tone)}</div>`).join('');
}
function emptyHTML(btn){
  return `<div class="empty"><div class="ti">${icon('book-open')}</div><h3>No subjects yet</h3><p>Add your first subject to start tracking attendance, safe bunks and recovery.</p>${btn?`<button class="btn primary" data-open-manage type="button">${icon('plus')}Add your first subject</button>`:''}</div>`;
}

/* ======================= NAVIGATION ======================= */
const PAGES=['dashboard','hub','simulator','reports','cancelled','settings'];
function showPage(name){
  if(!PAGES.includes(name)) name='dashboard';
  ui.page=name;
  $$('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+name));
  $$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.nav===name));
  document.body.classList.remove('nav-open');
  if(name==='settings') fillSettings();
  window.scrollTo({top:0});
  if(ui.pendingFocus){
    const f=ui.pendingFocus; ui.pendingFocus=null;
    setTimeout(()=>{const el=document.getElementById(f);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});},60);
  }
}
function goto(name,focus){
  ui.pendingFocus=focus||null;
  if(location.hash==='#'+name) showPage(name); else location.hash=name;
}
window.addEventListener('hashchange',()=>showPage(location.hash.slice(1)));

/* ======================= RENDER: TOP BAR ======================= */
function renderTop(){
  const n=state.settings.name.trim();
  $('#welcomeMsg').textContent='Welcome back'+(n?', '+n:'');
  $('#semLabel').textContent=state.settings.semester||'Semester';
}

/* ======================= RENDER: DASHBOARD ======================= */
function renderDashboard(){
  const el=$('#dashBody'), S=state.subjects;
  if(!S.length){ el.innerHTML=emptyHTML(true); return; }
  const T=totals(), tgt=state.settings.defaultTarget;
  const rows=S.map(s=>({s,p:pct(s.attended,s.conducted),st:statusOf(s),b:s.conducted>0?safeBunks(s.attended,s.conducted,s.target):0}));
  const below=rows.filter(r=>r.st.key==='danger');
  const onTrack=rows.filter(r=>r.st.key==='safe').length, border=rows.filter(r=>r.st.key==='warning').length;
  const bunkTotal=rows.reduce((n,r)=>n+r.b,'0'|0);
  const withBunks=rows.filter(r=>r.b>0).length;
  const oTone=overallTone(T.pct);
  const seg=(n,tone)=>n>0?`<span class="f" style="flex:${n};background:${TONE[tone]}"></span>`:'';

  const cards=`<div class="grid g-4">
    <div class="card sum"><div class="sum-top"><span class="sum-label">Overall attendance</span><span class="ti ${oTone==='muted'?'':oTone}">${icon('percent')}</span></div>
      <div class="sum-val" style="color:${TONE[oTone]}">${T.pct===null?'—':fmtPct(T.pct)}</div>
      <div class="sum-sub">${T.pct===null?NO_DATA:`${T.a} of ${T.c} classes attended`}</div>
      <div class="ind"><span class="f" style="flex:${T.pct||0};background:${TONE[oTone]}"></span><span style="flex:${100-(T.pct||0)}"></span></div></div>
    <div class="card sum"><div class="sum-top"><span class="sum-label">Total subjects</span><span class="ti">${icon('book-open')}</span></div>
      <div class="sum-val">${S.length}</div>
      <div class="sum-sub">${onTrack} on track · ${border} borderline · ${below.length} below</div>
      <div class="ind">${seg(onTrack,'success')}${seg(border,'warning')}${seg(below.length,'danger')}${rows.some(r=>r.st.key==='none')?seg(rows.filter(r=>r.st.key==='none').length,'muted'):''}</div></div>
    <div class="card sum"><div class="sum-top"><span class="sum-label">Safe bunks available</span><span class="ti success">${icon('shield-check')}</span></div>
      <div class="sum-val c-success">${bunkTotal}</div>
      <div class="sum-sub">Across ${pl(withBunks,'subject','subjects')} that can spare a class</div>
      <div class="ind"><span class="f" style="flex:${withBunks};background:var(--success)"></span><span style="flex:${S.length-withBunks}"></span></div></div>
    <div class="card sum"><div class="sum-top"><span class="sum-label">Below required</span><span class="ti ${below.length?'danger':'success'}">${icon(below.length?'triangle-alert':'check-circle-2')}</span></div>
      <div class="sum-val ${below.length?'c-danger':'c-success'}">${below.length}</div>
      <div class="sum-sub">${below.length?'Subjects that need attention':'Every subject meets its target'}</div>
      <div class="ind"><span class="f" style="flex:${below.length};background:var(--danger)"></span><span style="flex:${S.length-below.length}"></span></div></div>
  </div>`;

  const quick=`<div class="quick" style="margin:18px 0">
    <button class="qa" data-go="hub" data-focus="card-record" type="button"><span class="ti success">${icon('clipboard-check')}</span><span>Record Attendance<small>Present, absent or cancelled</small></span></button>
    <button class="qa" data-go="hub" data-focus="card-bunk" type="button"><span class="ti">${icon('shield-check')}</span><span>Calculate Safe Bunks<small>How many can you miss?</small></span></button>
    <button class="qa" data-go="hub" data-focus="card-recovery" type="button"><span class="ti warning">${icon('trending-up')}</span><span>Calculate Recovery<small>Classes needed to catch up</small></span></button>
    <button class="qa" data-go="simulator" type="button"><span class="ti">${icon('flask-conical')}</span><span>Open Simulator<small>Predict your future</small></span></button>
  </div>`;

  const diff=T.pct===null?null:T.pct-tgt;
  const ringCard=`<div class="card ring-card"><div class="card-title" style="align-self:flex-start;margin:0"><span class="ti">${icon('pie-chart')}</span>Overall attendance</div>
    ${ring(T.pct,188,15,oTone,'overall')}
    <div class="tri"><div class="stat"><span>Attended</span><b>${T.a}</b></div><div class="stat"><span>Conducted</span><b>${T.c}</b></div><div class="stat"><span>Cancelled</span><b>${T.x}</b></div></div>
    <p class="small muted" style="text-align:center">${diff===null?NO_DATA:`${Math.abs(diff).toFixed(2)} points ${diff>=0?'above':'below'} your ${fmtT(tgt)} target`}</p></div>`;

  const shown=viewRows(rows);
  const subj=`<div class="card"><div class="card-head"><div class="card-title"><span class="ti">${icon('list-checks')}</span>Subject-wise attendance</div></div>
    ${shown.length?shown.map(r=>`<div class="srow"><div class="srow-top"><div class="srow-name"><button class="pin ${r.s.pinned?'on':''}" data-pin="${esc(r.s.id)}" type="button" aria-label="${r.s.pinned?'Unpin':'Pin'} ${esc(r.s.name)}" title="${r.s.pinned?'Unpin':'Pin to top'}">${icon('star')}</button><span>${esc(r.s.name)}</span>${badge(r.st)}</div><b style="color:${TONE[r.st.cls]}">${fmtPct(r.p)}</b></div>
      ${bar(r.p,r.s.target,r.st.cls)}
      <div class="srow-foot"><span>Required ${fmtT(r.s.target)}</span><span>${r.p===null?NO_DATA:`${r.s.attended} / ${r.s.conducted} classes`}</span></div></div>`).join(''):'<p class="small muted">No subjects match your search or filter.</p>'}</div>`;

  const chart=`<div class="card"><div class="card-title"><span class="ti">${icon('bar-chart-3')}</span>Attendance overview</div>
    ${columns(rows.map(r=>({label:r.s.name,pct:r.p,target:r.s.target,tone:r.st.cls})),200)}
    <div class="legend"><span><i style="background:var(--success)"></i>On track</span><span><i style="background:var(--warning)"></i>Borderline</span><span><i style="background:var(--danger)"></i>Below target</span><span><i class="dash"></i>Required</span></div></div>`;

  const attn=`<div class="card"><div class="card-title"><span class="ti ${below.length?'danger':'success'}">${icon(below.length?'triangle-alert':'check-circle-2')}</span>Attention required</div>
    ${below.length?below.map(r=>{const need=recoveryNeeded(r.s.attended,r.s.conducted,r.s.target);return `<div class="warn-item"><span class="ti">${icon('triangle-alert')}</span><div><b>${esc(r.s.name)}</b><p><span class="c-danger" style="font-weight:600">${fmtPct(r.p)}</span> now · target ${fmtT(r.s.target)}</p><p>${isFinite(need)?`Attend the next ${pl(need,'class','classes')} to recover.`:'Target can no longer be reached.'}</p></div></div>`}).join('')
    :`<div class="ok-box"><span class="ti success">${icon('check-circle-2')}</span><div><b>You're all clear</b><p class="small muted">Every subject is at or above its required attendance.</p></div></div>`}</div>`;

  el.innerHTML=cards+quick+`<div class="grid g-1-2" style="margin-bottom:18px">${ringCard}${subj}</div><div class="grid g-2-1">${chart}${attn}</div>`;
}

/* ======================= RENDER: HUB ======================= */
function ensureSelected(){
  if(!state.subjects.find(s=>s.id===ui.selected)) ui.selected=state.subjects[0]?state.subjects[0].id:null;
}
function fillSelects(){
  ensureSelected();
  $$('select.subj-select').forEach(sl=>{
    sl.innerHTML=state.subjects.map(s=>`<option value="${s.id}">${esc(s.name)} — ${fmtPct(pct(s.attended,s.conducted),1)==='—'?'no data':fmtPct(pct(s.attended,s.conducted),1)}</option>`).join('');
    if(ui.selected) sl.value=ui.selected;
  });
}
function renderHub(){
  const has=state.subjects.length>0, s=sel();
  $('#hubEmpty').hidden=has; $('#subjectPanel').hidden=!has; $('#hubBody').hidden=!has;
  if(!has){ $('#hubEmpty').innerHTML=emptyHTML(false); ui.manageOpen=true; ui.manageMode='new'; }
  $('#card-manage').hidden=!ui.manageOpen;
  $('#manageToggle').querySelector('span').textContent=ui.manageOpen?'Hide editor':'Add / edit subjects';
  if(!has||!s) return;
  const p=pct(s.attended,s.conducted), st=statusOf(s);

  $('#subjectInfo').innerHTML=`
    <div class="stat"><span>Current attendance</span><b style="color:${TONE[st.cls]}">${fmtPct(p)}</b></div>
    <div class="stat"><span>Required</span><b>${fmtT(s.target)}</b></div>
    <div class="stat"><span>Classes attended</span><b>${s.attended}</b></div>
    <div class="stat"><span>Classes conducted</span><b>${s.conducted}</b></div>
    <div class="stat"><span>Cancelled</span><b>${s.cancelled}</b></div>`;

  const gap=p===null?null:p-s.target;
  $('#currentCalc').innerHTML=`
    <div style="display:flex;gap:22px;align-items:center;flex-wrap:wrap;justify-content:center">
      ${ring(p,150,13,st.cls,'attendance')}
      <div class="statgrid" style="flex:1;min-width:200px;grid-template-columns:1fr 1fr">
        <div class="stat"><span>Attended</span><b>${s.attended}</b></div>
        <div class="stat"><span>Conducted</span><b>${s.conducted}</b></div>
        <div class="stat"><span>Required</span><b>${fmtT(s.target)}</b></div>
        <div class="stat"><span>Status</span><b style="font-size:14px">${badge(st)}</b></div>
      </div></div>
    <div style="margin-top:20px">${bar(p,s.target,st.cls)}
      <div class="srow-foot"><span>0%</span><span>${gap===null?NO_DATA:`${Math.abs(gap).toFixed(2)} points ${gap>=0?'above':'below'} target`}</span><span>100%</span></div></div>`;

  renderRecordResult();
}
function renderRecordResult(){
  const el=$('#recordResult'), l=ui.last;
  if(!l||l.id!==ui.selected){ el.hidden=true; el.innerHTML=''; return; }
  const s=sel(), b=l.before, a=l.after;
  const names={present:'Present',absent:'Absent',cancelled:'Cancelled'};
  const tone={present:'success',absent:'danger',cancelled:'warning'}[l.type];
  const chg=(x,y)=>x!==y?'chg':'';
  el.hidden=false;
  el.innerHTML=`<div class="confirm"><div class="confirm-head"><b><span class="c-${tone}">${icon(ICON[tone])}</span>Recorded ${names[l.type]} · ${esc(s.name)}</b>
    <button class="btn ghost sm" data-undo type="button">${icon('undo-2')}Undo</button></div>
    <div>${l.type==='cancelled'
      ?`Attendance is unchanged at <b>${fmtPct(pct(a.attended,a.conducted))}</b>. Cancelled classes don't count.`
      :`Attendance <b>${fmtPct(pct(b.attended,b.conducted))}</b> → <b class="c-${tone}">${fmtPct(pct(a.attended,a.conducted))}</b>`}</div>
    <div class="delta-row">
      <div class="${chg(b.attended,a.attended)}">Attended<b>${b.attended} → ${a.attended}</b></div>
      <div class="${chg(b.conducted,a.conducted)}">Conducted<b>${b.conducted} → ${a.conducted}</b></div>
      <div class="${chg(b.cancelled,a.cancelled)}">Cancelled<b>${b.cancelled} → ${a.cancelled}</b></div></div></div>`;
  refreshIcons();
}

function clearCalcResults(){
  ['#bunkResult','#recoverResult'].forEach(id=>{const e=$(id);e.hidden=true;e.innerHTML='';});
  hideErr($('#bunkErr')); hideErr($('#recErr'));
}
function syncTargets(){
  const s=sel(); if(!s) return;
  $('#bunkTarget').value=+s.target.toFixed(2);
  setRecT([75,80,85,90].includes(s.target)?String(s.target):'custom');
  if(![75,80,85,90].includes(s.target)) $('#recCustom').value=+s.target.toFixed(2);
}
function setRecT(t){
  ui.recT=t;
  $$('#recChips .chip').forEach(c=>c.classList.toggle('on',c.dataset.t===t));
  $('#recCustomWrap').hidden=t!=='custom';
}

/* record */
function record(type){
  const s=sel(); if(!s) return;
  const before={attended:s.attended,conducted:s.conducted,cancelled:s.cancelled};
  if(type==='present'){s.attended++;s.conducted++;}
  else if(type==='absent'){s.conducted++;}
  else {s.cancelled++;}   // cancelled never touches attended or conducted
  save();
  ui.last={id:s.id,type,before,after:{attended:s.attended,conducted:s.conducted,cancelled:s.cancelled}};
  clearCalcResults(); render();
  const p=pct(s.attended,s.conducted);
  if(type==='present') toast(`Present recorded for ${s.name}. Now at ${fmtPct(p)}.`,'success');
  else if(type==='absent'){
    if(!meets(s.attended,s.conducted,s.target)) toast(`Absent recorded. ${s.name} is now below ${fmtT(s.target)} (${fmtPct(p)}).`,'danger');
    else toast(`Absent recorded for ${s.name}. Now at ${fmtPct(p)}.`,'warning');
  } else toast(`Cancelled class logged for ${s.name}. Attendance unchanged.`,'warning');
}
function undo(){
  const l=ui.last, s=sel(); if(!l||!s||l.id!==s.id) return;
  Object.assign(s,l.before); ui.last=null; save(); clearCalcResults(); render(); toast('Last entry undone.','success');
}

/* safe bunk */
function runBunk(){
  const s=sel(), err=$('#bunkErr'), out=$('#bunkResult');
  if(!s) return;
  hideErr(err); out.hidden=true;
  const t=parseTarget($('#bunkTarget').value,'Target attendance');
  if(t.err){ showErr(err,t.err); return; }
  const T=t.v;
  let cls,big,unit='',msg,detail='';
  if(s.conducted===0){
    cls='muted'; big='—'; msg=NO_DATA;
  } else {
    const p=pct(s.attended,s.conducted);
    if(!meets(s.attended,s.conducted,T)){
      cls='danger'; big='0'; unit='classes';
      const r=recoveryNeeded(s.attended,s.conducted,T);
      msg=`You're already below ${fmtT(T)} in ${esc(s.name)} (${fmtPct(p)}). You can't safely bunk any class right now.`;
      detail=isFinite(r)?`Attend the next ${pl(r,'class','classes')} in a row to get back to ${fmtT(T)}.`:`A ${fmtT(T)} target can't be reached again after a missed class.`;
    } else {
      const n=safeBunks(s.attended,s.conducted,T);
      if(n===0){
        cls='warning'; big='0'; unit='classes';
        msg=`You're at ${fmtPct(p)}, above ${fmtT(T)}, but there's no room to skip in ${esc(s.name)}.`;
        detail=`Missing the next class would drop you to ${fmtPct(pct(s.attended,s.conducted+1))}.`;
      } else {
        cls='success'; big=String(n); unit=n===1?'class':'classes';
        msg=`You can safely bunk ${n} more ${n===1?'class':'classes'} while maintaining at least ${fmtT(T)} attendance.`;
        detail=`Missing all ${n} leaves you at ${fmtPct(pct(s.attended,s.conducted+n))}. One more would drop you to ${fmtPct(pct(s.attended,s.conducted+n+1))}.`;
      }
    }
  }
  out.className='result '+cls;
  out.innerHTML=`<div class="result-top"><span class="result-big">${big}</span><span class="result-unit">${unit}</span></div><p>${msg}</p>${detail?`<p class="detail">${detail}</p>`:''}`;
  out.hidden=false;
}

/* recovery */
function runRecovery(){
  const s=sel(), err=$('#recErr'), out=$('#recoverResult');
  if(!s) return;
  hideErr(err); out.hidden=true;
  const raw=ui.recT==='custom'?$('#recCustom').value:ui.recT;
  const t=parseTarget(raw,'Target attendance');
  if(t.err){ showErr(err,t.err); return; }
  const T=t.v;
  let cls,big,unit='',msg,detail='';
  if(s.conducted===0){ cls='muted'; big='—'; msg=NO_DATA; }
  else if(meets(s.attended,s.conducted,T)){
    cls='success'; big='0'; unit='classes';
    msg=`No recovery needed. ${esc(s.name)} is already at ${fmtPct(pct(s.attended,s.conducted))}, which meets ${fmtT(T)}.`;
  } else {
    const r=recoveryNeeded(s.attended,s.conducted,T);
    if(!isFinite(r)){
      cls='danger'; big='—'; msg=`A ${fmtT(T)} target can't be reached again once a class has been missed.`;
      detail='Pick a target below 100%.';
    } else {
      cls='warning'; big=String(r); unit=r===1?'class in a row':'classes in a row';
      msg=`Attend the next ${pl(r,'class','classes')} in a row to reach at least ${fmtT(T)} in ${esc(s.name)}.`;
      detail=`Attendance goes from ${fmtPct(pct(s.attended,s.conducted))} (${s.attended}/${s.conducted}) to ${fmtPct(pct(s.attended+r,s.conducted+r))} (${s.attended+r}/${s.conducted+r}). This assumes you attend every one of those classes.`;
    }
  }
  out.className='result '+cls;
  out.innerHTML=`<div class="result-top"><span class="result-big">${big}</span><span class="result-unit">${unit}</span></div><p>${msg}</p>${detail?`<p class="detail">${detail}</p>`:''}`;
  out.hidden=false;
}

/* manage subjects */
function fillManage(){
  const isNew=ui.manageMode==='new'||!sel(), s=sel();
  $('#manageTitle').textContent=isNew?'Add a new subject':'Edit '+s.name;
  $('#mSave span').textContent=isNew?'Add subject':'Save changes';
  $('#mDelete').hidden=isNew;
  $('#mNew').hidden=isNew;
  hideErr($('#mErr'));
  if(isNew){
    $('#mName').value=''; $('#mTarget').value=+state.settings.defaultTarget.toFixed(2);
    $('#mAtt').value='0'; $('#mCon').value='0'; $('#mCan').value='0';
  } else {
    $('#mName').value=s.name; $('#mTarget').value=+s.target.toFixed(2);
    $('#mAtt').value=s.attended; $('#mCon').value=s.conducted; $('#mCan').value=s.cancelled;
  }
}
function openManage(mode){
  ui.manageOpen=true; ui.manageMode=mode; renderHub(); fillManage(); refreshIcons();
}
function saveManage(){
  const err=$('#mErr'); hideErr(err);
  const name=$('#mName').value.trim().replace(/\s+/g,' ');
  if(!name){ showErr(err,'Subject name is required.'); return; }
  const isNew=ui.manageMode==='new'||!sel();
  const dup=state.subjects.some(x=>x.name.toLowerCase()===name.toLowerCase()&&(isNew||x.id!==ui.selected));
  if(dup){ showErr(err,'A subject with this name already exists.'); return; }
  const t=parseTarget($('#mTarget').value,'Required attendance'); if(t.err){ showErr(err,t.err); return; }
  const a=parseCount($('#mAtt').value,'Classes attended'); if(a.err){ showErr(err,a.err); return; }
  const c=parseCount($('#mCon').value,'Classes conducted'); if(c.err){ showErr(err,c.err); return; }
  const x=parseCount($('#mCan').value,'Classes cancelled'); if(x.err){ showErr(err,x.err); return; }
  if(a.v>c.v){ showErr(err,"Attended classes can't be more than conducted classes."); return; }
  if(isNew){
    const ns={id:uid(),name,target:t.v,attended:a.v,conducted:c.v,cancelled:x.v};
    state.subjects.push(ns); ui.selected=ns.id; ui.manageMode='edit';
    toast(`${name} added.`,'success');
  } else {
    Object.assign(sel(),{name,target:t.v,attended:a.v,conducted:c.v,cancelled:x.v});
    toast(`${name} updated.`,'success');
  }
  ui.last=null; save(); clearCalcResults(); render(); fillManage(); syncTargets(); refreshIcons();
}
function deleteSubject(){
  const s=sel(); if(!s) return;
  if(!confirm(`Delete "${s.name}" and all its records? This can't be undone.`)) return;
  state.subjects=state.subjects.filter(x=>x.id!==s.id);
  ui.selected=state.subjects[0]?state.subjects[0].id:null; ui.last=null;
  ui.manageMode=state.subjects.length?'edit':'new';
  save(); clearCalcResults(); render(); fillManage(); syncTargets();
  toast(`${s.name} deleted.`,'warning');
}

/* ======================= RENDER: SIMULATOR ======================= */
function renderSim(){
  const has=state.subjects.length>0;
  $('#simEmpty').hidden=has; $('#simBody').hidden=!has;
  if(!has){ $('#simEmpty').innerHTML=emptyHTML(true); return; }
  $$('#scnRow .scn').forEach(b=>b.classList.toggle('on',b.dataset.mode===ui.simMode));
  $('#simAttend').disabled=ui.simMode==='miss';
  $('#simMiss').disabled=ui.simMode==='attend';
  runSim();
}
function runSim(){
  const s=sel(); if(!s) return;
  const err=$('#simErr'), out=$('#simResult'); hideErr(err);
  let N=0,M=0;
  if(ui.simMode!=='miss'){ const r=parseCount($('#simAttend').value,'Classes you will attend'); if(r.err){ showErr(err,r.err); out.innerHTML=`<div class="verdict muted">${icon('info')}<span>Fix the highlighted input to see a prediction.</span></div>`; refreshIcons(); return; } N=r.v; }
  if(ui.simMode!=='attend'){ const r=parseCount($('#simMiss').value,'Classes you might miss'); if(r.err){ showErr(err,r.err); out.innerHTML=`<div class="verdict muted">${icon('info')}<span>Fix the highlighted input to see a prediction.</span></div>`; refreshIcons(); return; } M=r.v; }
  const cur=pct(s.attended,s.conducted);
  const pa=s.attended+N, pc=s.conducted+N+M, pp=pct(pa,pc);
  const curTone=statusOf(s).cls;
  const predTone=pp===null?'muted':!meets(pa,pc,s.target)?'danger':pp<s.target+5?'warning':'success';
  const diff=(cur===null||pp===null)?null:pp-cur;
  const unchanged=N===0&&M===0;
  let verdict;
  if(pp===null) verdict={tone:'muted',msg:NO_DATA};
  else if(unchanged) verdict={tone:curTone,msg:`Change N or M to see how ${esc(s.name)} would move. You're currently at ${fmtPct(cur)}.`};
  else verdict={tone:predTone,msg:`${esc(s.name)} would finish at <b>${fmtPct(pp)}</b>, ${meets(pa,pc,s.target)?'meeting':'below'} your ${fmtT(s.target)} target.`};
  const dTxt=diff===null?'—':(diff>0?'+':diff<0?'−':'')+Math.abs(diff).toFixed(2)+' pts';
  const dTone=diff===null||Math.abs(diff)<5e-3?'muted':diff>0?'success':'danger';
  out.innerHTML=`<div class="verdict ${verdict.tone}"><span class="c-${verdict.tone}">${icon(ICON[verdict.tone])}</span><span>${verdict.msg}</span></div>
    <div class="sim-stats">
      <div class="stat"><span>Current attendance</span><b>${fmtPct(cur)}</b></div>
      <div class="stat"><span>Predicted attendance</span><b style="color:${TONE[predTone]}">${fmtPct(pp)}</b></div>
      <div class="stat"><span>Predicted attended</span><b>${pa}</b></div>
      <div class="stat"><span>Predicted conducted</span><b>${pc}</b></div>
      <div class="stat"><span>Difference</span><b style="color:${TONE[dTone]}">${dTxt}</b></div></div>
    <div class="card-title" style="font-size:13px;color:var(--muted);margin-bottom:6px">Before vs after</div>
    <div class="ba">${columns([{label:'Current',pct:cur,target:s.target,tone:curTone},{label:'Predicted',pct:pp,target:s.target,tone:predTone}],210)}</div>
    <div class="legend" style="justify-content:center"><span><i class="dash"></i>Required ${fmtT(s.target)}</span></div>`;
  refreshIcons();
}

/* ======================= RENDER: REPORTS ======================= */
function renderReports(){
  const el=$('#reportBody'), S=state.subjects;
  if(!S.length){ el.innerHTML=emptyHTML(true); return; }
  const T=totals(), oTone=overallTone(T.pct);
  const rows=S.map(s=>({s,p:pct(s.attended,s.conducted),st:statusOf(s)}));
  const low=rows.filter(r=>r.st.key==='danger');
  const missed=T.c-T.a;
  const dA=T.c?T.a/T.c*100:0, dM=T.c?missed/T.c*100:0;

  const overall=`<div class="grid g-4" style="margin-bottom:18px">
    <div class="card sum"><span class="sum-label">Overall percentage</span><div class="sum-val" style="color:${TONE[oTone]}">${fmtPct(T.pct)}</div><div class="sum-sub">${T.pct===null?NO_DATA:'Total attended ÷ total conducted'}</div></div>
    <div class="card sum"><span class="sum-label">Total attended</span><div class="sum-val">${T.a}</div><div class="sum-sub">Classes you were present for</div></div>
    <div class="card sum"><span class="sum-label">Total conducted</span><div class="sum-val">${T.c}</div><div class="sum-sub">Classes that took place</div></div>
    <div class="card sum"><span class="sum-label">Total cancelled</span><div class="sum-val c-warning">${T.x}</div><div class="sum-sub">Not counted anywhere above</div></div></div>`;

  const table=`<div class="card" style="margin-bottom:18px"><div class="card-title"><span class="ti">${icon('table')}</span>Subject-wise report</div>
    <div class="tbl-wrap"><table><thead><tr><th>Subject</th><th>Attendance</th><th>Required</th><th>Attended</th><th>Conducted</th><th>Cancelled</th><th>Status</th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td class="name">${esc(r.s.name)}</td><td style="color:${TONE[r.st.cls]};font-weight:600">${fmtPct(r.p)}</td><td>${fmtT(r.s.target)}</td><td>${r.s.attended}</td><td>${r.s.conducted}</td><td>${r.s.cancelled}</td><td>${badge(r.st)}</td></tr>`).join('')}
    </tbody></table></div></div>`;

  const lowCard=`<div class="card" style="margin-bottom:18px"><div class="card-title"><span class="ti ${low.length?'danger':'success'}">${icon(low.length?'triangle-alert':'check-circle-2')}</span>Low attendance report</div>
    ${low.length?low.map(r=>{const need=recoveryNeeded(r.s.attended,r.s.conducted,r.s.target);return `<div class="low-item"><span class="ti danger">${icon('triangle-alert')}</span><div class="grow"><b>${esc(r.s.name)}</b><span>${r.s.attended} of ${r.s.conducted} classes · needs ${fmtT(r.s.target)}</span></div><div style="min-width:150px;flex:1">${bar(r.p,r.s.target,'danger')}</div><b class="c-danger">${fmtPct(r.p)}</b><span class="small muted">${isFinite(need)?`Attend next ${need} to recover`:'Cannot recover'}</span></div>`}).join('')
    :`<div class="ok-box"><span class="ti success">${icon('check-circle-2')}</span><div><b>No subjects below target</b><p class="small muted">Great work. Everything is at or above its requirement.</p></div></div>`}</div>`;

  const donut=`<div class="card"><div class="card-title"><span class="ti">${icon('pie-chart')}</span>Overall split</div>
    <div class="donut-wrap"><div class="ring" style="width:190px;height:190px"><svg width="190" height="190" viewBox="0 0 190 190" role="img" aria-label="Overall attendance ${fmtPct(T.pct)}">
      <circle cx="95" cy="95" r="80" fill="none" style="stroke:var(--track)" stroke-width="22"/>
      ${T.c?`<circle cx="95" cy="95" r="80" fill="none" style="stroke:var(--primary)" stroke-width="22" pathLength="100" stroke-dasharray="${dA} ${100-dA}" stroke-dashoffset="0" transform="rotate(-90 95 95)"/>`:''}
      ${T.c&&missed>0?`<circle cx="95" cy="95" r="80" fill="none" style="stroke:var(--danger)" stroke-width="22" pathLength="100" stroke-dasharray="${dM} ${100-dM}" stroke-dashoffset="${-dA}" transform="rotate(-90 95 95)"/>`:''}
      </svg><div class="ring-center">${T.pct===null?`<span>${NO_DATA}</span>`:`<b style="font-size:28px">${fmtPct(T.pct)}</b><span>overall</span>`}</div></div>
      <div class="donut-legend"><div><i style="background:var(--primary)"></i><p><b>${T.a}</b><span>Classes attended</span></p></div><div><i style="background:var(--danger)"></i><p><b>${missed}</b><span>Classes missed</span></p></div></div></div></div>`;

  const hb=`<div class="card"><div class="card-title"><span class="ti">${icon('bar-chart-horizontal')}</span>Subject comparison</div>
    ${hBars(rows.map(r=>({label:r.s.name,pct:r.p===null?0:r.p,target:r.s.target,tone:r.st.cls})))}
    <div class="legend"><span><i class="dash"></i>Required percentage</span></div></div>`;

  el.innerHTML=overall+table+lowCard+`<div class="grid g-2">${donut}${hb}</div>`;
}

/* ======================= RENDER: CANCELLED ======================= */
function renderCancelled(){
  const has=state.subjects.length>0;
  $('#canEmpty').hidden=has; $('#canBody').hidden=!has;
  if(!has){ $('#canEmpty').innerHTML=emptyHTML(true); return; }
  const total=state.subjects.reduce((n,s)=>n+s.cancelled,0);
  const max=Math.max(1,...state.subjects.map(s=>s.cancelled));
  $('#canSummary').innerHTML=`<div style="display:flex;align-items:baseline;gap:10px;margin-bottom:18px"><span class="big-num c-warning">${total}</span><span class="muted">total cancelled ${total===1?'class':'classes'}</span></div>
    ${total===0?`<p class="small muted" style="margin-bottom:14px">No cancelled classes logged yet.</p>`:''}
    ${state.subjects.map(s=>`<div class="crow"><span class="cn">${esc(s.name)}</span><div class="cbar"><div class="bar"><div class="fill" style="width:${s.cancelled/max*100}%;background:var(--warning)"></div></div></div><b>${s.cancelled}</b></div>`).join('')}`;
}
function addCancelled(){
  const s=sel(), err=$('#canErr'); hideErr(err);
  const r=parseCount($('#canCount').value,'Number of cancelled classes');
  if(r.err){ showErr(err,r.err); return; }
  if(r.v<1){ showErr(err,'Enter at least 1 cancelled class.'); return; }
  s.cancelled+=r.v; ui.last=null; save(); render();
  $('#canCount').value='1';
  toast(`${pl(r.v,'cancelled class','cancelled classes')} added to ${s.name}. Attendance unchanged.`,'warning');
}

/* ======================= SETTINGS ======================= */
function fillSettings(){
  $('#setName').value=state.settings.name;
  $('#setSem').value=state.settings.semester;
  $('#setTarget').value=+state.settings.defaultTarget.toFixed(2);
  syncSetChips();
  $('#storageWarn').hidden=storageOK; refreshIcons();
}
function syncSetChips(){
  const v=$('#setTarget').value.trim();
  $$('#setChips .chip').forEach(c=>c.classList.toggle('on',c.dataset.t===v));
}
function saveAll(){
  const t=parseTarget($('#setTarget').value,'Default target');
  if(t.err){ toast(t.err,'danger'); return; }
  state.settings.name=$('#setName').value.trim().slice(0,30);
  state.settings.semester=$('#setSem').value.trim().slice(0,40);
  state.settings.defaultTarget=t.v;
  const ok=save(); render(); $('#storageWarn').hidden=storageOK;
  toast(ok?'Data saved on this device.':'Could not save: browser storage is unavailable.',ok?'success':'danger');
}

/* ======================= MASTER RENDER ======================= */
function render(){
  ensureSelected();
  renderTop(); renderDashboard(); fillSelects(); renderHub(); renderSim(); renderReports(); renderCancelled();
  renderExtras();
  refreshIcons();
}

/* ======================= EVENTS ======================= */
document.addEventListener('click',e=>{
  const t=e.target.closest('button,[data-nav],[data-go]'); if(!t) return;
  if(t.dataset.nav){ goto(t.dataset.nav); return; }
  if(t.dataset.go){ goto(t.dataset.go,t.dataset.focus); return; }
  if(t.dataset.rec){ record(t.dataset.rec); return; }
  if(t.hasAttribute('data-undo')){ undo(); return; }
  if(t.hasAttribute('data-open-manage')){ goto('hub','card-subject'); openManage('new'); return; }
});
$('#menuBtn').addEventListener('click',()=>document.body.classList.toggle('nav-open'));
$('#brandBtn').addEventListener('click',()=>goto('dashboard'));
$('#brandBtn').addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){ e.preventDefault(); goto('dashboard'); }
});
$('#scrim').addEventListener('click',()=>document.body.classList.remove('nav-open'));
$('#avatarBtn').addEventListener('click',()=>goto('settings'));
document.addEventListener('keydown',e=>{ if(e.key==='Escape') document.body.classList.remove('nav-open'); });

document.addEventListener('change',e=>{
  if(e.target.matches('select.subj-select')){
    ui.selected=e.target.value; ui.last=null; clearCalcResults(); render(); syncTargets();
    if(ui.manageOpen&&ui.manageMode==='edit') fillManage();
  }
});

$('#manageToggle').addEventListener('click',()=>{
  if(ui.manageOpen){ ui.manageOpen=false; renderHub(); }
  else openManage(state.subjects.length?'edit':'new');
});
$('#mNew').addEventListener('click',()=>{ ui.manageMode='new'; fillManage(); renderHub(); refreshIcons(); $('#mName').focus(); });
$('#mDelete').addEventListener('click',deleteSubject);
$('#manageForm').addEventListener('submit',e=>{e.preventDefault();saveManage();});

$('#bunkForm').addEventListener('submit',e=>{e.preventDefault();runBunk();});
$('#recoverForm').addEventListener('submit',e=>{e.preventDefault();runRecovery();});
$('#recChips').addEventListener('click',e=>{
  const c=e.target.closest('.chip'); if(!c) return;
  setRecT(c.dataset.t); $('#recoverResult').hidden=true; hideErr($('#recErr'));
  if(c.dataset.t==='custom') $('#recCustom').focus();
});
['#bunkTarget','#recCustom'].forEach(id=>$(id).addEventListener('input',()=>{ $('#bunkResult').hidden=true; $('#recoverResult').hidden=true; }));

$('#scnRow').addEventListener('click',e=>{
  const b=e.target.closest('.scn'); if(!b) return;
  ui.simMode=b.dataset.mode; renderSim();
});
['#simAttend','#simMiss'].forEach(id=>$(id).addEventListener('input',runSim));
$('#simReset').addEventListener('click',()=>{
  ui.simMode='attend'; $('#simAttend').value='0'; $('#simMiss').value='0'; renderSim(); toast('Simulator reset.','success');
});

$('#canForm').addEventListener('submit',e=>{e.preventDefault();addCancelled();});

$('#setChips').addEventListener('click',e=>{
  const c=e.target.closest('.chip'); if(!c) return;
  $('#setTarget').value=c.dataset.t; syncSetChips();
});
$('#setTarget').addEventListener('input',syncSetChips);
$('#logoutBtn').addEventListener('click',()=>{
  if(!confirm('Log out of BunkMate? Your data stays saved.')) return;
  try{sessionStorage.removeItem('bunkmate.session');}catch(e){}
  location.reload();
});
$('#resetData').addEventListener('click',()=>{
  if(!confirm('Reset everything to the sample data? Your current records will be replaced.')) return;
  state=defaults(); ui.selected=state.subjects[0].id; ui.last=null; ui.manageOpen=false; ui.manageMode='edit';
  save(); clearCalcResults(); render(); syncTargets(); fillSettings();
  toast('Sample data restored.','success');
});

/* ======================= INIT ======================= */
render(); syncTargets();
showPage(location.hash.slice(1)||'dashboard');
refreshIcons();
let th='royal'; try{ th=localStorage.getItem(THEME_KEY)||'royal'; }catch(e){}
applyTheme(th);
$$('.theme[data-theme]').forEach(btn=>{
  btn.addEventListener('click',()=>{ applyTheme(btn.dataset.theme); toast('Theme switched to '+btn.textContent.trim()+'.','success'); });
});
/* ======================= FEATURE: CSV EXPORT ======================= */
function exportCsv() {
  if (!state.subjects.length) { toast('Nothing to export yet.', 'warning'); return; }
  const T = totals();
  const rows = [['Subject','Required %','Attended','Conducted','Cancelled','Attendance %','Status']];
  state.subjects.forEach(s => {
    const p = pct(s.attended, s.conducted);
    rows.push([s.name, s.target, s.attended, s.conducted, s.cancelled,
      p === null ? 'N/A' : p.toFixed(2), statusOf(s).label]);
  });
  rows.push(['TOTAL', '', T.a, T.c, T.x, T.pct === null ? 'N/A' : T.pct.toFixed(2), '']);
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bunkmate-${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast('Report exported as CSV.', 'success');
}
$('#exportCsvBtn').addEventListener('click', exportCsv);
$('#saveData').addEventListener('click', saveAll);

/* ======================= FEATURE: QUICK ATTENDANCE MODE ======================= */
function showQuickMode() {
  if (!state.subjects.length) { toast('Add a subject first.', 'warning'); return; }
  let m = document.getElementById('quickMode');
  if (m) { m.remove(); return; }
  m = document.createElement('div');
  m.id = 'quickMode';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(8,6,24,.85);z-index:1000;overflow-y:auto;padding:20px;backdrop-filter:blur(4px)';
  const rowHTML = s => {
    const p = pct(s.attended, s.conducted);
    return `<div class="qm-row" data-qm-row>
      <div class="qm-info" data-qm-info><b>${esc(s.name)}</b><span>${s.attended}/${s.conducted} · ${p===null?'N/A':fmtPct(p)}</span></div>
      <div class="qm-btns">
        <button type="button" class="qm-p" data-qm="${s.id}|present">Present</button>
        <button type="button" class="qm-a" data-qm="${s.id}|absent">Absent</button>
        <button type="button" class="qm-c" data-qm="${s.id}|cancelled">Cancelled</button>
      </div>
    </div>`;
  };
  m.innerHTML = `<div style="max-width:660px;margin:0 auto;background:var(--card);border:1px solid var(--border);border-radius:16px;padding:22px;box-shadow:var(--shadow)">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:16px">
      <div><h2 style="font-size:18px;font-weight:700">Quick attendance</h2><p style="font-size:12.5px;color:var(--muted);margin-top:2px">Tap once per subject. Modal stays open — close when done.</p></div>
      <button type="button" id="qmClose" style="width:32px;height:32px;border-radius:8px;color:var(--muted);cursor:pointer;font-size:20px;line-height:1">×</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px">${state.subjects.map(rowHTML).join('')}</div>
    <button class="btn primary block" id="qmDone" type="button" style="margin-top:16px"><i data-lucide="check"></i>Done</button>
  </div>`;
  m.addEventListener('click', ev => {
    if (ev.target === m || ev.target.id === 'qmClose' || ev.target.id === 'qmDone' || ev.target.closest('#qmDone')) { m.remove(); return; }
    const btn = ev.target.closest('[data-qm]');
    if (!btn) return;
    const [id, type] = btn.dataset.qm.split('|');
    const s = state.subjects.find(x => x.id === id);
    if (!s) return;
    if (type === 'present') { s.attended++; s.conducted++; }
    else if (type === 'absent') { s.conducted++; }
    else { s.cancelled++; }
    save(); render();
    ui.last = null;
    const row = btn.closest('[data-qm-row]');
    const info = row && row.querySelector('[data-qm-info]');
    if (info) {
      const p = pct(s.attended, s.conducted);
      info.innerHTML = `<b>${esc(s.name)}</b><span>${s.attended}/${s.conducted} · ${p===null?'N/A':fmtPct(p)}</span>`;
    }
    toast(`${type === 'present' ? 'Present' : type === 'absent' ? 'Absent' : 'Cancelled'} · ${s.name}`, type === 'present' ? 'success' : 'warning');
  });
  document.body.appendChild(m);
  refreshIcons();
}
$('#quickModeBtn').addEventListener('click', showQuickMode);

/* ======================= FEATURE: CLEAR ALL DATA ======================= */
$('#clearAllData').addEventListener('click', () => {
  if (!state.subjects.length) { toast('Nothing to clear.', 'warning'); return; }
  if (!confirm('Delete ALL subjects and records? This cannot be undone.')) return;
  state.subjects = []; ui.selected = null; ui.last = null;
  save(); clearCalcResults(); render(); syncTargets(); fillSettings();
  toast('All subjects cleared.', 'warning');
});

/* ======================= FEATURE: KEYBOARD SHORTCUTS ======================= */
function showShortcutsModal() {
  if (document.getElementById('shortcutsModal')) return;
  const keys = [
    ['1','Dashboard'],['2','Attendance Hub'],['3','Future Simulator'],
    ['4','Reports'],['5','Holidays & Cancelled'],['6','Settings'],
    ['P','Mark Present (Hub)'],['A','Mark Absent (Hub)'],['C','Mark Cancelled (Hub)'],
    ['B','Calculate safe bunks (Hub)'],['R','Calculate recovery (Hub)'],
    ['Ctrl+K','Command palette'],['Ctrl+Z','Undo last change'],['Ctrl+Shift+Z','Redo'],
    ['Ctrl+S','Save'],['?','This help'],['Esc','Close / dismiss']
  ];
  const m = document.createElement('div');
  m.id = 'shortcutsModal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(8,6,24,.75);z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px)';
  m.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:16px;padding:26px;max-width:520px;width:100%;box-shadow:var(--shadow)">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2 style="font-size:18px;font-weight:700">Keyboard shortcuts</h2>
      <button type="button" id="scClose" style="width:32px;height:32px;border-radius:8px;color:var(--muted);cursor:pointer;font-size:20px;line-height:1">×</button>
    </div>
    <div style="display:grid;grid-template-columns:auto 1fr;gap:10px 16px;font-size:13px">
      ${keys.map(([k,l]) => `<kbd>${esc(k)}</kbd><span>${esc(l)}</span>`).join('')}
    </div>
  </div>`;
  m.addEventListener('click', ev => {
    if (ev.target === m || ev.target.id === 'scClose') m.remove();
  });
  document.body.appendChild(m);
}

/* ======================= FEATURE: GLOBAL KEYBOARD HANDLER ======================= */
document.addEventListener('keydown', e => {
  const tag = (e.target.tagName || '').toLowerCase();
  const typing = tag === 'input' || tag === 'select' || tag === 'textarea';

  if (e.key === 'Escape') {
    const sm = document.getElementById('shortcutsModal');
    if (sm) { sm.remove(); return; }
    const qm = document.getElementById('quickMode');
    if (qm) { qm.remove(); return; }
    if (typing) { e.target.blur(); return; }
    return;
  }
  if (typing) return;

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    saveAll();
    return;
  }
  if (e.key === '?') {
    e.preventDefault();
    showShortcutsModal();
    return;
  }
  if (e.key >= '1' && e.key <= '6') {
    const pages = ['dashboard','hub','simulator','reports','cancelled','settings'];
    goto(pages[+e.key - 1]);
    return;
  }
  if (ui.page === 'hub' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const k = e.key.toLowerCase();
    if (k === 'p') { record('present'); return; }
    if (k === 'a') { record('absent'); return; }
    if (k === 'c') { record('cancelled'); return; }
    if (k === 'b') { runBunk(); return; }
    if (k === 'r') { runRecovery(); return; }
  }
});

/* =====================================================================
   ADDED FEATURES
   NOTE: state used by render() before this point is declared with `var`
   (hoisted) and guarded, so the first render() at startup can't hit a
   temporal-dead-zone error.
   ===================================================================== */

/* ---------- Preferences: text size, density, motion, accent ---------- */
var PREF_KEY = 'bunkmate.prefs';
var prefs = { fs: 1, density: 'comfortable', motion: 'full', accent: '' };
function loadPrefs() {
  try { var p = JSON.parse(localStorage.getItem(PREF_KEY)); if (p && typeof p === 'object') prefs = Object.assign(prefs, p); } catch (e) {}
  if (!(prefs.fs >= 0.8 && prefs.fs <= 1.4)) prefs.fs = 1;
  if (prefs.density !== 'compact') prefs.density = 'comfortable';
  if (prefs.motion !== 'reduce') prefs.motion = 'full';
  if (!/^#[0-9a-fA-F]{6}$/.test(prefs.accent || '')) prefs.accent = '';
}
function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) {} }
function syncChips(sel, val) { $$(sel + ' .chip').forEach(function (c) { c.classList.toggle('on', c.dataset.v === val); }); }
function applyPrefs() {
  var h = document.documentElement;
  h.setAttribute('data-density', prefs.density);
  h.setAttribute('data-motion', prefs.motion);
  document.body.style.zoom = prefs.fs === 1 ? '' : String(prefs.fs);
  if (prefs.accent) {
    h.style.setProperty('--primary', prefs.accent);
    h.style.setProperty('--primary-hi', 'color-mix(in srgb,' + prefs.accent + ' 82%,white)');
    h.style.setProperty('--secondary', 'color-mix(in srgb,' + prefs.accent + ' 55%,white)');
    $('#accentPick').value = prefs.accent;
  } else {
    ['--primary', '--primary-hi', '--secondary'].forEach(function (v) { h.style.removeProperty(v); });
  }
  syncChips('#fsChips', String(prefs.fs));
  syncChips('#densChips', prefs.density);
  syncChips('#motionChips', prefs.motion);
}
[['#fsChips', function (v) { prefs.fs = parseFloat(v); }],
 ['#densChips', function (v) { prefs.density = v; }],
 ['#motionChips', function (v) { prefs.motion = v; }]].forEach(function (pair) {
  $(pair[0]).addEventListener('click', function (e) {
    var c = e.target.closest('.chip'); if (!c) return;
    pair[1](c.dataset.v); savePrefs(); applyPrefs();
  });
});
$('#accentPick').addEventListener('input', function (e) { prefs.accent = e.target.value; savePrefs(); applyPrefs(); });
$('#accentReset').addEventListener('click', function () { prefs.accent = ''; savePrefs(); applyPrefs(); toast('Accent colour reset.', 'success'); });

/* ---------- Dashboard: search / filter / sort / pin ---------- */
var dashQ = '', dashSort = 'added', dashFilter = 'all';
function viewRows(rows) {
  var q = (dashQ || '').trim().toLowerCase(), f = dashFilter || 'all', so = dashSort || 'added';
  var idx = new Map(rows.map(function (r, i) { return [r, i]; }));
  var out = rows.filter(function (r) {
    if (q && r.s.name.toLowerCase().indexOf(q) === -1) return false;
    if (f === 'all') return true;
    if (f === 'pinned') return !!r.s.pinned;
    return r.st.key === f;
  });
  out.sort(function (a, b) {
    var pd = (b.s.pinned ? 1 : 0) - (a.s.pinned ? 1 : 0); if (pd) return pd;
    var d = 0;
    if (so === 'name') d = a.s.name.localeCompare(b.s.name);
    else if (so === 'low') d = (a.p === null ? 101 : a.p) - (b.p === null ? 101 : b.p);
    else if (so === 'high') d = (b.p === null ? -1 : b.p) - (a.p === null ? -1 : a.p);
    else if (so === 'bunks') d = b.b - a.b;
    return d || (idx.get(a) - idx.get(b));
  });
  return out;
}
$('#dashSearch').addEventListener('input', function (e) { dashQ = e.target.value; renderDashboard(); refreshIcons(); });
$('#dashSort').addEventListener('change', function (e) { dashSort = e.target.value; renderDashboard(); refreshIcons(); });
$('#dashFilter').addEventListener('change', function (e) { dashFilter = e.target.value; renderDashboard(); refreshIcons(); });

/* ---------- Change tracking, activity log, undo / redo ---------- */
var LOG_KEY = KEY + '.log';
var histStack = null, histIdx = -1, restoring = false, actLog = [];
function snapStr() { return JSON.stringify({ subjects: state.subjects, settings: state.settings }); }
function loadLog() { try { var l = JSON.parse(localStorage.getItem(LOG_KEY)); actLog = Array.isArray(l) ? l : []; } catch (e) { actLog = []; } }
function saveLog() { try { localStorage.setItem(LOG_KEY, JSON.stringify(actLog.slice(-200))); } catch (e) {} }
function addLog(msg) {
  actLog.push({ t: Date.now(), msg: msg, p: totals().pct });
  if (actLog.length > 200) actLog = actLog.slice(-200);
  saveLog();
}
function describeChange(prevStr, curStr) {
  var prev = JSON.parse(prevStr), cur = JSON.parse(curStr), out = [], pm = {}, cm = {};
  prev.subjects.forEach(function (s) { pm[s.id] = s; });
  cur.subjects.forEach(function (s) { cm[s.id] = s; });
  cur.subjects.forEach(function (s) {
    var o = pm[s.id];
    if (!o) { out.push('Added ' + s.name); return; }
    var da = s.attended - o.attended, dc = s.conducted - o.conducted, dx = s.cancelled - o.cancelled;
    if (da === 1 && dc === 1 && dx === 0) out.push('Present · ' + s.name);
    else if (da === 0 && dc === 1 && dx === 0) out.push('Absent · ' + s.name);
    else if (da === 0 && dc === 0 && dx > 0) out.push('Cancelled ×' + dx + ' · ' + s.name);
    else if (da || dc || dx || s.target !== o.target || s.name !== o.name) out.push('Edited ' + s.name);
  });
  prev.subjects.forEach(function (s) { if (!cm[s.id]) out.push('Deleted ' + s.name); });
  return out;
}
function afterSave() {
  if (!histStack || restoring) return;
  var cur = snapStr(), prev = histStack[histIdx];
  if (prev === cur) return;
  var msgs = describeChange(prev, cur);
  if (!msgs.length) { histStack[histIdx] = cur; return; }   // settings / pin-only change: no undo step
  histStack = histStack.slice(0, histIdx + 1);
  histStack.push(cur);
  if (histStack.length > 60) histStack.shift();
  histIdx = histStack.length - 1;
  if (msgs.length > 4) addLog(msgs.length + ' changes (bulk edit)'); else msgs.forEach(addLog);
}
function stepHist(dir) {
  if (!histStack) return;
  var ni = histIdx + dir;
  if (ni < 0 || ni >= histStack.length) { toast(dir < 0 ? 'Nothing to undo.' : 'Nothing to redo.', 'warning'); return; }
  var d = JSON.parse(histStack[ni]);
  restoring = true;
  state.subjects = d.subjects; state.settings = d.settings;
  histIdx = ni;
  ensureSelected(); ui.last = null;
  save();
  restoring = false;
  addLog(dir < 0 ? 'Undo' : 'Redo');
  clearCalcResults(); render(); syncTargets(); fillSettings();
  toast(dir < 0 ? 'Change undone.' : 'Change redone.', 'success');
}
function fmtWhen(t) { return new Date(t).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
function renderHistory() {
  var el = document.getElementById('historyBody'); if (!el || !histStack) return;
  if (!state.subjects.length && !actLog.length) { el.innerHTML = ''; return; }
  var pts = actLog.filter(function (l) { return l.p !== null && l.p !== undefined; }).slice(-30);
  var spark = '';
  if (pts.length >= 2) {
    var vals = pts.map(function (p) { return p.p; }), tg = state.settings.defaultTarget;
    var lo = Math.min.apply(null, vals.concat([tg])) - 2, hi = Math.max.apply(null, vals.concat([tg])) + 2;
    var W = 300, H = 90, y = function (v) { return H - 8 - (v - lo) / (hi - lo) * (H - 16); };
    var poly = pts.map(function (p, i) { return (i / (pts.length - 1) * W).toFixed(1) + ',' + y(p.p).toFixed(1); }).join(' ');
    spark = '<svg class="spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img" aria-label="Overall attendance after each change">' +
      '<line x1="0" x2="' + W + '" y1="' + y(tg).toFixed(1) + '" y2="' + y(tg).toFixed(1) + '" stroke="var(--text)" stroke-opacity=".5" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>' +
      '<polyline points="' + poly + '" fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>' +
      '<div class="legend" style="margin-top:6px"><span>Overall % after each of your last ' + pts.length + ' changes</span><span><i class="dash"></i>Default target ' + fmtT(tg) + '</span></div>';
  }
  var canU = histIdx > 0, canR = histIdx < histStack.length - 1;
  var rows = actLog.slice(-12).reverse().map(function (l) {
    return '<div class="hist-row"><span>' + esc(l.msg) + (l.p !== null && l.p !== undefined ? ' <span class="muted">→ ' + fmtPct(l.p, 1) + '</span>' : '') + '</span><time>' + esc(fmtWhen(l.t)) + '</time></div>';
  }).join('');
  el.innerHTML = '<div class="card"><div class="card-head"><div class="card-title"><span class="ti">' + icon('history') + '</span>Activity history</div>' +
    '<div class="row-actions">' +
      '<button class="btn ghost sm" type="button" data-hist="-1"' + (canU ? '' : ' disabled style="opacity:.45;cursor:not-allowed"') + '>' + icon('undo-2') + 'Undo</button>' +
      '<button class="btn ghost sm" type="button" data-hist="1"' + (canR ? '' : ' disabled style="opacity:.45;cursor:not-allowed"') + '>' + icon('redo-2') + 'Redo</button>' +
      '<button class="btn ghost sm" type="button" data-hist-clear>' + icon('eraser') + 'Clear log</button>' +
    '</div></div>' + spark +
    (rows ? '<div style="margin-top:12px">' + rows + '</div>' : '<p class="small muted">No changes recorded yet. Record some attendance and it will show up here.</p>') +
    '<p class="small muted" style="margin-top:12px">Undo / redo covers the last 60 changes made in this session. Shortcuts: Ctrl+Z and Ctrl+Shift+Z.</p></div>';
}
document.addEventListener('click', function (e) {
  var pin = e.target.closest('[data-pin]');
  if (pin) {
    var s = state.subjects.find(function (x) { return x.id === pin.dataset.pin; });
    if (s) { s.pinned = !s.pinned; save(); render(); toast(s.pinned ? s.name + ' pinned to top.' : s.name + ' unpinned.', 'success'); }
    return;
  }
  var h = e.target.closest('[data-hist]');
  if (h) { stepHist(+h.dataset.hist); return; }
  if (e.target.closest('[data-hist-clear]')) {
    if (!confirm('Clear the activity log? Your attendance data is not affected.')) return;
    actLog = []; saveLog(); renderHistory(); refreshIcons();
  }
});

/* ---------- Smart suggestions (rule-based, not AI) ---------- */
function renderSuggestions() {
  var el = document.getElementById('suggestBody'); if (!el) return;
  var S = state.subjects.filter(function (s) { return s.conducted > 0; });
  if (!S.length) { el.innerHTML = ''; return; }
  var items = [];
  S.filter(function (s) { return !meets(s.attended, s.conducted, s.target); })
    .sort(function (a, b) { return pct(a.attended, a.conducted) - pct(b.attended, b.conducted); })
    .slice(0, 2).forEach(function (s) {
      var n = recoveryNeeded(s.attended, s.conducted, s.target);
      items.push({ tone: 'danger', ic: 'triangle-alert', t: isFinite(n)
        ? esc(s.name) + ' is below ' + fmtT(s.target) + '. Attending the next ' + pl(n, 'class', 'classes') + ' in a row gets you back.'
        : esc(s.name) + ' can no longer reach ' + fmtT(s.target) + '.' });
    });
  var best = S.map(function (s) { return { s: s, b: safeBunks(s.attended, s.conducted, s.target) }; })
    .filter(function (x) { return x.b > 0; }).sort(function (a, b) { return b.b - a.b; })[0];
  if (best) items.push({ tone: 'success', ic: 'shield-check', t: esc(best.s.name) + ' has the most room: you could miss up to ' + pl(best.b, 'class', 'classes') + ' and still stay at ' + fmtT(best.s.target) + '.' });
  S.filter(function (s) { return meets(s.attended, s.conducted, s.target) && safeBunks(s.attended, s.conducted, s.target) === 0; })
    .slice(0, 2).forEach(function (s) {
      items.push({ tone: 'warning', ic: 'alert-circle', t: esc(s.name) + ' is right at the limit. Missing the next class drops it to ' + fmtPct(pct(s.attended, s.conducted + 1)) + '.' });
    });
  if (!items.length) { el.innerHTML = ''; return; }
  el.innerHTML = '<div class="card" style="margin-bottom:18px"><div class="card-title"><span class="ti">' + icon('lightbulb') + '</span>Suggestions</div>' +
    items.slice(0, 4).map(function (i) { return '<div class="sugg"><span class="ti ' + i.tone + '">' + icon(i.ic) + '</span><div>' + i.t + '</div></div>'; }).join('') +
    '<p class="small muted" style="margin-top:10px">Calculated from your current numbers with simple rules. These are not AI predictions.</p></div>';
}

var extrasReady = false;
function renderExtras() { if (!extrasReady) return; renderSuggestions(); renderHistory(); }

/* ---------- Export / import / copy / print / read aloud ---------- */
function downloadBlob(name, type, text) {
  var b = new Blob([text], { type: type }), u = URL.createObjectURL(b), a = document.createElement('a');
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
}
function exportJson() {
  var d = { app: 'BunkMate', version: 1, exportedAt: new Date().toISOString(), subjects: state.subjects, settings: state.settings };
  downloadBlob('bunkmate-backup-' + new Date().toISOString().slice(0, 10) + '.json', 'application/json', JSON.stringify(d, null, 2));
  toast('Backup downloaded.', 'success');
}
function importJson(file) {
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) { toast('That file is too large to be a BunkMate backup.', 'danger'); return; }
  var r = new FileReader();
  r.onload = function () {
    var d; try { d = JSON.parse(r.result); } catch (e) { toast('That file is not valid JSON.', 'danger'); return; }
    var ids = d && Array.isArray(d.subjects) ? d.subjects.map(function (s) { return s && s.id; }) : [];
    if (!validData(d) || new Set(ids).size !== ids.length || !(d.settings.defaultTarget > 0 && d.settings.defaultTarget <= 100)) {
      toast('That file is not a valid BunkMate backup.', 'danger'); return;
    }
    if (!confirm('Replace your current data with this backup (' + pl(d.subjects.length, 'subject', 'subjects') + ')? You can undo this with Ctrl+Z.')) return;
    state.subjects = d.subjects.map(function (s) {
      return { id: s.id, name: (s.name.trim().slice(0, 40) || 'Subject'), attended: s.attended, conducted: s.conducted, cancelled: s.cancelled, target: s.target, pinned: !!s.pinned };
    });
    state.settings = { name: d.settings.name.slice(0, 30), semester: d.settings.semester.slice(0, 40), defaultTarget: d.settings.defaultTarget };
    ui.selected = state.subjects[0] ? state.subjects[0].id : null; ui.last = null;
    save(); clearCalcResults(); render(); syncTargets(); fillSettings();
    toast('Backup restored.', 'success');
  };
  r.onerror = function () { toast('Could not read that file.', 'danger'); };
  r.readAsText(file);
}
$('#exportJsonBtn').addEventListener('click', exportJson);
$('#importJsonBtn').addEventListener('click', function () { $('#importFile').click(); });
$('#importFile').addEventListener('change', function (e) { importJson(e.target.files[0]); e.target.value = ''; });

function summaryText() {
  var T = totals(), L = ['BunkMate summary · ' + new Date().toLocaleDateString(), 'Overall: ' + fmtPct(T.pct) + ' (' + T.a + ' of ' + T.c + ' classes)', ''];
  state.subjects.forEach(function (s) {
    var st = statusOf(s), line = '• ' + s.name + ': ' + fmtPct(pct(s.attended, s.conducted)) + ' (' + s.attended + '/' + s.conducted + ', needs ' + fmtT(s.target) + ') · ' + st.label;
    if (st.key === 'danger') { var n = recoveryNeeded(s.attended, s.conducted, s.target); if (isFinite(n)) line += ' · attend next ' + n + ' to recover'; }
    else if (s.conducted > 0) line += ' · safe bunks: ' + safeBunks(s.attended, s.conducted, s.target);
    L.push(line);
  });
  return L.join('\n');
}
function copyText(txt) {
  function fallback() {
    var ta = document.createElement('textarea'); ta.value = txt; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select(); var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta); return ok;
  }
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(txt).then(function () { return true; }, function () { return fallback(); });
  }
  return Promise.resolve(fallback());
}
$('#copySummaryBtn').addEventListener('click', function () {
  if (!state.subjects.length) { toast('Nothing to copy yet.', 'warning'); return; }
  copyText(summaryText()).then(function (ok) { toast(ok ? 'Summary copied to clipboard.' : 'Could not copy. Your browser blocked it.', ok ? 'success' : 'danger'); });
});
$('#printBtn').addEventListener('click', function () { goto('reports'); setTimeout(function () { window.print(); }, 150); });
function speakSummary() {
  if (!('speechSynthesis' in window)) { toast('Read-aloud is not supported in this browser.', 'warning'); return; }
  if (speechSynthesis.speaking) { speechSynthesis.cancel(); return; }
  if (!state.subjects.length) { toast('Nothing to read yet.', 'warning'); return; }
  var T = totals(), parts = ['Overall attendance is ' + (T.pct === null ? 'not available yet' : T.pct.toFixed(1) + ' percent') + '.'];
  state.subjects.forEach(function (s) {
    var p = pct(s.attended, s.conducted), st = statusOf(s);
    parts.push(s.name + (p === null ? ': no classes recorded.' : ': ' + p.toFixed(1) + ' percent, ' + st.label.toLowerCase() + '.'));
  });
  speechSynthesis.speak(new SpeechSynthesisUtterance(parts.join(' ')));
}
$('#speakBtn').addEventListener('click', speakSummary);

/* ---------- Command palette (Ctrl/Cmd + K) ---------- */
function cmdItems() {
  var items = [], names = ['Dashboard', 'Attendance Hub', 'Future Simulator', 'Reports & Analytics', 'Holidays & Cancelled', 'Settings'];
  PAGES.forEach(function (p, i) { items.push({ l: 'Go to ' + names[i], h: 'Navigate · ' + (i + 1), run: function () { goto(p); } }); });
  items.push({ l: 'Open quick attendance mode', h: 'Action', run: showQuickMode });
  state.subjects.forEach(function (s) {
    ['present', 'absent', 'cancelled'].forEach(function (t) {
      items.push({ l: 'Mark ' + t + ' · ' + s.name, h: 'Record', run: function () { ui.selected = s.id; record(t); } });
    });
  });
  items.push({ l: 'Undo last change', h: 'Edit · Ctrl+Z', run: function () { stepHist(-1); } });
  items.push({ l: 'Redo', h: 'Edit · Ctrl+Shift+Z', run: function () { stepHist(1); } });
  items.push({ l: 'Export CSV report', h: 'Data', run: exportCsv });
  items.push({ l: 'Export JSON backup', h: 'Data', run: exportJson });
  items.push({ l: 'Copy summary to clipboard', h: 'Data', run: function () { $('#copySummaryBtn').click(); } });
  items.push({ l: 'Print / save as PDF', h: 'Data', run: function () { $('#printBtn').click(); } });
  items.push({ l: 'Read summary aloud', h: 'Accessibility', run: speakSummary });
  [['royal', 'Royal Purple'], ['midnight', 'Midnight'], ['light', 'Light']].forEach(function (t) {
    items.push({ l: 'Theme: ' + t[1], h: 'Appearance', run: function () { applyTheme(t[0]); toast('Theme switched to ' + t[1] + '.', 'success'); } });
  });
  items.push({ l: 'Show keyboard shortcuts', h: 'Help · ?', run: showShortcutsModal });
  items.push({ l: 'Take the tour', h: 'Help', run: startTour });
  return items;
}
function closeCmdk() { var m = document.getElementById('cmdk'); if (m) m.remove(); }
function openCmdk() {
  if (document.getElementById('cmdk')) { closeCmdk(); return; }
  var m = document.createElement('div'); m.id = 'cmdk'; m.className = 'cmdk';
  m.innerHTML = '<div class="cmdk-box" role="dialog" aria-label="Command palette"><input id="cmdkIn" placeholder="Type a command, page or subject…" autocomplete="off" aria-label="Search commands"><div class="cmdk-list" id="cmdkList"></div><div class="cmdk-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> run</span><span><kbd>Esc</kbd> close</span></div></div>';
  document.body.appendChild(m);
  var all = cmdItems(), cur = [], idx = 0, inp = m.querySelector('#cmdkIn'), list = m.querySelector('#cmdkList');
  function draw() {
    var toks = inp.value.toLowerCase().split(/\s+/).filter(Boolean);
    cur = all.filter(function (it) { var h = (it.l + ' ' + it.h).toLowerCase(); return toks.every(function (t) { return h.indexOf(t) > -1; }); }).slice(0, 50);
    if (idx >= cur.length) idx = Math.max(0, cur.length - 1);
    list.innerHTML = cur.length
      ? cur.map(function (it, i) { return '<button type="button" class="cmdk-item' + (i === idx ? ' on' : '') + '" data-i="' + i + '"><span>' + esc(it.l) + '</span><small>' + esc(it.h) + '</small></button>'; }).join('')
      : '<div class="cmdk-empty">No matching commands.</div>';
    var on = list.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' });
  }
  function run(i) { var it = cur[i]; if (!it) return; closeCmdk(); it.run(); }
  inp.addEventListener('input', function () { idx = 0; draw(); });
  m.addEventListener('keydown', function (e) {
    e.stopPropagation();
    if (e.key === 'Escape') closeCmdk();
    else if (e.key === 'ArrowDown') { e.preventDefault(); idx = Math.max(0, Math.min(cur.length - 1, idx + 1)); draw(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); idx = Math.max(0, idx - 1); draw(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(idx); }
  });
  m.addEventListener('click', function (e) {
    if (e.target === m) { closeCmdk(); return; }
    var b = e.target.closest('.cmdk-item'); if (b) run(+b.dataset.i);
  });
  draw(); inp.focus();
}
$('#cmdkBtn').addEventListener('click', openCmdk);

/* ---------- Guided tour (first run, or Settings → Take the tour) ---------- */
var TOUR_KEY = 'bunkmate.toured';
var TOUR = [
  ['dashboard', 'Dashboard', 'Your overall attendance and each subject at a glance. Use the search, filter and sort controls above the list, and pin important subjects with the star.'],
  ['hub', 'Attendance Hub', 'Record Present, Absent or Cancelled, then use the safe-bunk and recovery calculators. Quick mode logs every subject in one pass.'],
  ['simulator', 'Future Simulator', 'Test "what if I attend N and miss M?" before you decide to skip.'],
  ['reports', 'Reports & history', 'Export, print or copy your report. The activity history below it lets you undo and redo changes.'],
  ['settings', 'Settings', 'Text size, layout density, accent colour, and backup / restore live here.'],
  ['dashboard', 'Command palette', 'Press Ctrl+K (Cmd+K on Mac) any time to jump to a page or record attendance by typing.']
];
function closeTour(done) {
  var m = document.getElementById('tour'); if (m) m.remove();
  if (done) { try { localStorage.setItem(TOUR_KEY, '1'); } catch (e) {} }
}
function startTour() {
  closeTour(false);
  var i = 0, m = document.createElement('div'); m.id = 'tour'; m.className = 'cmdk';
  m.style.cssText = 'align-items:flex-end;justify-content:flex-end;padding:20px;background:rgba(8,6,24,.35);backdrop-filter:none';
  document.body.appendChild(m);
  function draw() {
    var s = TOUR[i]; goto(s[0]);
    m.innerHTML = '<div class="tour-card" role="dialog" aria-label="Guided tour"><div class="small muted" style="margin-bottom:6px">Step ' + (i + 1) + ' of ' + TOUR.length + '</div>' +
      '<h2 style="font-size:18px;margin-bottom:8px">' + esc(s[1]) + '</h2><p style="color:var(--muted);margin-bottom:18px">' + esc(s[2]) + '</p>' +
      '<div class="row-actions" style="justify-content:space-between"><button type="button" class="btn ghost sm" data-tour="skip">Skip</button>' +
      '<div class="row-actions"><button type="button" class="btn ghost sm" data-tour="back"' + (i === 0 ? ' disabled style="opacity:.45"' : '') + '>Back</button>' +
      '<button type="button" class="btn primary sm" data-tour="next">' + (i === TOUR.length - 1 ? 'Finish' : 'Next') + '</button></div></div></div>';
  }
  m.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tour]'); if (!b) return;
    var a = b.dataset.tour;
    if (a === 'skip') { closeTour(true); return; }
    if (a === 'back' && i > 0) i--;
    else if (a === 'next') { if (i === TOUR.length - 1) { closeTour(true); return; } i++; }
    draw();
  });
  draw();
}
$('#tourBtn').addEventListener('click', startTour);

/* ---------- Scroll progress, back-to-top, network status ---------- */
function onScroll() {
  var max = document.documentElement.scrollHeight - window.innerHeight;
  $('#scrollProgress').style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%';
  $('#toTop').classList.toggle('show', window.scrollY > 400);
}
window.addEventListener('scroll', onScroll, { passive: true });
$('#toTop').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: prefs.motion === 'reduce' ? 'auto' : 'smooth' }); });
function setOnline() { document.body.classList.toggle('is-offline', !navigator.onLine); }
window.addEventListener('offline', function () { setOnline(); toast('You are offline. Your data still saves on this device, but some icons or fonts may not load.', 'warning'); });
window.addEventListener('online', function () { setOnline(); toast('Back online.', 'success'); });
$('#skipLink').addEventListener('click', function (e) { e.preventDefault(); var m = document.querySelector('.page.active h1'); if (m) { m.setAttribute('tabindex', '-1'); m.focus(); } });

/* ---------- Extra keyboard handling ---------- */
document.addEventListener('keydown', function (e) {
  var tag = (e.target.tagName || '').toLowerCase(), typing = tag === 'input' || tag === 'select' || tag === 'textarea';
  var mod = e.ctrlKey || e.metaKey, k = (e.key || '').toLowerCase();
  if (mod && k === 'k') { e.preventDefault(); openCmdk(); return; }
  if (e.key === 'Escape') { if (document.getElementById('tour')) closeTour(true); return; }
  if (mod && !typing) {
    if (k === 'z') { e.preventDefault(); stepHist(e.shiftKey ? 1 : -1); }
    else if (k === 'y') { e.preventDefault(); stepHist(1); }
  }
});

/* ---------- Animated counters (first load only) ---------- */
function animateCounters() {
  if (prefs.motion === 'reduce' || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  $$('#dashBody .sum-val').forEach(function (el) {
    var m = el.textContent.match(/^(\d+(?:\.\d+)?)(.*)$/); if (!m) return;
    var end = parseFloat(m[1]), dec = (m[1].split('.')[1] || '').length, suf = m[2], t0 = performance.now();
    (function step(t) {
      var kk = Math.min(1, (t - t0) / 700), ease = 1 - Math.pow(1 - kk, 3);
      el.textContent = kk < 1 ? (end * ease).toFixed(dec) + suf : m[1] + suf;
      if (kk < 1) requestAnimationFrame(step);
    })(t0);
  });
}

/* ---------- Added-features init ---------- */
loadPrefs(); applyPrefs();
loadLog();
histStack = [snapStr()]; histIdx = 0;
extrasReady = true;
renderExtras(); refreshIcons();
setOnline(); onScroll();
animateCounters();
try { if (!localStorage.getItem(TOUR_KEY)) setTimeout(startTour, 700); } catch (e) {}

})();
