'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const data=require('../src/data'),F=require('../src/engine')(data);
const street=require('../examples/street-composition-input.json');
const input=()=>structuredClone(street);
const draft=(i=input())=>F.fresh('custom',F.composeScenario(i));
const sample=(name)=>require('../examples/'+name+'.json');
function evt(b,id,type='accept',overrides={}){
 const g=F.replay(b);
 return F.event(b,{id,type,actor:F.actorOf(g,id),confirmed:true,note:'Fictional evidence for '+id,...overrides});
}
function act(b,id,type='accept',overrides={}){const n=evt(b,id,type,overrides);F.replay(n);return n;}
function accepts(b,ids){for(const id of ids)b=act(b,id);return b}
function reject(b,id,type,overrides,re){assert.throws(()=>F.replay(evt(b,id,type,overrides)),re)}
test('Explicit inputs compose deterministic protected steps, scope and source-grounded dependency reasons',()=>{
 const b=draft(),g=F.replay(b),plan=F.documentOf(g);
 assert.deepEqual(F.composeScenario(input()),F.composeScenario(input()));
 assert.equal(g.steps.length,26);assert.equal(g.stats.links,31);
 assert.equal(plan.composition.gaps.length,3);
 for(const s of plan.steps){
   assert.equal(s.trace.workItem,street.workItem);assert.equal(s.trace.version,street.version);
   assert.deepEqual(s.trace.dependencyReasons.map(x=>x.from),s.needs);
   assert.ok(s.trace.dependencyReasons.every(x=>x.why.length>10));
   assert.ok(s.trace.sourceRefs.length);
   for(const ref of s.trace.sourceRefs){
     const [c,id]=ref.split('/'),raw=F.cases[c].steps.find(s=>s.id===id);
     assert.equal(raw.pattern||data.mapping[c][id].pattern,s.pattern,ref);
   }
 }
 const groups=F.compositionGroups();assert.equal(groups.reduce((n,g)=>n+g.decisions,0),595);
 assert.equal(data.roleCases.length,100);assert.equal(data.cases.length,14);
});
test('Partial scope review advances A only, and public projection excludes internal records',()=>{
 const b=sample('street-partial-session'),g=F.replay(b);
 assert.equal(F.status(g,'L15'),'done');assert.equal(F.status(g,'L18'),'done');
 assert.equal(F.status(g,'L20'),'wait');assert.equal(F.status(g,'L25'),'wait');
 assert.equal(F.status(g,'L13'),'done');
 reject(b,'L25','accept',{},/Prerequisites/);
 const n=F.publicNotice(g);
 assert.deepEqual(n.notices.map(s=>s.section),['A']);
 assert.deepEqual(Object.keys(n.notices[0]),['section','noticeVersion','timing','access','feedback','status']);
 assert.ok(n.notices[0].noticeVersion.includes('notice 1'));
 for(const forbidden of ['Union','Alex','Taylor','A-FINDING','DEMO-CITY','Fictional rehearsal'])assert.ok(!JSON.stringify(n).includes(forbidden));
 const all=input();all.separateReview=false;
 let bb=accepts(draft(all),['L01','L07','L08','L09','L10']);
 assert.equal(F.status(F.replay(bb),'L15'),'wait');
 reject(bb,'L15','accept',{},/Prerequisites/);
});
test('Withdrawing A invalidates only its dependents, creates correction, and blocks stale republication',()=>{
 const before=sample('street-partial-session'),g0=F.replay(before);
 let b=act(before,'L10','reopen'),g=F.replay(b);
 assert.deepEqual(g.log.at(-1).invalid,['L10','L15','L16','L17','L18','L19']);
 assert.deepEqual(g.state.L13,g0.state.L13);
 assert.deepEqual(F.publicNotice(g).notices,[{section:'A',status:'correction pending — prior notice no longer valid'}]);
 let t=g.recoveries[0];assert.equal(t.owner,street.roles.city);assert.equal(t.step,'L18');
 b=accepts(b,['L10','L15','L16','L17']);
 reject(b,'L18','accept',{},/correction task/);
 reject(b,'L18','recover',{actor:street.roles.inspector},/assigned/);
 reject(b,'L18','recover',{actor:t.owner,confirmed:false},/explicit/);
 b=act(b,'L18','recover',{actor:t.owner});g=F.replay(b);
 assert.equal(F.publicNotice(g).notices[0].status,'withdrawn — replacement not yet approved');
 b=act(b,'L18');g=F.replay(b);
 assert.ok(F.publicNotice(g).notices[0].noticeVersion.endsWith('notice 2'));
 assert.equal(g.recoveries[0].status,'resolved');
 assert.equal(g.log.filter(e=>e.type==='accept'&&e.id==='L18').length,2);
 assert.deepEqual(F.publicNotice(F.replay(JSON.parse(JSON.stringify(b)))),F.publicNotice(g));
});
test('When B was already published, withdrawing A preserves B and never leaks union notes',()=>{
 let b=sample('street-partial-session');
 b=accepts(b,['L11','L12','L14','L20','L21','L22','L23','L24','L25']);
 b=act(b,'L26','accept',{note:'PRIVATE_STAFFING_SENTINEL'});
 const before=F.replay(b);
 b=act(b,'L10','reopen');const after=F.replay(b);
 for(const id of ['L11','L12','L13','L14','L20','L21','L22','L23','L24','L26'])assert.deepEqual(after.state[id],before.state[id]);
 assert.equal(F.status(after,'L25'),'wait');
 assert.equal(F.publicNotice(after).notices.find(n=>n.section==='B').status,'published in rehearsal');
 assert.ok(!JSON.stringify(F.publicNotice(after)).includes('PRIVATE_STAFFING_SENTINEL'));
});
test('Refusal retains outgoing ownership until an authorized alternate explicitly accepts',()=>{
 let b=sample('street-refusal-session'),g=F.replay(b);
 assert.equal(F.handoffStatus(g)[0].owner,street.roles.outgoing);
 const t=g.recoveries[0];assert.equal(t.owner,street.roles.outgoing);
 reject(b,'L06','resume',{},/recovery task/);
 reject(b,'L06','recover',{actor:street.roles.incoming},/assigned/);
 b=act(b,'L06','recover',{actor:t.owner});g=F.replay(b);
 assert.equal(F.handoffStatus(g)[0].candidate,street.roles.backup);
 assert.equal(F.handoffStatus(g)[0].owner,street.roles.outgoing);
 reject(b,'L06','resume',{actor:street.roles.incoming},/belongs to/);
 b=act(b,'L06','resume');reject(b,'L06','accept',{confirmed:false},/confirmation/);
 b=act(b,'L06');g=F.replay(b);assert.equal(F.handoffStatus(g)[0].owner,street.roles.backup);
 b=act(b,'L06','reopen');assert.equal(F.handoffStatus(F.replay(b))[0].owner,street.roles.outgoing);
 b=act(b,'L06','block');assert.equal(F.replay(b).recoveries.at(-1).backup,null);
 reject(b,'L06','recover',{actor:t.owner},/No authorized alternate/);
});
test('Explicit designation gaps fail closed; invalid graph or actor edits are rejected',()=>{
 const i=input();delete i.authority.city;delete i.authority.backup;
 let b=accepts(draft(i),['L01','L07','L08','L09','L10']);
 assert.equal(F.status(F.replay(b),'L15'),'wait');
 assert.ok(F.replay(b).c.generated.gaps.some(x=>x.includes('city')));
 reject(b,'L15','accept',{},/Missing explicit/);
 b=accepts(b,['L02','L03','L04','L05']);b=act(b,'L06','block');
 reject(b,'L06','recover',{actor:i.roles.outgoing},/No authorized alternate/);
 for(const mutate of [
   s=>s[0].needs=['L99'],s=>s[0].needs=['L02'],s=>s[0].actor='Invented actor',s=>s[0].guard=false,s=>s.pop()
 ]){
   const bad=draft();mutate(bad.editions[0].spec.custom.steps);
   assert.throws(()=>F.replay(bad),/Protected generated|cannot be added or removed/);
 }
 const duplicate=input();duplicate.scope[1].id='A';assert.throws(()=>draft(duplicate),/distinct/);
 const bad=draft();bad.editions[0].spec.custom.steps[0].action='Reviewed prose';assert.equal(F.replay(bad).by.L01.action,'Reviewed prose');
 const ran=act(draft(),'L01');const revised=structuredClone(ran.editions[0].spec);revised.custom.steps[0].action='Changed prose';
 assert.throws(()=>F.replay(F.revise(ran,revised)),/Save a new generated draft/);
});
test('Same refusal mechanism is reusable for W021 and W062 without clinical or staffing disclosure',()=>{
 for(const name of ['w021','w062']){
   const b=sample(name+'-composition-session'),g=F.replay(b),c=g.c.generated;
   assert.equal(g.complete,true);assert.equal(F.handoffStatus(g)[0].owner,c.input.roles.backup);
   assert.equal(g.recoveries[0].status,'resolved');assert.equal(g.steps.length,6);
   assert.ok(g.by.L06.trace.sourceRefs.includes('W021/D05')&&g.by.L06.trace.sourceRefs.includes('W062/D05'));
   assert.throws(()=>F.publicNotice(g),/Only the generated street/);
 }
});
test('Generated artifacts rebuild byte-for-byte and remain CLI-readable',()=>{
 execFileSync(process.execPath,['tools/composition-examples.js','--check'],{cwd:require('node:path').resolve(__dirname,'..')});
 assert.deepEqual(JSON.parse(execFileSync(process.execPath,['tools/cli.js','compose-plan','examples/street-composition-input.json'])),sample('street-composition-plan'));
 assert.deepEqual(JSON.parse(execFileSync(process.execPath,['tools/cli.js','public-notice','examples/street-partial-session.json'])),sample('street-public-notice'));
});
