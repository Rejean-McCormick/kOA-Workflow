'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const data=require('../src/data'),F=require('../src/engine')(data);
const journeys=require('../data/journeys.json');
test('Five distinct guided runs for each of 100 role cases',()=>{
 const refs=new Set(),titles=new Set(),names=new Set();
 assert.equal(journeys.length,100);
 for(const [i,r] of journeys.entries()){
  assert.equal(r.id,'W'+String(i+1).padStart(3,'0'));
  assert.equal(r.job,F.cases[r.id].profile.roleFr);
  assert.equal(r.stories.length,5);
  for(const [n,b] of r.stories.entries()){
   assert.equal(b.ref,r.id+'-0'+(n+1));
   assert.equal(b.book.id,n?'custom':r.id);
   assert.ok(b.en&&b.title&&b.limit&&b.trigger);
   refs.add(b.ref);names.add(b.en);titles.add(b.title)
  }
 }
 assert.equal(refs.size,500);assert.equal(titles.size,500);assert.equal(names.size,500)
});
test('All 500 interruptions, resolutions, handoffs and corrections replay in the original engine',()=>{
 let count=0,events=0;
 for(const b of journeys.flatMap(r=>r.stories)){
  const ed=b.book.editions[0], history=ed.events, hold=history.findIndex(e=>e.type==='block');
  const cut=n=>({...b.book,editions:[{spec:ed.spec,events:history.slice(0,n)}]});
  assert.ok(hold>=0);
  const step=history[hold].id;
  assert.equal(F.status(F.replay(cut(hold+1)),step),'blocked');
  assert.equal(F.status(F.replay(cut(hold+2)),step),'ready');
  assert.throws(()=>F.replay(F.event(cut(hold+1),history[hold+2])));
  const g=F.replay(b.book);assert.ok(g.complete);
  assert.deepEqual(g.steps.map(s=>s.id),b.steps.map(s=>s.k));
  assert.deepEqual(F.documentOf(g).edges,g.edges);
  const id=b.correction, reset=F.replay(F.event(b.book,{id,type:'reopen',actor:g.by[id].actor,note:'Check again'}));
  const changed=new Set(F.children(g,id));assert.ok(!reset.complete);
  for(const s of g.steps)assert.equal(F.status(reset,s.id)==='done',!changed.has(s.id));
  count+=g.done;events+=history.length
 }
 assert.equal(count,2695);assert.equal(events,3695)
});
