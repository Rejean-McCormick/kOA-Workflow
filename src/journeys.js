// Guided runs use the same engine, graph, sign-offs, history and file format as Studio.
// A read-only example never calls save(). A personal attempt gets its own reference.
const journeyIndex=new Map(), journeyRows=[], attempts=new Map(), lastViews=new Map();
let journey=null, cursor=0, jq='', sectorFilter='', typeFilter='', pageNo=0;
const foldJourney=s=>textOf(s).replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim();
const journeysLabel=()=>tr('500 journeys','500 parcours');
const typeLabel=k=>({
 W:tr('Reference','Référence'),P:tr('Parallel work','Travail en parallèle'),R:tr('Independent check','Contrôle indépendant'),
 S:tr('Handoffs','Relais successifs'),T:tr('Correction first','Correction préalable')
})[k];
const journeyLabels=()=>({ready:tr('Ready','Disponible'),done:tr('Accepted','Accepté'),blocked:tr('On hold','Suspendu'),wait:tr('Waiting','En attente')});
const journeyEvents=()=>({accept:tr('Evidence accepted','Preuve acceptée'),resume:tr('Work resumed','Reprise'),block:tr('On hold','Incident'),reopen:tr('Reopened','Réouverture')});
const journeyName=b=>tr(b.en,b.title);
const jRole=r=>tr(F.cases[r.id].profile.role,r.job);
const jPlace=r=>tr(F.cases[r.id].profile.group,r.sector);
for(const r of JOURNEYS){
 const p=F.cases[r.id].profile;
 for(const b of r.stories){
  const line={b,r,tokens:foldJourney([b.ref,b.title,b.en,b.trigger,r.id,r.name,r.job,p.role,p.group,r.sector,...b.steps.flatMap(s=>[s.who,s.act]),...b.book.editions[0].events.map(ev=>ev.note)].join(' ')).split(' ')};
  journeyIndex.set(b.ref,line);journeyRows.push(line);
 }
}
const style500=document.createElement('style');style500.textContent=JOURNEY_CSS;document.head.appendChild(style500);
if(window.top===window.self){
 const logo=document.querySelector('header .brand');
 if(logo&&!logo.closest('a')&&!logo.querySelector('a')&&!document.querySelector('header a[href*="127.0.0.1:47653"]')){
  const jump=document.createElement('a');jump.href='http://127.0.0.1:47653/';jump.target='_blank';jump.rel='noopener';jump.title='Wormhole';
  jump.className='j-brand';logo.before(jump);jump.append(logo)
 }
}
function journeyFind(){
 const words=foldJourney(jq).split(' ').filter(Boolean);
 return journeyRows.filter(({r,b,tokens})=>(!sectorFilter||r.sector===sectorFilter)&&(!typeFilter||b.code===typeFilter)&&words.every(w=>tokens.some(x=>x.startsWith(w))));
}
function journeyList(){
 const rows=journeyFind(),cnt=rows.length;
 pageNo=Math.min(pageNo,Math.max(0,Math.ceil(cnt/12)-1));const offset=pageNo*12;
 const pager=`<div class="row dirpager"><b>${cnt?(offset+1)+'–'+Math.min(offset+12,cnt)+' / '+cnt:'0'}</b><div class="actions">
 ${pageNo?btn('jPage',tr('← Previous','← Précédent'),String(pageNo-1)):''}
 ${offset+12<cnt?btn('jPage',tr('Next →','Suivant →'),String(pageNo+1)):''}</div></div>`;
 return pager+(cnt?`<div class="j-cards">${rows.slice(offset,offset+12).map(({r,b})=>`<button class="j-card" data-a="jOpen" data-v="${b.ref}">
 <span class="tag accent">${b.ref} &nbsp; · &nbsp; ${esc(typeLabel(b.code))}</span>
 <strong>${esc(journeyName(b))}</strong><span>${esc(jRole(r))} · ${esc(r.name)}</span>
 <span class="j-line"><span>${b.steps.length} ${tr('steps','étapes')}</span><b>${attempts.has(b.ref)?tr('Continue','Continuer'):tr('Explore','Explorer')} →</b></span>
 </button>`).join('')}</div>`:`<div class="panel">${tr('No matching journeys.','Aucun parcours trouvé.')} ${btn('jClear',tr('Clear filters','Effacer les filtres'),'','quiet')}</div>`)+(cnt>6?pager:'')
}
function journeyDirectory(){
 return `<div class="directory j-dir" lang="${dirLang}-CA"><section class="banner"><div><div class="tag">kOA Workflow &nbsp; / &nbsp; ${tr('10 sectors · 100 roles','10 secteurs · 100 rôles')}</div>
 <h1>${tr('500 journeys','500 parcours de travail')}</h1>
 <p>${tr('Explore five tasks per role. Follow the evidence, handle an interruption or practise on your own. Case notes are in French.','Explorez cinq tâches par rôle. Suivez les preuves, résolvez un incident ou faites votre propre essai.')}</p></div>
 <div class="actions">${window.top===window.self?btn('directoryLang',tr('Français','English'),'','bright'):''}${btn('mode',tr('100 roles','100 rôles'),'100 roles','ghost')}</div></section>
 <div class="j-filters">
 <input type="search" id="jSearch" aria-label="${tr('Search journeys','Chercher un parcours')}" placeholder="${tr('Job, task, name, W021-03…','Métier, tâche, nom, W021-03…')}" maxlength="100" value="${esc(jq)}">
 <select id="jSector" aria-label="${tr('Sector','Secteur')}">${opt('',tr('All sectors','Tous les secteurs'))+dirGroups.map(([a,b])=>opt(b,tr(a,b),sectorFilter===b)).join('')}</select>
 <select id="jType" aria-label="${tr('Structure','Structure')}">${opt('',tr('All structures','Toutes les structures'))+['W','P','S','R','T'].map(k=>opt(k,typeLabel(k),typeFilter===k)).join('')}</select>
 ${btn('jClear',tr('Clear','Effacer'))}</div>
 <div id="jList" aria-live="polite">${journeyList()}</div></div>`;
}
function journeyBrowse(q=''){
 jq=q;sectorFilter=typeFilter='';pageNo=0;modal.close();mode='Journeys';render();window.scrollTo(0,0);
}
function journeyKey(ref){return key+'journey.'+ref}
function savedJourney(ref){
 if(attempts.has(ref))return attempts.get(ref);
 if(window.top!==window.self)return null;
 try{
  const b=JSON.parse(localStorage.getItem(journeyKey(ref)));
  if(b&&b.id===journeyIndex.get(ref).b.book.id&&JSON.stringify(b.editions[0].spec)===JSON.stringify(journeyIndex.get(ref).b.book.editions[0].spec)){
   F.replay(b);attempts.set(ref,b);return b
  }
 }catch{}
 return null
}
function saveJourney(){
 if(cursor>=0)return;
 attempts.set(journey,book);autoSave=false;
 if(window.top===window.self)try{localStorage.setItem(journeyKey(journey),JSON.stringify(book));autoSave=true}catch{}
}
function rememberJourney(){
 if(!journey)return;
 lastViews.set(journey,{cursor,sel});
}
function openJourney(ref){
 clearTimeout(timer);$('toast').classList.remove('show');
 if(!journeyIndex.has(ref))return;
 const prev=lastViews.get(ref),own=savedJourney(ref);
 const target=prev?prev.cursor:(own?-1:0);
 showJourney(ref,target,prev?.sel);window.scrollTo(0,0)
}
function showJourney(ref,n,k){
 const {b}=journeyIndex.get(ref),base=b.book,ed=base.editions[0],events=ed.events;
 let run,target=k;
 if(n<0){run=savedJourney(ref);if(!run)return;n=-1}
 else if(n===events.length+1){
  const step=b.correction, actor=F.replay(base).by[step].actor;
  run=F.event(base,{type:'reopen',id:step,actor,note:tr('The source record has changed.','La pièce de départ a changé.')});target=target||step
 }else{
  n=Math.min(events.length,n);
  run={...base,editions:[{spec:ed.spec,events:events.slice(0,n)}]};
  target=target||events[n-1]?.id||b.steps[0].k
 }
 mode='Studio';role='';use(run,target,false,ref,n)
}
function jTop(){
 const {r,b}=journeyIndex.get(journey);
 return `<div class="j-top"><div><div class="tag accent">${b.ref} &nbsp; / &nbsp; ${esc(jRole(r))} &nbsp; / &nbsp; ${esc(typeLabel(b.code))}</div>
 <h1>${esc(journeyName(b))}</h1><p lang="fr-CA">${esc(b.trigger)}</p></div>
 <div class="actions">${btn('jBrowse','← '+journeysLabel())}
 <select id="jSwitch" aria-label="${tr('Five journeys','Cinq parcours')}">${r.stories.map(q=>opt(q.ref,q.ref.slice(-2)+' · '+journeyName(q),q.ref===journey)).join('')}</select></div></div>`
}
function jToolbar(b){
 const events=b.book.editions[0].events,n=events.length,manual=cursor<0;
 const stop=events.findIndex(e=>e.type==='block')+1;
 const preset=(i,t)=>btn('jSeek',t,String(i),cursor===i?'j-on':'');
 const own=!!savedJourney(journey);
 return `<div class="j-tools"><div class="actions">
 ${preset(0,tr('Start','Départ'))+preset(stop,tr('Incident','Incident'))+preset(n,tr('Resolution','Résolution'))+preset(n+1,tr('Correction','Correction'))}
 </div><div class="actions">${manual?pill(tr('My attempt','Mon essai'),'done'):(own?btn('jMine',tr('My attempt','Mon essai'),'','quiet'):'')+btn('jTake',tr('Take over here','Prendre la main'),'','primary')}</div></div>`
}
function jNote(action){
 const {b}=journeyIndex.get(journey),s=b.steps.find(x=>x.k===sel),a=g.by[sel];
 const pair={accept:[tr('Record evidence','Accepter la preuve'),tr('Evidence','Preuve')],block:[tr('Put on hold','Suspendre'),tr('What is missing?','Que manque-t-il ?')],resume:[tr('Resume work','Reprendre le travail'),tr('What was corrected?','Quelle correction a été apportée ?')],reopen:[tr('Reopen','Rouvrir'),tr('Reason','Motif')]}[action];
 const sample=b.book.editions[0].events.find(e=>e.id===sel&&e.type===action);
 const invalid=F.children(g,sel).filter(k=>g.state[k]);
 show(pair[0],`<b>${sel} · ${esc(s.who)}</b><p>${esc(s.act)}</p>
 ${action==='reopen'?field(tr('Steps to revisit','Étapes à reprendre'),invalid.join(', ')):''}
 ${sample?btn('jFill',tr('Use the example','Utiliser l’exemple'),action,'quiet'):''}
 <form id="note" data-type="${action}">${area('memo',pair[1],'',900)}
 ${action==='accept'&&a.guard?`<label class="inline"><input type="checkbox" id="confirm" required> ${tr('I confirm this step as','Je confirme cette étape pour le rôle')} ${esc(s.who)}.</label>`:''}
 <button class="primary">${pair[0]}</button></form>`)
}
function jPanel(b,r){
 const events=b.book.editions[0].events,n=events.length,done=g.complete;
 const s=b.steps.find(x=>x.k===sel),st=state(sel),latest=g.log.at(-1);
 const current=cursor>0&&latest.id===sel?latest:null,who=k=>b.steps.find(x=>x.k===k).who;
 const labels=journeyLabels();
 const links=keys=>keys.map(k=>btn('step',k+' · '+who(k),k,'j-ref')).join(' ');
 const manual=cursor<0;
 const evt=current?`<div class="j-event ${['reopen','block'].includes(current.type)?'j-err':''}" aria-live="polite">
 <div class="tag">${esc(journeyEvents()[current.type])} &nbsp; / &nbsp; ${current.id} · ${esc(who(current.id))}</div>
 <p>${esc(current.note)}</p>
 ${current.type==='reopen'?field(tr('Reopened','À reprendre'),current.invalid.join(' · '))+field(tr('Preserved','Conservé'),g.steps.filter(x=>state(x.id)==='done').map(x=>x.id).join(' · ')||'—'):''}</div>`:'';
 const jrow=manual?'':`<div class="j-run"><button data-a="jBack" ${cursor===0?'disabled':''}>${tr('← Back','← Retour')}</button>
 <small>${Math.min(n,cursor)} / ${n}</small>${btn('jNext',cursor>=n?tr('Replay','Rejouer'):current?.type==='block'?tr('Resume →','Reprendre →'):tr('Next →','Suivant →'),'','primary')}</div>`;
 const action=st==='ready'?btn('accept',g.by[sel].guard?tr('Sign off','Confirmer'):tr('Accept','Accepter'),'','primary')+btn('block',tr('Put on hold','Suspendre')):st==='blocked'?btn('resume',tr('Resume work','Reprendre le travail'),'','primary'):st==='done'?btn('reopen',tr('Reopen','Rouvrir'),'','danger'):'';
 return `<div class="grid j-grid">
 <aside class="panel rail"><div class="row"><h3>${tr('Steps','Étapes')}</h3>${pill(g.done+' / '+g.steps.length,'ready')}</div><div id="list">${b.steps.map(x=>`<button class="item ${sel===x.k?'active':''}" data-a="step" data-v="${x.k}"><span class="code ${state(x.k)}">${x.k}</span><span><b>${esc(x.who)}</b><small>${esc(x.act)}</small></span></button>`).join('')}</div></aside>
 <article class="panel focus" id="focus">
 ${jrow}${evt}
 <div class="actions">${pill(sel,'ink')+pill(labels[st],st)+(g.by[sel].guard?pill(tr('Sign-off','À confirmer'),'guard'):'')}</div>
 <div class="tag accent gap">${esc(s.who)}</div><h2>${esc(s.act)}</h2>
 ${g.state[sel]&&(!current||current.id!==sel)?field(st==='blocked'?tr('Hold reason','Motif de suspension'):tr('Evidence','Preuve'),g.state[sel].note):''}
 ${st==='wait'?field(tr('Waiting for','En attente de'),g.by[sel].needs.filter(k=>state(k)!=='done').join(' · ')):''}
 ${manual?`<div class="actions">${action}</div>`:''}
 ${done?`<div class="hint"><b>${tr('All steps accepted','Toutes les étapes sont acceptées')}</b><p>${esc(g.state[b.steps.at(-1).k].note)}</p></div>`:''}
 <div class="j-transfer"><b>${tr('Receives from','Reçoit de')}</b>${links(g.by[sel].needs)||tr('Start','Départ')}</div>
 <div class="j-transfer"><b>${tr('Passes to','Transmet à')}</b>${links(g.next[sel])||tr('End of branch','Fin de branche')}</div>
 <details><summary>${tr('Example evidence','Exemple de preuve')}</summary><p>${esc(events.find(e=>e.id===sel&&e.type==='accept').note)}</p></details></article>
 <aside class="panel settings"><h3>${tr('Ready now','Travail disponible')}</h3><div class="j-ready">${links(g.ready)||tr('No ready steps','Aucune étape disponible')}</div>
 ${g.steps.some(x=>state(x.id)==='blocked')?`<h3>${tr('On hold','En suspens')}</h3>${links(g.steps.filter(x=>state(x.id)==='blocked').map(x=>x.id))}`:''}
 <hr>${field(tr('Sharing limits','Diffusion'),b.limit)}
 ${b.code==='W'?field(tr('Field measure','Mesure sur le terrain'),r.measure):''}
 <small>${tr('Fictional case. Original notes and evidence are in French.','Simulation fictive. Les pièces restent dans le simulateur.')}</small>
 <div class="actions gap">${btn('export',tr('Save session','Exporter la séance'),'session')+btn('mode',tr('History','Historique'),'History','quiet')}</div>
 </aside></div>`
}
function journeyStudio(){
 const {r,b}=journeyIndex.get(journey);
 return `<div lang="${dirLang}-CA">${jTop()+jToolbar(b)+flow()+jPanel(b,r)}</div>`
}
function jHistory(){
 const {b}=journeyIndex.get(journey);
 return `<section class="panel"><div class="row"><h2>${tr('Run history','Historique du parcours')}</h2>${btn('mode','← Studio','Studio')}</div>${g.log.slice(1).map(e=>`<div class="lane"><b class="code">${e.id}</b><div><b>${esc(journeyEvents()[e.type])} · ${esc(b.steps.find(s=>s.k===e.id).who)}</b><p>${esc(e.note)}</p>${e.invalid.length?pill(e.invalid.join(' · '),'blocked'):''}</div></div>`).join('')||tr('No events yet','Aucun événement pour le moment')}</section>`
}
function journeyAction(a,v){
 if(a==='jBrowse'){if(v)journeyBrowse(v);else{mode='Journeys';render();window.scrollTo(0,0)}return true}
 if(a==='jOpen'){openJourney(v);return true}
 if(a==='jClear'){journeyBrowse();return true}
 if(a==='jPage'){pageNo=+v;$('jList').innerHTML=journeyList();$('jList').scrollIntoView();return true}
 if(!journey)return false;
 const {b}=journeyIndex.get(journey);
 if(a==='jMine'){showJourney(journey,-1);return true}
 if(a==='jTake'){
  if(savedJourney(journey)&&!confirm(tr('Replace your attempt for this journey? Export it first to keep a copy.','Remplacer votre essai de ce parcours ? Exportez-le d’abord pour garder une copie.')))return true;
  const next=g.ready[0]||sel;
  use(book,state(sel)==='blocked'?sel:next,false,journey,-1);return true
 }
 if(a==='jSeek'||a==='jBack'||a==='jNext'){
  const n=b.book.editions[0].events.length;
  showJourney(journey,a==='jSeek'?+v:a==='jBack'?Math.max(cursor-1,0):cursor>=n?0:cursor+1);return true
 }
 if(a==='jFill'){$('memo').value=b.book.editions[0].events.find(x=>x.id===sel&&x.type===v).note;return true}
 if(['accept','resume','reopen','block'].includes(a)&&cursor<0){jNote(a);return true}
 return false
}
$('app').addEventListener('input',e=>{if(e.target.id==='jSearch'){jq=e.target.value;pageNo=0;$('jList').innerHTML=journeyList()}});
$('app').addEventListener('keydown',e=>{if(e.target.id==='jSearch'&&e.key==='Enter'){e.preventDefault();$('jList').querySelector('.j-card')?.click()}});
$('app').addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='jSwitch')return openJourney(el.value);
 if(el.id==='jSector'||el.id==='jType'){if(el.id==='jSector')sectorFilter=el.value;else typeFilter=el.value;pageNo=0;$('jList').innerHTML=journeyList()}
});
// In the embedded Studio the sandbox disables native submissions, even when a
// form handler would cancel them. Keep validation and dispatch a local event only.
if(window.top!==window.self){
 modal.addEventListener('click',e=>{
  const control=e.target.closest('button,input');
  if(control?.type!=='submit'||!control.form)return;
  e.preventDefault();
  if(control.form.reportValidity())control.form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))
 });
}
function jLayout(){
 const {b}=journeyIndex.get(journey);
 const titles=new Map(b.steps.map(s=>[s.k,s.who]));
 const actors=[...new Set(titles.values())];
 const visible=!role?b.steps:b.steps.filter(s=>s.who===role);
 const links=ids=>ids.map(k=>btn('step',k+' · '+titles.get(k),k,'j-ref')).join(' ');
 return '<article class="panel"><div class="row"><h2>'+tr('Handoffs','Circulation de l’information')+'</h2>'+btn('mode','← Studio','Studio')+'</div>'+
 '<div class="actions">'+['',...actors].map(person=>btn('role',person||tr('Everyone','Tout le monde'),person,role===person?'primary':'')).join('')+'</div>'+
 visible.map(s=>{
  const k=s.k,st=state(k),node=g.by[k];
  return '<div class="lane">'+btn('step',k,k,'code '+st)+'<div><b>'+esc(s.who)+' · '+esc(s.act)+'</b> '+pill(journeyLabels()[st],st)+
   '<p>'+tr('Receives from','Reçoit de')+' '+(links(node.needs)||tr('Start','Départ'))+'</p>'+
   (g.state[k]?field(st==='done'?tr('Accepted evidence','Preuve acceptée'):tr('Hold reason','Motif de suspension'),g.state[k].note):'')+
   '<p>'+tr('Passes to','Transmet à')+' '+(links(g.next[k])||tr('End of branch','Fin de branche'))+'</p></div></div>'
 }).join('')+field(tr('Sharing limits','Diffusion'),b.limit)+'</article>';
}
