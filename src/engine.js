/* kOA · Workflow Studio. Pure engine with no persistence or network access. */
'use strict';
function createWorkflow(data) {
  const composer=(typeof module!=='undefined'&&module.exports?require('./composer'):createScenarioComposer)(data);
  const index = a=>Object.fromEntries(a.map(x=>[x.id,x]));
  const patterns=index(data.patterns), principles=index(data.principles), operations=index(data.operations);
  const cases=index([...data.cases,...(data.roleCases||[])]);
  const conditions=id=>cases[id].profile?[cases[id].condition]:data.rules[id];
  const check=(ok,msg)=>{if(!ok)throw new Error(msg)};
  const named=(obj,id)=>typeof id==='string'&&Object.hasOwn(obj,id)?obj[id]:null;
  const str=(s,n=700)=>typeof s==='string'&&s.trim().length>0&&s.length<=n;
  const arr=(x,max)=>Array.isArray(x)&&x.length<=max;
  const distinct=a=>a.length===new Set(a).size;
  const validSet=(a,cap)=>arr(a,cap)&&distinct(a);
  const shape=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).every(k=>keys.split(' ').includes(k));
  const format='koa.workflow/1.0';
  function fresh(id,custom=null){
    return {format,id,editions:[{spec:{rules:[],inserts:[],custom},events:[]}]};
  }
  function manual(x) {
    check(shape(x,'id pattern actor place action proof needs guard before result recovery visible entry')&&named(patterns,x.pattern),'Unknown pattern or unexpected field.');
    check(str(x.actor,80)&&str(x.place,160)&&str(x.action)&&str(x.proof)&&typeof x.guard==='boolean','Provide an owner, station, action, evidence and checkpoint setting.');
    const p=patterns[x.pattern];
    check((x.entry==null||str(x.entry))&&(x.visible==null||str(x.visible))&&(x.result==null||str(x.result))&&(x.recovery==null||str(x.recovery)),'Check the entry condition, outcome, visibility and recovery.');
    return {...x,stage:'T0',when:'On demand',question:x.entry||p.entry,result:x.result||p.exit,recovery:x.recovery||p.recovery,visible:x.visible||'Specify who may see this result before sharing.',alternative:'',source:'manual'};
  }
  function fromScratch(c){
    check(shape(c,'title hook finish steps composition')&&str(c.title,120)&&str(c.hook)&&str(c.finish)&&arr(c.steps,80)&&c.steps.length,'Provide a title, starting condition, outcome and at least one pattern.');
    const steps=c.steps.map(s=>{
      check(/^L[0-9]{2,4}$/.test(s.id)&&!Object.hasOwn(s,'before'),'Invalid custom step ID.');
      return manual(s);
    });
    const generated=Object.hasOwn(c,'composition')?composer.compose(c.composition):null;
    if(generated){
      // The explicit input is replayed to verify protected graph semantics. Narrative and stations are editable.
      check(steps.length===generated.custom.steps.length,'Generated steps cannot be added or removed. Change the saved input and recompose.');
      const expected=index(generated.custom.steps);
      for(const s of steps){
        const t=named(expected,s.id);
        check(t&&['actor','pattern','guard','needs'].every(k=>JSON.stringify(s[k])===JSON.stringify(t[k])),'Protected generated owner, pattern, checkpoint or dependency changed at '+s.id+'. Recompose from explicit inputs.');
        s.trace=generated.trace[s.id];
      }
    }
    const names=[...new Set(steps.map(s=>s.actor))];
    if(generated)for(const h of Object.values(generated.handoffs))if(!names.includes(h.backup))names.push(h.backup);
    const roles=names.map(name=>({name,role:generated?'Proposed scenario role':'Local owner',entry:steps.find(s=>s.actor===name)?.place||Object.values(generated.handoffs).find(h=>h.backup===name).station,limit:generated?'Explicit scenario designation only; no real authority or access implied.':'Agree on the scope and audience with this role.',resume:generated?c.composition.workItem+' @ '+c.composition.version+' · Last accepted evidence, current scope and outstanding work.':'Last accepted evidence and outstanding work.'}));
    const tests=generated?[
      ...(c.composition.template==='street'?[{event:'One section is ready; another is waiting.',response:'Review only the permitted section; the whole-street decision waits.',proof:'Independent finding and access prerequisites.'},...(c.composition.interruptions.includes('finding-withdrawal')?[{event:'A published finding is withdrawn.',response:'Reopen the affected finding; its dependent publication becomes invalid and a correction task is created.',proof:'Unaffected decisions survive; correction owner and previous evidence remain in history.'}]:[])]:[]),
      ...(c.composition.interruptions.includes('handoff-refusal')?[{event:'The receiving lead declines the handoff.',response:'Outgoing owner resolves the refusal and the designated alternate explicitly accepts.',proof:'Responsibility remains with the outgoing owner until acceptance.'}]:[])]:[];
    return {id:'custom',number:0,domain:generated?'Generated example · Review required':'Original workflow',title:c.title,hook:c.hook,finish:c.finish,start:c.hook,measure:'Measure elapsed time from intake to final evidence, excluding rehearsals.',discussion:'Who can verify whether the outcome was useful?',roles,systems:generated?[...new Set(Object.values(c.composition.channels))]:[],tests,steps,stages:[{id:'T0',title:'Custom workflow',tasks:[]}],...(generated?{generated:{input:c.composition,trace:generated.trace,handoffs:generated.handoffs,publications:generated.publications,gaps:generated.gaps}}:{})};
  }
  // Keep the narrative in reading order. Dependencies determine readiness.
  function graph(steps) {
    check(arr(steps,120)&&steps.length&&distinct(steps.map(s=>s.id)),'Missing or duplicate step IDs.');
    const by=index(steps), next={}, levels={}, rank=[], indeg={}, queue=[];
    for(const s of steps){
      check(typeof s.id==='string'&&/^[DRXL][0-9]{1,4}$/.test(s.id)&&validSet(s.needs,100),'Invalid step ID or links.');
      next[s.id]=[];indeg[s.id]=s.needs.length;
      if(!s.needs.length)queue.push(s.id);
    }
    for(const s of steps)for(const n of s.needs){
      check(named(by,n),'Missing prerequisite for '+s.id);next[n].push(s.id);
    }
    for(let i=0;i<queue.length;i++){
      const id=queue[i], level=1+Math.max(0,...by[id].needs.map(k=>levels[k]));
      levels[id]=level;(rank[level-1]??=[]).push(id);
      for(const kid of next[id])if(--indeg[kid]===0)queue.push(kid);
    }
    check(queue.length===steps.length,'Dependency cycle. Use Reopen to model rework.');
    const edges=steps.flatMap(s=>s.needs.map(from=>({from,to:s.id,relay:by[from].actor!==s.actor,move:by[from].place!==s.place})));
    const stats={steps:steps.length,roles:new Set(steps.map(s=>s.actor)).size,links:edges.length,depth:rank.length,
      relays:edges.filter(e=>e.relay).length,changes:edges.filter(e=>e.move).length,joins:steps.filter(s=>s.needs.length>1).length,
      forks:steps.filter(s=>next[s.id].length>1).length,guards:steps.filter(s=>s.guard).length};
    return {steps,by,next,rank,order:queue,levels,edges,stats};
  }
  function compile(id,spec){
    check(shape(spec,'rules inserts custom')&&validSet(spec.rules,5)&&arr(spec.inserts,35),'Invalid configuration.');
    const free=id==='custom', c=free?fromScratch(spec.custom):named(cases,id);
    check(c&&(free||spec.custom===null),'Unknown scenario or incompatible draft.');
    const available=free?[]:conditions(id), rules=available.filter(x=>spec.rules.includes(x.id));
    check(rules.length===spec.rules.length,'Unknown constraint for this workflow.');
    const steps=[], actors=c.roles.map(r=>r.name), anchors=c.steps.map(s=>s.id);
    for(const x of spec.inserts){
      check(!free&&/^X[0-9]{2,4}$/.test(x.id)&&anchors.includes(x.before)&&actors.includes(x.actor)&&!Object.hasOwn(x,'needs'),'Invalid insertion.');
      manual(x);
    }
    for(const original of c.steps){
      const s=free?{...original}:c.profile?{...original,source:'role'}:{...original,...data.mapping[id][original.id],source:'reference'};
      check(named(patterns,s.pattern)&&actors.includes(s.actor)&&str(s.proof)&&typeof s.guard==='boolean','Incomplete step '+s.id);
      let needs=s.needs;
      const chain=rules.filter(r=>r.before===s.id).map(r=>({...r,when:r.title,question:r.trigger,alternative:'',guard:true,source:'constraint'}))
        .concat(spec.inserts.filter(i=>i.before===s.id).map(manual));
      for(const extra of chain){
        check(named(patterns,extra.pattern)&&actors.includes(extra.actor)&&str(extra.proof),'Incomplete rule.');
        steps.push({...extra,stage:s.stage,needs});needs=[extra.id];
      }
      steps.push({...s,needs});
    }
    check(steps.length===c.steps.length+rules.length+spec.inserts.length,'Missing insertion point.');
    const g=graph(steps);
    return {...g,c,spec,available,rules,free};
  }
  const children=(g,id)=>{
    const all=new Set([id]);
    for(const n of all)for(const d of g.next[n])all.add(d);
    return [...all];
  };
  // An edition retains evidence from unaffected branches.
  function carry(old,g){
    const state={},invalid=[];
    const same=new Set();
    if(old){
      for(const id of g.order){
        const s=g.by[id],prev=old.by[id];
        if(prev&&JSON.stringify(s)===JSON.stringify(prev)&&s.needs.every(k=>same.has(k))&&
          (!g.free||(old.c.title===g.c.title&&old.c.hook===g.c.hook&&old.c.finish===g.c.finish))){
          same.add(id);if(old.state[id])state[id]=old.state[id];
        }
      }
      for(const id of Object.keys(old.state))if(!state[id])invalid.push(id);
    }
    return {state,invalid};
  }
  const pending=(g,id)=>g.recoveries?.find(t=>t.step===id&&t.status==='pending');
  const actorOf=(g,id)=>g.assigned?.[id]||g.by[id].actor;
  function authorityMissing(g,id){
    const a=g.by[id].trace?.authority;
    if(!a)return false;
    const h=g.c.generated?.handoffs[id];
    return h&&actorOf(g,id)===h.backup?!h.backupAuthority:!a.reference;
  }
  function status(g,id){
    if(g.state[id])return g.state[id].state;
    return !pending(g,id)&&!authorityMissing(g,id)&&g.by[id].needs.every(k=>g.state[k]?.state==='done')?'ready':'wait';
  }
  function recoveryTask(g,step,kind,source){
    if(pending(g,step))return;
    const meta=kind==='refusal'?g.c.generated.handoffs[step]:g.c.generated.publications[step];
    const backup=kind==='refusal'&&actorOf(g,step)!==meta.backup&&meta.backupAuthority?meta.backup:null;
    g.recoveries.push({id:'C'+String(g.recoveries.length+1).padStart(3,'0'),step,kind,source,owner:kind==='refusal'?meta.outgoing:meta.owner,station:meta.station,
      action:kind==='refusal'?(backup?'Verify the explicit standby designation and reroute the offer to '+backup+'. Outgoing owner remains assigned.':'No authorized alternate remains. Keep the outgoing assignment and obtain a new reviewed designation.'):'Withdraw or correct the affected notice; retain its former version and record the correction receipt.',
      ...(kind==='refusal'?{backup}:{}),status:'pending'});
  }
  function handoffStatus(g){
    return Object.entries(g.c.generated?.handoffs||{}).map(([id,h])=>({id,workItem:h.workItem,version:h.version,scope:h.scope,owner:g.state[id]?.state==='done'?actorOf(g,id):h.outgoing,candidate:actorOf(g,id),accepted:g.state[id]?.state==='done'}));
  }
  function publicNotice(g){
    check(g.c.generated?.input.template==='street','Only the generated street workflow has a public projection.');
    const notices=Object.entries(g.c.generated.publications).flatMap(([id,p])=>{
      if(g.state[id]?.state==='done')return [{section:p.section,noticeVersion:p.scope+' / notice '+g.publicVersions[id], timing:p.public.timing,access:p.public.access,feedback:p.public.feedback,status:'published in rehearsal'}];
      const last=g.recoveries.filter(t=>t.step===id&&t.kind==='correction').at(-1);
      return last?[{section:p.section,status:last.status==='pending'?'correction pending — prior notice no longer valid':'withdrawn — replacement not yet approved'}]:[];
    });
    return {format:'koa.public-notice/1.0',simulation:true,notices};
  }
  function apply(g,e) {
    check(shape(e,'id actor type note confirmed')&&named(g.by,e.id)&&str(e.note,900),'Provide evidence or a reason for this change.');
    const s=g.by[e.id], st=status(g,s.id), changed=[];
    if(e.type==='recover'){
      const task=pending(g,e.id);
      check(task&&task.owner===e.actor,'No pending recovery assigned to this actor.');
      check(e.confirmed===true,'Recovery requires explicit confirmation.');
      if(task.kind==='refusal'){
        check(task.backup,'No authorized alternate remains; obtain a new reviewed designation.');
        g.assigned[e.id]=task.backup;
      }
      task.status='resolved';task.note=e.note;
      return changed;
    }
    check(actorOf(g,e.id)===e.actor,'This decision belongs to '+actorOf(g,e.id)+'.');
    if(e.type==='accept'){
      check(!authorityMissing(g,e.id),'Missing explicit scenario designation.');
      check(st==='ready','Prerequisites have not been met or a correction task is pending.');
      check(!s.guard||e.confirmed===true,'This checkpoint requires explicit confirmation.');
      g.state[e.id]={state:'done',note:e.note};
      if(g.c.generated?.publications[e.id])g.publicVersions[e.id]=(g.publicVersions[e.id]||0)+1;
    }else if(e.type==='block'){
      check(st==='ready','This step cannot be blocked now.');
      g.state[e.id]={state:'blocked',note:e.note};
      if(g.c.generated?.handoffs[e.id])recoveryTask(g,e.id,'refusal',e.id);
    }else if(e.type==='resume'){
      check(st==='blocked'&&!pending(g,e.id),'This step is not blocked or its recovery task is still pending.');
      delete g.state[e.id];
    }else if(e.type==='reopen'){
      check(st==='done','Only a completed step can be reopened.');
      for(const k of children(g,e.id))if(g.state[k]){
        if(g.state[k].state==='done'&&g.c.generated?.publications[k])recoveryTask(g,k,'correction',e.id);
        delete g.state[k];changed.push(k);
      }
    }else throw new Error('Unknown event.');
    return changed;
  }
  function replay(book){
    check(shape(book,'format id editions')&&book.format===format&&arr(book.editions,250)&&book.editions.length,'Expected format koa.workflow/1.0.');
    let prev,log=[],total=0;
    for(const [i,d] of book.editions.entries()){
      check(shape(d,'spec events')&&arr(d.events,3000)&&(total+=d.events.length)<=5000,'Invalid or oversized history.');
      const g=compile(book.id,d.spec);
      if(prev&&(prev.c.generated||g.c.generated)){
        check(!!prev.c.generated===!!g.c.generated,'Keep generated drafts in a separate session.');
        check(!log.some(e=>e.type!=='edition')||JSON.stringify(prev.spec)===JSON.stringify(g.spec),'Save a new generated draft before changing inputs or prose after rehearsal has begun. Preserve the original history.');
      }
      Object.assign(g,carry(prev,g));
      if(g.c.generated){g.recoveries=prev?.recoveries||[];g.assigned=prev?.assigned||{};g.publicVersions=prev?.publicVersions||{};}
      log.push({edition:i+1,type:'edition',invalid:g.invalid,rules:d.spec.rules,inserts:d.spec.inserts.length});
      for(const e of d.events)log.push({...e,edition:i+1,invalid:apply(g,e)});
      prev=g;
    }
    prev.log=log;prev.edition=book.editions.length;
    prev.ready=prev.steps.filter(s=>status(prev,s.id)==='ready').map(s=>s.id);
    prev.done=prev.steps.filter(s=>status(prev,s.id)==='done').length;
    prev.complete=prev.done===prev.steps.length&&!prev.recoveries?.some(t=>t.status==='pending');
    return prev;
  }
  function revise(book,spec){
    return {...book,editions:[...book.editions,{spec,events:[]}]};
  }
  function event(book,e){
    const end=book.editions.at(-1);
    return {...book,editions:[...book.editions.slice(0,-1),{...end,events:[...end.events,e]}]};
  }
  function variants(id){
    const rules=conditions(id);
    return Array.from({length:1<<rules.length},(_,mask)=>rules.filter((_,i)=>mask&(1<<i)).map(r=>r.id));
  }
  function documentOf(g){
    const used=[...new Set(g.steps.map(s=>s.pattern))].map(k=>patterns[k]);
    return {...(g.c.profile?{profile:g.c.profile}:{}),...(g.c.generated?{composition:g.c.generated}:{}),format:'koa.plan/1.0',edition:g.edition||1,id:g.c.id,title:g.c.title,domain:g.c.domain,trigger:g.c.hook,start:g.c.start,finish:g.c.finish,measure:g.c.measure,discussion:g.c.discussion,systems:g.c.systems,roles:g.c.roles,stages:g.c.stages,tests:g.c.tests,steps:g.steps,edges:g.edges,levels:g.rank,stats:g.stats,
      patterns:used,principles:[...new Set(used.flatMap(m=>m.principles))].map(k=>principles[k]),
      operations:[...new Set(used.flatMap(m=>m.operations))].map(k=>operations[k])};
  }
  // Expand an intention into an editable custom graph. Each new dependency refers to a local ID.
  function compose(recipeId,options=[]){
    const recipe=data.recipes?.find(r=>r.id===recipeId);
    check(recipe&&validSet(options,3)&&options.every(k=>['private','shift','review'].includes(k)),'Invalid starter or condition.');
    const steps=[],ids=[];
    function append(pattern,actor,station,needs){
      const p=patterns[pattern],id='L'+String(steps.length+1).padStart(2,'0');
      steps.push({id,actor,place:station,needs,pattern,action:p.action,proof:p.proof,result:p.exit,recovery:p.recovery,guard:['M14','M27','M32','M33','M35','M36','M43','M48','M50','M57','M59'].includes(pattern)});
      return id;
    }
    recipe.rows.forEach(([pid,actor,place,after],i)=>{
      const links=after||(i?[i]:[]);
      let needs=links.map(k=>ids[k-1]);
      if(!i&&options.includes('private'))needs=[append('M14','Access coordinator','Role previews',[])];
      if(i===Math.floor(recipe.rows.length/2)&&options.includes('shift'))needs=[append('M27',actor,'Shift handoff',needs)];
      ids.push(append(pid,actor,place,needs));
      if(['M32','M57'].includes(pid)&&options.includes('review'))ids[i]=append('M33','Second reviewer','Independent review',[ids[i]]);
    });
    return {title:recipe.title,hook:recipe.hook,finish:recipe.finish,steps};
  }
  // Facilitated exercise. Preload only fictional evidence from the pilot.
  function shippingDemo(){
    let b=fresh('pilote-meubles');
    const g=replay(b);
    for(const s of g.steps){
      if(s.id==='D15'){
        b=event(b,{type:'block',id:s.id,actor:s.actor,note:'The truck is here. Table 17 still needs a signed reinspection.'});
        break;
      }
      b=event(b,{type:'accept',id:s.id,actor:s.actor,note:'Sample · '+s.proof,confirmed:s.guard});
    }
    return b;
  }
  return {shippingDemo,compose,composeScenario:input=>composer.compose(input).custom,compositionGroups:composer.groups,actorOf,authorityMissing,handoffStatus,publicNotice,patterns,principles,operations,cases,format,fresh,compile,graph,event,revise,replay,status,children,variants,documentOf};
}
if(typeof module!=='undefined'&&module.exports)module.exports=createWorkflow;
