'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const data=require('../src/data'),roles=data.roleCases,F=require('../src/engine')(data);
const uniq=a=>new Set(a).size;
function act(b,s,type='accept'){
 return F.event(b,{type,id:s.id,actor:s.actor,note:type==='accept'?s.proof:'Exercise '+type,confirmed:s.guard});
}
function finish(b){
 const g=F.replay(b);
 for(const k of g.order)if(!g.state[k])b=act(b,g.by[k]);
 assert.ok(F.replay(b).complete,b.id);
 return b;
}
test('100 different lead roles, missions and triggers across 10 sectors',()=>{
 assert.equal(roles.length,100);
 for(const key of ['id','title','hook','finish','measure'])assert.equal(uniq(roles.map(c=>c[key])),100,key);
 for(const key of ['role','roleFr','missionFr','why','boundary'])assert.equal(uniq(roles.map(c=>c.profile[key])),100,key);
 assert.equal(roles.filter(c=>c.profile.starter).length,12);
 const sectors=Object.groupBy(roles,c=>c.domain);
 assert.equal(Object.keys(sectors).length,10);
 for(const a of Object.values(sectors))assert.equal(a.length,10);
 const steps=roles.flatMap(c=>c.steps);
 for(const key of ['action','proof','place'])assert.equal(uniq(steps.map(s=>s[key])),steps.length,key);
 assert.equal(uniq(roles.flatMap(c=>[c.condition.pattern,...c.steps.map(s=>s.pattern)])),60);
 const emp=roles.filter(c=>c.profile.employment).map(c=>c.profile.employment);
 assert.equal(emp.length,44);
 assert.equal(emp.filter(x=>x.people>=50000).length,12);
 for(const e of emp){assert.match(e.source,/^https:\/\/www\.quebec\.ca\//);assert.equal(new URL(e.source).href,e.source);assert.ok(e.source.split('/').pop().startsWith(e.code+'-'));assert.equal(e.year,2024);assert.ok(e.people>0)}
});
test('Every Koali participant has a trace to the original workshop and its decisions',()=>{
 const orig=roles.flatMap(c=>c.profile.origins);
 const legacy=orig.filter(x=>x.world.startsWith('ksm-'));
 assert.equal(legacy.length,66);
 assert.equal(uniq(legacy.map(x=>x.world)),13);
 assert.equal(roles.filter(c=>c.profile.origins.some(x=>legacy.includes(x))).length,43);
 for(const c of data.cases)for(const r of c.roles){
   const a=orig.filter(x=>x.world===c.id&&x.name===r.name);
   assert.equal(a.length,1);
   assert.equal(a[0].part,r.role);
   assert.ok(['direct','related'].includes(a[0].kind));
   assert.deepEqual(a[0].decisions,c.steps.filter(s=>s.actor===r.name).map(s=>s.id));
   assert.equal(a[0].step,a[0].decisions[0]);
 }
});
test('Every role workflow completes with and without its optional disruption',t=>{
 let joins=0,executed=0,parallel=0,blocked=0;
 for(const [i,c] of roles.entries()){
   assert.equal(c.id,'W'+String(i+1).padStart(3,'0'));
   assert.ok(c.steps.length>=5&&c.steps.length<=7,c.id);
   assert.ok(c.steps.filter(s=>s.actor===c.profile.role).length>=2,c.id);
   assert.ok(c.steps.at(-1).guard,c.id);
   assert.deepEqual(F.variants(c.id),[[],['R1']]);
   for(const rules of F.variants(c.id)){
     let b=F.fresh(c.id);b.editions[0].spec.rules=rules;
     const g=F.replay(b);
     assert.equal(g.ready.length,1);
     assert.equal(g.steps.filter(s=>g.next[s.id].length===0).length,1,c.id);
     assert.equal(g.steps.length,c.steps.length+rules.length);
     assert.equal(F.documentOf(g).profile.role,c.profile.role);
     if(!rules.length&&g.stats.forks)parallel++;
     if(rules.length){
       const anchor=c.condition.before;
       assert.deepEqual(g.by[anchor].needs,['R1']);
       assert.deepEqual(g.by.R1.needs,c.steps.find(s=>s.id===anchor).needs);
     }
     for(const s of g.steps){
       assert.ok(F.patterns[s.pattern]&&s.proof&&s.action&&s.recovery&&s.visible);
       assert.equal(F.status(F.replay(b),s.id),'ready');
       if(s.needs.length>1)joins++;
       for(const to of g.next[s.id]){
         assert.throws(()=>F.replay(act(b,g.by[to])),/Prerequisites/);blocked++;
       }
       if(s.id==='R1'){
         assert.ok(s.guard);
         b=act(b,s,'block');
         assert.equal(F.status(F.replay(b),c.condition.before),'wait');
         b=act(b,s,'resume');
       }
       b=act(b,s);executed++;
     }
     const restored=F.replay(JSON.parse(JSON.stringify(b)));
     assert.ok(restored.complete);
   }
 }
 assert.equal(parallel,75);
 t.diagnostic(executed+' accepted steps, '+joins+' joins, '+blocked+' premature releases rejected across 200 runs.');
});
test('Each disruption invalidates only its target and dependent decisions',()=>{
 for(const c of roles){
   const b=finish(F.fresh(c.id)),anchor=c.condition.before;
   const enabled=F.revise(b,{rules:['R1'],custom:null,inserts:[]});
   const g=F.replay(enabled);
   const impact=new Set([anchor]);
   for(const s of c.steps)if(s.needs.some(x=>impact.has(x)))impact.add(s.id);
   assert.deepEqual(g.invalid.slice().sort(),[...impact].sort(),c.id);
   assert.equal(g.done,c.steps.length-impact.size);
   assert.deepEqual(g.ready,['R1']);
   const reviewed=finish(enabled);
   const reset=F.replay(act(reviewed,g.by.R1,'reopen'));
   assert.equal(reset.done,g.done);
   assert.equal(F.status(reset,anchor),'wait');
   assert.equal(F.status(reset,'R1'),'ready');
 }
});
