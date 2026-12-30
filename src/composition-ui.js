function compositionTrace(t){
 return `<details open><summary>Composition provenance</summary>${field('Work item / version',t.workItem+' @ '+t.version)+field('Scope',t.scope)+field('Purpose',t.purpose)+field('Explicit designation',t.authority?t.authority.reference||'Missing — review required':'Not required by this template')}${t.dependencyReasons.map(x=>field(x.from,x.why)).join('')}<div class="field"><div class="tag">Source decisions</div>${t.sourceRefs.map(x=>btn('jump',x,x.replace('/','|'),'quiet')).join(' ')}</div></details>`;
}
function generatedPanel(){
 const c=g.c.generated;if(!c)return '';
 const tasks=g.recoveries||[];
 return `<section class="panel composition-panel"><div class="row"><h2>Generated example · review required</h2>${c.input.template==='street'?btn('public','Resident notice preview','','primary'):''}</div>
 ${field('Work item',c.input.workItem+' @ '+c.input.version)}
 ${F.handoffStatus(g).map(h=>`<div class="hint"><b>Assigned owner · ${esc(h.owner)}</b><p>${esc(h.accepted?'Accepted by '+h.candidate:'Proposed receiver: '+h.candidate+' · not yet accepted')}</p>${btn('step','Inspect handoff',h.id,'quiet')}</div>`).join('')}
 ${c.gaps.length?`<details open><summary>${c.gaps.length} input gaps to review</summary><ul>${c.gaps.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul><small>Evidence references are candidate inputs, not accepted proof. Record new fictional evidence for missing items.</small></details>`:''}
 ${tasks.length?`<h3>Recovery tasks</h3>${tasks.map(t=>`<div class="lane"><b class="code">${t.id}</b><div><b>${esc(t.kind==='refusal'?'Refused handoff':'Notice correction')} · ${esc(t.status)}</b>${field('Assigned owner',t.owner)+field('Open at',t.station)+field('Action',t.action)}${t.status==='pending'?btn('recoverTask','Record recovery',t.step,'primary'):field('Recovery evidence',t.note)} ${btn('step','Affected step '+t.step,t.step,'quiet')}</div></div>`).join('')}`:''}</section>`;
}
function publicPreview(){
 const notices=F.publicNotice(g).notices;
 show('Resident notice · simulation',`<p>Only the proposed public view is displayed. Internal evidence and staffing details are excluded.</p>${notices.map(n=>`<section class="panel"><h3>Section ${esc(n.section)}</h3>${field('Status',n.status)}${n.noticeVersion?field('Notice version',n.noticeVersion)+field('Timing',n.timing)+field('Access',n.access)+field('Feedback route',n.feedback):''}</section>`).join('')||'<p>No approved notice has been published in this rehearsal.</p>'}${btn('export','Export public notice only','public','primary')}`);
}
function compositionInput(i=0, supplied=null){
 const input=supplied||DATA.compositionExamples[i]||DATA.compositionExamples[0];
 show('Compose from explicit inputs',`<p>Choose a fictional starting input, then edit the outcome, named roles, channels, work item, scope, versions, evidence and explicit authority references. Missing designations stay review gaps. The same input produces the same graph.</p>
 <div class="actions">${DATA.compositionExamples.map((x,k)=>btn('compositionExample',x.title,String(k),x===input?'primary':'')).join('')}</div>
 <form id="composeInput"><label>Composition input · JSON<textarea id="scenarioInput" rows="18" required spellcheck="false">${esc(JSON.stringify(input,null,2))}</textarea></label>
 <button class="primary">Generate review draft</button></form>`,true);
}
function recoveryNote(){
 const t=g.recoveries.find(x=>x.step===sel&&x.status==='pending');
 if(!t)throw Error('No pending recovery task.');
 show('Recovery · '+t.id,` ${field('Assigned owner',t.owner)+field('Open at',t.station)+field('Action',t.action)}
 <form id="note" data-type="recover">${area('memo','Fictional recovery evidence','',900)}<label class="inline"><input type="checkbox" id="confirm" required> I confirm the recovery in the role of ${esc(t.owner)}.</label><button class="primary">Record recovery</button></form>`);
}
