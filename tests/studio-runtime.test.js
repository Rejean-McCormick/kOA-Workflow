'use strict';
// Execute the bundled browser script without network in a minimal DOM harness.
// This tests markup and controller execution, not actual browser layout or accessibility.
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
test('Embedded Studio script renders baseline, generated workflow, public projection and recovery controllers',()=>{
 const html=fs.readFileSync(path.resolve(__dirname,'../kOA-Workflow-Studio.html'),'utf8'),script=html.match(/<script>([\s\S]+)<\/script>/)[1];
 const elem=()=>({innerHTML:'',textContent:'',scrollTop:0,open:false,className:'',classList:{add(){},remove(){}},addEventListener(){},showModal(){this.open=true},close(){this.open=false},querySelectorAll(){return []},scrollIntoView(){}});
 const nodes=Object.fromEntries(['nav','app','dialog','read','toast','storage','paper','orkestra-return'].map(id=>[id,elem()]));
 const store=new Map(),sandbox={console,structuredClone,document:{createElement:elem,head:{appendChild(){}},querySelector(){return null},getElementById:id=>nodes[id]||null,addEventListener(){}},window:{scrollTo(){},addEventListener(){}},location:{hash:''},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},setTimeout:()=>0,clearTimeout(){},innerWidth:1400};
 vm.createContext(sandbox);const run=s=>vm.runInContext(s,sandbox);
 run(script);
 assert.match(nodes.app.innerHTML,/<h1>500 journeys<\/h1>/);
 assert.equal(run('journeyIndex.size'),500);
 run("mode='100 roles';render()");
 assert.match(nodes.app.innerHTML,/100 roles, 500 journeys/);
 run("mode='Studio';use(F.fresh('W031'),'D04')");
 assert.match(nodes.app.innerHTML,/D02/);assert.match(nodes.app.innerHTML,/D03/);
 run("mode='Studio';use(F.fresh('ksm-roadworks'),'D10')");
 assert.match(nodes.app.innerHTML,/Inspection round/);
 sandbox.session=require('../examples/shipping-delay-session.json');run("use(structuredClone(session),'D16')");
 assert.match(nodes.app.innerHTML,/Waiting for/);
 run("compositionInput()");assert.match(nodes.dialog.innerHTML,/Composition input/);
 run("draft=F.composeScenario(DATA.compositionExamples[0]);editDraft()");
 assert.match(nodes.dialog.innerHTML,/L06 · Morgan/);assert.match(nodes.dialog.innerHTML,/L18 · Designated city official/);
 run("draftStep(null,draft.steps[0])");assert.match(nodes.dialog.innerHTML,/Required evidence/);
 sandbox.session=require('../examples/street-partial-session.json');run("use(structuredClone(session),'L15')");
 assert.match(nodes.app.innerHTML,/Composition provenance/);assert.match(nodes.app.innerHTML,/15 \/ 26 accepted/);
 run("publicPreview()");assert.match(nodes.dialog.innerHTML,/Section A/);assert.doesNotMatch(nodes.dialog.innerHTML,/Section B|Union representative/);
 sandbox.session=require('../examples/street-refusal-session.json');run("use(structuredClone(session),'L06')");
 assert.match(nodes.app.innerHTML,/Assigned owner · Alex/);assert.match(nodes.app.innerHTML,/Refused handoff/);
 run("note('recover')");assert.match(nodes.dialog.innerHTML,/Recovery · C001/);
 run("take('recover','Fictional standby reference',true)");assert.match(nodes.app.innerHTML,/Proposed receiver: Taylor/);
 run("take('resume','Alternate opened the version',true);take('accept','Alternate accepted the shift',true)");
 assert.match(nodes.app.innerHTML,/Assigned owner · Taylor/);
 sandbox.session=require('../examples/street-correction-session.json');run("use(structuredClone(session),'L18')");
 assert.match(nodes.app.innerHTML,/Notice correction/);
 run("publicPreview()");assert.match(nodes.dialog.innerHTML,/correction pending/);
 run("mode='History';render()");assert.match(nodes.app.innerHTML,/Reopened/);
 run("mode='Layout';render()");assert.match(nodes.app.innerHTML,/What must travel with the work/);
 // Exact role and decision navigation from OrKestra preserves native session behavior.
 sandbox.location.hash='#W071/D03/orkestra';
 assert.equal(run('openLink()'),true);
 assert.equal(run('id'), 'W071');
 assert.equal(run('sel'), 'D03');
 assert.equal(nodes['orkestra-return'].hidden,false);
 const before=run('JSON.stringify(book)');
 run("handle('orkestra-return','')");
 assert.match(nodes.dialog.innerHTML,/Alt[+]Tab/);
 assert.match(nodes.dialog.innerHTML,/Export your session/);
 assert.equal(run('JSON.stringify(book)'),before);
 sandbox.location.hash='#W021/D04';
 assert.equal(run('openLink()'),true);
 assert.equal(run('sel'),'D04');
 assert.equal(nodes['orkestra-return'].hidden,true);
 sandbox.location.hash='#W021/D99/orkestra';
 assert.equal(run('openLink()'),true);
 assert.equal(nodes['orkestra-return'].hidden,true);

});
