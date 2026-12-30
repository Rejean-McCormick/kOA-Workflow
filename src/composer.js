/* Explicit-input composition for proposed routes; no network, identity or authority inference. */
'use strict';
function createScenarioComposer(data) {
  const patterns=Object.fromEntries(data.patterns.map(p=>[p.id,p]));
  const catalogue=data.roleCases.flatMap(c=>c.steps.map(s=>({case:c.id,step:s.id,pattern:s.pattern,proof:s.proof,actor:s.actor})));
  const workshop=data.cases.find(c=>c.id==='ksm-roadworks');
  const road=workshop.steps.map(s=>({case:workshop.id,step:s.id,pattern:data.mapping[workshop.id][s.id].pattern}));
  const preferred=['W035','W061','W062','W063','W064','W021','W031'];
  const all=[...catalogue.filter(s=>preferred.includes(s.case)),...road,...catalogue.filter(s=>!preferred.includes(s.case))];
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  const str=(v,n=160)=>typeof v==='string'&&v.trim().length>0&&v.length<=n;
  const keys=(v,allowed)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(k=>allowed.includes(k));
  const unique=a=>new Set(a).size===a.length;
  const roleKeys=['outgoing','incoming','backup','crew','engineer','inspector','city','resident','union'];
  const channelKeys=['operations','plans','public','staffing','union'];
  const designationKeys=['incoming','backup','engineer','inspector','city'];
  const evidenceKeys=['progress','plan','finding','access'];
  const text=(v,k)=>check(str(v,240),'Provide '+k+' (1–240 characters).');
  const optional=(v,k)=>check(v===undefined||v===''||str(v,240),'Invalid '+k+'.');
  const recipePatterns=new Set(data.recipes.find(r=>r.id==='publish').rows.map(r=>r[0]));
  function validate(input){
    check(keys(input,['format','template','title','outcome','workItem','version','roles','channels','scope','authority','separateReview','interruptions'])&&input.format==='koa.compose/1.0'&&['street','handoff'].includes(input.template),'Expected a koa.compose/1.0 street or handoff input.');
    const street=input.template==='street';
    for(const k of ['title','outcome','workItem','version'])check(str(input[k],k==='title'?120:k==='outcome'?400:k==='workItem'?55:80),'Provide a valid '+k+'.');
    check(keys(input.roles,roleKeys)&&keys(input.channels,channelKeys)&&keys(input.authority,designationKeys),'Invalid roles, channels or designations.');
    Object.entries(input.roles).forEach(([k,v])=>check(str(v,80),'Invalid role '+k+'.'));
    Object.entries(input.channels).forEach(([k,v])=>check(str(v,55),'Invalid channel '+k+'.'));
    const required=street?roleKeys:['outgoing','incoming','backup'];
    required.forEach(k=>check(str(input.roles[k],80),'Provide role '+k+'.'));
    check(unique(required.map(k=>input.roles[k])),'Use distinct named role labels for the proposed responsibilities.');
    const channels=street?channelKeys:['operations','plans','staffing'];
    channels.forEach(k=>check(str(input.channels[k],55),'Provide channel '+k+' (1–55 characters).'));
    Object.entries(input.authority).forEach(([k,v])=>optional(v,k+' designation'));
    check(Array.isArray(input.scope)&&input.scope.length>=1&&input.scope.length<=4,'Provide one to four scope items.');
    check(unique(input.scope.map(s=>s?.id)),'Scope IDs must be distinct.');
    for(const s of input.scope){
      check(keys(s,['id','version','work','evidence','public'])&&typeof s.id==='string'&&/^[A-Za-z0-9_-]{1,12}$/.test(s.id)&&str(s.version,40),'Provide a scope ID and active version.');
      text(s.work,'open work for '+s.id);
      check(keys(s.evidence,evidenceKeys),'Invalid evidence references for '+s.id);
      Object.entries(s.evidence).forEach(([k,v])=>optional(v,k+' evidence'));
      if(street){
        check(keys(s.public,['timing','access','feedback']),'Provide public notice fields for '+s.id);
        for(const k of ['timing','access','feedback'])text(s.public[k],k+' for '+s.id);
      }else check(s.public===undefined,'A handoff-only template has no public notice.');
    }
    check(typeof input.separateReview==='boolean','Specify whether separate reviews are permitted.');
    check(Array.isArray(input.interruptions)&&unique(input.interruptions)&&input.interruptions.every(x=>['handoff-refusal','finding-withdrawal'].includes(x))&&(!input.interruptions.includes('finding-withdrawal')||street),'Unknown interruption.');
    return street;
  }
  // Same pattern, different authority. Include actual case/decision pairs, not invented links.
  function sources(pattern){
    const seen=new Set();
    return all.filter(s=>s.pattern===pattern&&!seen.has(s.case)&&(seen.add(s.case),true)).slice(0,4).map(({case:c,step})=>c+'/'+step);
  }
  function compose(input){
    const street=validate(input),r=input.roles,ch=input.channels, steps=[], trace={}, handoffs={}, publications={}, gaps=[];
    const item=input.workItem+' @ '+input.version;
    const scopeText=input.scope.map(s=>s.id+' @ '+s.version).join('; ');
    const route=(channel,label)=>ch[channel]+' · '+input.workItem+' → '+label;
    const requiredDesignation=key=>{
      if(!input.authority[key])gaps.push('Missing explicit '+key+' designation for '+r[key]+'. '+(key==='backup'?'Refusal recovery cannot assign an alternate.':'Review required; its checkpoint cannot be accepted.'));
      return input.authority[key]||null;
    };
    const designations=Object.fromEntries((street?designationKeys:['incoming','backup']).map(k=>[k,requiredDesignation(k)]));
    function add(pattern,role,channel,station,needed,action,proof,{guard=false,scope='case',visible='Assigned working roles only; review access in the real system.',authority=null,result,recovery,reason=''}={}){
      const p=patterns[pattern],id='L'+String(steps.length+1).padStart(2,'0'),needs=needed.map(x=>x[0]);
      steps.push({id,pattern,actor:r[role],place:route(channel,station),needs,action,proof,guard,entry:p.entry,result:result||p.exit,recovery:recovery||p.recovery,visible});
      trace[id]={workItem:input.workItem,version:input.version,scope,sourceRefs:sources(pattern),recipe:recipePatterns.has(pattern)&&street?'publish':null,
        dependencyReasons:needed.map(([from,why])=>({from,why})),purpose:reason||p.title,authority:authority?{role:r[authority],reference:designations[authority]}:null};
      return id;
    }
    const evidence=(s,k)=>{const ref=s.evidence[k];if(!ref)gaps.push('Missing '+k+' evidence for '+s.id+' @ '+s.version+'. Obtain and review before accepting the corresponding step.');return ref?'Candidate reference: '+ref+'. Verify it; presence is not acceptance.':'Missing reference: obtain evidence before confirming.'};
    const root=add('M03','outgoing','operations','Scope register',[],'Set the scope for '+item+'. Keep section versions separate: '+scopeText+'.','Commission, work item, scope and explicit '+(input.separateReview?'section-review rule.':'all-scope review rule.'),{guard:true});
    // Reused fragment: M22 -> M11 and M32 -> M29 -> M27. No inferred transfer on receipt.
    const offer=add('M22','outgoing','operations','Shift offer',[[root,'The offer must identify the governed case and versions.']],
      'Record open work and the version for each scope item. '+input.scope.map(s=>s.id+': '+s.work).join('; ').slice(0,400),
      'Dated offer listing last accepted evidence, open work, holds and '+scopeText+'.',{result:'Offer sent; '+r.outgoing+' retains responsibility until acceptance.'});
    const coverage=add('M11','outgoing','staffing','Coverage register',[[offer,'Coverage must match the offered duties and scope.']],
      'Verify the designated incoming lead and permitted recovery candidate.','Explicit incoming designation '+(designations.incoming||'(missing)')+'; standby '+(designations.backup||'(missing)')+'.',{guard:true,authority:'incoming',visible:'Staffing roles only; no personal reasons on the shared board.'});
    const cutoff=add('M32','outgoing','plans','Last accepted record',[[offer,'Verify the cut-off independently of staffing.']],
      'Compare the offer with the last accepted record and versions.','Verified cutoff, first open item and holds. '+input.scope.map(s=>s.id+': '+(s.evidence.progress||'progress reference missing')+' / '+(s.evidence.plan||'plan reference missing')).join('; ').slice(0,400),{guard:true});
    const match=add('M29','outgoing','operations','Handoff review',[[coverage,'The proposed receiver must have an explicit mandate.'],[cutoff,'The receiver needs the verified open work, not just a roster entry.']],
      'Match coverage to the open work and retain the outgoing assignment.','Named receiver, verified cut-off and next reporting commitment.');
    const receive=add('M27','incoming','operations','Accept shift',[[match,'Ownership transfers only after identified work and coverage have been reviewed.']],
      'Open '+item+' and restate the first open item, versions, holds and next update before accepting.',
      'Explicit receipt and acceptance for '+scopeText+'.',{guard:true,authority:'incoming',result:'Accepted handoff transfers responsibility to the recorded receiver.',recovery:'If declined, return to '+r.outgoing+' at '+route('staffing','Refused handoff')+'; no reassignment until the designated alternate accepts.'});
    handoffs[receive]={outgoing:r.outgoing,incoming:r.incoming,backup:r.backup,backupAuthority:designations.backup,station:route('staffing','Refused handoff'),workItem:input.workItem,version:input.version,scope:scopeText};
    if(!street)for(const s of input.scope){evidence(s,'progress');evidence(s,'plan');}
    if(street){
      const branches=input.scope.map(s=>{
        const scope=s.id+' @ '+s.version;
        const progress=add('M17','crew','operations',s.id+' / Crew progress',[[root,'A progress report must name the commissioned section.']],
          'Record observed progress only for '+scope+'.','Dated scope-specific progress record. '+evidence(s,'progress'),{scope});
        const submitted=add('M22','outgoing','operations',s.id+' / Progress submission',[[progress,'The foreperson must submit the crew observation against its section.']],
          'Submit section '+scope+' progress and retain the source observation.','Progress submission linked to '+scope+'.',{scope});
        const plan=add('M38','engineer','plans',s.id+' / Plan register',[[root,'The applicable plan revision is independent of crew progress.']],
          'Identify and verify the applicable revision for '+scope+'. Do not extend its authority.','Approved plan source and effective scope. '+evidence(s,'plan'),{scope,guard:true,authority:'engineer'});
        const finding=add('M32','inspector','operations',s.id+' / Finding',[[submitted,'Inspection must address submitted evidence for this section.'],[plan,'Inspection must cite the applicable revision for this section.']],
          'Record a separate finding for '+scope+' and hold discrepant evidence.','Dated finding citing the submitted progress and approved plan. '+evidence(s,'finding'),{scope,guard:true,authority:'inspector'});
        return {s,scope,finding};
      });
      const access=[];
      for(const {s,scope,finding} of branches){
        const decision=add('M35','city','operations',s.id+' / City review',
          (input.separateReview?[finding]:branches.map(b=>b.finding)).map(id=>[id,input.separateReview?'Separate review is permitted only for this section’s verified finding.':'The scenario requires all findings before any city decision.']),
          'Review proposed reopening for '+scope+' only. Record a distinct municipal authorization.','Explicit municipal decision naming the section, conditions and version.',{scope,guard:true,authority:'city'});
        const observed=add('M50','crew','operations',s.id+' / Access observation',[[decision,'Authorization is not evidence that access is physically restored.']],
          'Confirm actual access for '+scope+' after authorization. Record observed time and access modes.','Dated field observation. '+evidence(s,'access'),{scope,guard:true});
        access.push(observed);
        const preview=add('M24','city','public',s.id+' / Public preview',[[decision,'The preview must respect the authorized scope.'],[observed,'Actual access must be separately observed before making a reopening claim.']],
          'Prepare only the approved section, timing, access and feedback route.','Preview matches the decision and observation; no staffing or union records.',{scope,guard:true,authority:'city',visible:'Proposed public fields only: section, timing, access, feedback route.'});
        const published=add('M48','city','public',s.id+' / Publish notice',[[preview,'Publish only the reviewed public preview.']],
          'Publish a versioned notice for '+scope+' and verify its public view.','Notice version and confirmation of the projected public fields.',{scope,guard:true,authority:'city',visible:'Public notice allowlist only; no staff notes, evidence notes or union records.'});
        publications[published]={owner:r.city,station:route('public',s.id+' / Notice correction'),section:s.id,scope,public:s.public};
        add('M36','resident','public',s.id+' / Resident notice',[[published,'The recipient must receive the approved public notice, not an internal record.']],
          'Open the dated notice and confirm the stated access and feedback route.','Resident receipt for '+s.id+' and notice version.',{scope,guard:true,visible:'Public notice fields only.'});
      }
      add('M35','city','operations','Street-wide reopening',access.map(id=>[id,'Whole-street authorization requires actual access confirmation for every commissioned section.']),
        'Review whole-street reopening only when all sections have confirmed access.','Distinct whole-street decision citing every section and version.',{guard:true,authority:'city'});
      add('M46','union','union','Private staffing concern',[[root,'The staffing concern may be addressed separately once the case is identified.']],
        'Record the staffing concern in its separate channel. Share only an appropriate coverage outcome with authorized roles.','Private union follow-up and named next owner.',{visible:'Union representatives and authorized participants only; never part of the public notice.',result:'Private follow-up recorded independently of reopening.'});
    }
    const custom={title:input.title,hook:'Start '+item+' within '+scopeText+'.',finish:input.outcome,steps,composition:structuredClone(input)};
    return {custom,trace,handoffs,publications,gaps};
  }
  function groups(){
    const groups=[
      ['Identify and scope',['M03','M04','M08']],['Collect and verify evidence',['M09','M17','M22','M23','M38']],
      ['Coordinate and transfer',['M11','M25','M26','M27','M29']],['Check and authorize',['M32','M33','M35','M36']],
      ['Hold, correct and resume',['M31','M39','M40','M42','M43']],['Project and confirm',['M14','M24','M47','M48','M54','M55']]
    ];
    const used=new Set(groups.flatMap(x=>x[1])); groups.push(['Other domain-specific or supporting patterns',data.patterns.map(p=>p.id).filter(id=>!used.has(id))]);
    return groups.map(([purpose,ids])=>({purpose,decisions:catalogue.filter(s=>ids.includes(s.pattern)).length,patterns:ids.map(id=>({id,count:catalogue.filter(s=>s.pattern===id).length,sources:sources(id)}))}));
  }
  return {compose,groups};
}
if(typeof module!=='undefined'&&module.exports)module.exports=createScenarioComposer;
