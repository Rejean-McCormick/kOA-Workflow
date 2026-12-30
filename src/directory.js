// English simulations with a bilingual route finder.
let dirLang='en',dirQuery='',dirGroup='',dirFilter='all',dirPage=0;
const tr=(en,fr)=>dirLang==='fr'?fr:en;
const dirGroups=Array.from(new Map(DATA.roleCases.map(c=>[c.profile.group,c.profile.groupFr])));
const dirTiers=[
 ['all','All roles','Tous les rôles'],['trial','12 to try first','12 à essayer'],['koali','Koali links','Liens Koali'],
 ['large','50,000+ jobs','50 000 emplois et plus'],['Everyday life','Daily life','Vie quotidienne'],
 ['Workplace','Workplace','Milieu de travail'],['Public trust','Public trust','Responsabilité publique']];
function matchingCases(){
 const q=textOf(dirQuery.trim()).split(/\s+/);
 const arr=DATA.roleCases.filter(c=>{
   const p=c.profile;
   if(dirGroup&&dirGroup!==p.group)return false;
   if(dirFilter==='trial'?!p.starter:dirFilter==='koali'?!p.origins.some(x=>x.world.startsWith('ksm-')):dirFilter==='large'?!(p.employment?.people>=50000):dirFilter!=='all'&&p.audience!==dirFilter)return false;
   const corpus=textOf([c.id,c.title,p.role,p.roleFr,p.missionFr,p.group,p.groupFr,c.hook,c.finish,c.condition.title,c.condition.pattern,...c.systems,...c.steps.map(s=>s.pattern),...p.origins.map(x=>x.name+' '+x.world+' '+x.part)].join(' '));
   return q.every(x=>corpus.includes(x));
 });
 if(dirFilter==='large')arr.sort((a,b)=>b.profile.employment.people-a.profile.employment.people);
 return arr;
}
function directory(){
 return `<div class="directory">
 <section class="banner"><div><div class="tag">kOA-Workflow &nbsp; / &nbsp; 1.2.1 &nbsp; / &nbsp; ${tr('Role library','Bibliothèque de rôles')}</div>
 <h1>${tr('100 roles, 500 journeys','100 rôles, 500 parcours')}</h1>
 <p>${tr('Choose a role, follow the handoffs and see what changes when work is interrupted.','Choisissez un rôle, suivez les relais et simulez un imprévu. Chaque rôle propose cinq exercices.')}</p></div>
 <div class="actions">${btn('directoryLang',tr('Index français','English index'),'','bright')+btn('cases',tr('14 workshops ↗','14 ateliers ↗'),'','ghost')}</div></section>
 <div class="filters"><input type="search" id="findRole" aria-label="Role search" placeholder="${tr('Search roles, tasks or apps…','Rôle, tâche ou application…')}" value="${esc(dirQuery)}">
 <select id="roleGroup" aria-label="Sector">${opt('',tr('All 10 sectors','Les 10 secteurs'))+dirGroups.map(([a,b])=>opt(a,tr(a,b),dirGroup===a)).join('')}</select>
 ${btn('selection',tr('How we chose','Critères de sélection'),'','quiet')}</div>
 <div class="actions chips">${dirTiers.map(([k,a,b])=>btn('directoryFilter',tr(a,b),k,dirFilter===k?'primary':'')).join('')}</div>
 <div id="roleResults" aria-live="polite">${roleResults()}</div>
 </div>`
}
function roleResults(){
 const found=matchingCases(),total=found.length,last=Math.max(0,Math.ceil(total/12)-1);
 dirPage=Math.min(last,dirPage);
 const pager=`<div class="row dirpager"><b>${total?(1+dirPage*12)+'–'+Math.min(total,dirPage*12+12)+' / '+total:'0'}</b>
 <div class="actions">${dirPage?btn('directoryPage',tr('← Previous','← Précédent'),String(dirPage-1)):''}
 ${dirPage<last?btn('directoryPage',tr('Next →','Suivant →'),String(dirPage+1)):''}</div></div>`;
 const note=dirFilter==='large'?`<p class="scope-note">${tr('Québec, 2024. Figures describe the full occupational group. Select a role to see the source.','Emploi au Québec en 2024. Chaque effectif vise le groupe professionnel complet. La source figure dans la fiche.')}</p>`:'';
 return note+pager+`<div class="rolegrid">${found.slice(dirPage*12,dirPage*12+12).map(c=>{
   const p=c.profile,koali=p.origins.some(x=>x.world.startsWith('ksm-'));
   const label=dirFilter==='large'?p.employment.people.toLocaleString(tr('en-CA','fr-CA')):koali?'Koali':p.starter?tr('Try first','À essayer'):'';
   return `<article class="rolecard"><div class="row"><span class="tag accent">${p.id} · ${esc(tr(p.group,p.groupFr))}</span>${label?pill(label,'guard'):''}</div>
   <div><h3>${esc(tr(p.role,p.roleFr))}</h3><p>${esc(tr(c.title,p.missionFr))}</p></div>
   <div class="row"><small>${c.steps.length} ${tr('steps','étapes')} · ${c.roles.length} ${tr('roles','rôles')}</small>
   <div class="actions">${btn('jBrowse',tr('5 journeys','5 parcours'),c.id,'openrole')+btn('profile',tr('Brief','Fiche'),c.id,'quiet')+btn('case',tr('Open →','Ouvrir →'),c.id,'openrole')}</div></div></article>`
 }).join('')}</div>`+(total>6?pager:'')+(total?'':`<div class="panel">${btn('directoryClear',tr('No matches · Clear filters','Aucun résultat · Effacer les filtres'))}</div>`)
}
function roleSources(c){
 const p=c.profile,info=p.employment;
 return (p.origins.length?`<h3>Related workshop roles</h3><p>These links point to the original workshops. Each role exercise is a separate design.</p>${p.origins.map(x=>`<div class="lane"><div>${btn('jump',x.step+' ↗',x.world+'|'+x.step,'quiet')}</div><div><b>${esc(x.name+' · '+x.part)}</b><small>${esc(F.cases[x.world].title+' · '+(x.kind==='direct'?'shared role':'related function'))}</small></div></div>`).join('')}`:'')
 +(info?`<h3>Québec · 2024</h3><p>${info.people.toLocaleString('en-CA')} people employed in the broader group · ${esc(info.label)}. This figure covers the occupational group, which may include other roles.</p><a href="${esc(info.source)}" target="_blank" rel="noopener noreferrer">Québec · ${esc(info.code)} ↗</a>`:'')
}
function profile(k){
 const c=F.cases[k],p=c.profile;
 show(k+' · '+tr(p.role,p.roleFr),`${title(tr(p.group,p.groupFr),tr(c.title,p.missionFr))}<p>${esc(c.hook)}</p>
 <div class="actions">${btn('case',tr('Open workflow →','Ouvrir le parcours →'),k,'primary')+btn('roleTrial',tr('Rehearse the interruption','Simuler l’imprévu'),k)}</div>
 ${field('Why this role',p.why)+field('Finish condition',c.finish)+field('Audience and limits',p.boundary)+field('Measure',c.measure)}
 <div class="hint">${field('Interruption before '+c.condition.before,c.condition.title)+field('Recovery',c.condition.recovery)}</div>
 <h3>Handoffs</h3>${c.steps.map(s=>`<div class="lane"><b class="code">${s.id}</b><div><b>${esc(s.actor)}</b><p>${esc(s.action)}</p><small>${esc(s.proof)}</small></div></div>`).join('')}
 ${roleSources(c)}`);
}
function showMethod(){
 show(tr('Why these 100 roles?','Pourquoi ces 100 rôles ?'),tr(
 `<p>We grouped similar roles from 13 Koali workshops, then chose additional roles for the services they use or provide. Ten sectors each contribute ten distinct decisions to practise.</p><p><b>16</b> roles cover daily life, <b>47</b> cover work and <b>37</b> focus on public responsibility or professional trust. Each has one primary use. These are editorial choices.</p><p>44 roles link to Québec occupational groups with 2024 figures. The 50,000+ view uses the entire group. Missing data means no match was selected. Public office and unpaid care remain represented regardless of headcount.</p><p>Start with twelve contrasting exercises to test access, handoffs, exceptions and accountable decisions. All simulations use fictional information.</p>`,
 `<p>Nous avons regroupé les rôles semblables de 13 ateliers Koali, puis ajouté les personnes qui utilisent ou assurent les services. Chacun des 10 domaines propose 10 situations distinctes.</p><p><b>16</b> rôles illustrent la vie quotidienne, <b>47</b> le travail et <b>37</b> la responsabilité publique ou professionnelle. Chaque rôle a un usage principal. Cette répartition est un choix éditorial.</p><p>44 rôles sont reliés à des groupes professionnels du Québec pour 2024. Le filtre de 50 000 emplois porte sur le groupe entier. Une donnée absente indique qu’aucun rapprochement n’a été retenu. Les élus et les proches aidants ont aussi leur place.</p><p>Les 12 premiers essais couvrent l’accès, les relais, les imprévus et la prise de décision. Utilisez des données fictives.</p>`))
}
function directoryAction(a,k){
 if(a==='profile'){profile(k);return true}
 if(a==='roleTrial'){
   const b=get(k)||F.fresh(k), run=F.replay(b);
   if(!run.spec.rules.length){
     const next=F.revise(b,{...run.spec,rules:['R1']}),test=F.replay(next);
     if(test.invalid.length&&!confirm('This rehearsal resets '+test.invalid.join(', ')+'. Continue?'))return true;
     mode='Studio';role='';use(next,'R1')
   }else{mode='Studio';role='';use(b,'R1')}
   return true
 }
 if(a==='selection'){showMethod();return true}
 if(a==='directoryLang')dirLang=dirLang==='en'?'fr':'en';
 else if(a==='directoryPage'){dirPage=Number(k);$('roleResults').innerHTML=roleResults();$('roleResults').scrollIntoView();return true}
 else if(a==='directoryClear'){dirQuery=dirGroup='';dirFilter='all';dirPage=0}
 else if(a==='directoryFilter'){dirFilter=k;dirPage=0}
 else return false;
 render();return true;
}
$('app').addEventListener('input',e=>{
 if(e.target.id==='findRole'){dirQuery=e.target.value;dirPage=0;$('roleResults').innerHTML=roleResults()}
});
$('app').addEventListener('change',e=>{
 if(e.target.id==='roleGroup'){dirGroup=e.target.value;dirPage=0;$('roleResults').innerHTML=roleResults()}
});
