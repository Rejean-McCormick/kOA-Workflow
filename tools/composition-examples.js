'use strict';
// Deterministic fictional examples; keep the generated cases outside the role and workshop catalogues.
const fs=require('node:fs'),path=require('node:path'),F=require('../src/engine')(require('../src/data'));
const dir=path.resolve(__dirname,'../examples');
const read=name=>JSON.parse(fs.readFileSync(path.join(dir,name+'.json'),'utf8'));
const files={};
const set=(name,value)=>files[name+'.json']=JSON.stringify(value,null,2)+'\n';
const fresh=name=>F.fresh('custom',F.composeScenario(read(name+'-composition-input')));
function event(book,id,type='accept',actor,note){
 const g=F.replay(book),s=g.by[id];
 const next=F.event(book,{type,id,actor:actor||F.actorOf(g,id),confirmed:true,note:note||'Fictional rehearsal · '+s.proof});
 F.replay(next);return next;
}
function accepts(book,ids){for(const id of ids)book=event(book,id);return book}
let b=fresh('street');
set('street-composition-plan',F.documentOf(F.replay(b)));
b=accepts(b,['L01','L02','L03','L04','L05','L07','L08','L09','L10','L13','L15','L16','L17','L18','L19']);
set('street-partial-session',b);set('street-public-notice',F.publicNotice(F.replay(b)));
b=event(b,'L06','block',null,'The proposed relief lead declines the shift in this fictional rehearsal.');
set('street-refusal-session',b);
b=event(b,'L06','recover',F.replay(b).recoveries[0].owner,'Standby designation DEMO-COVERAGE-02 verified; offer redirected, outgoing owner retained.');
b=event(b,'L06','resume',null,'Designated alternate opened the same work item and versions.');
b=event(b,'L06');
b=event(b,'L10','reopen',null,'Finding A-FINDING-01 withdrawn; corrected evidence must be reviewed.');
set('street-correction-session',b);
set('street-correction-public-notice',F.publicNotice(F.replay(b)));
for(const name of ['w021','w062']){
 let b=fresh(name);set(name+'-composition-plan',F.documentOf(F.replay(b)));
 b=accepts(b,['L01','L02','L03','L04','L05']);
 b=event(b,'L06','block',null,'Proposed receiver declines the fictional offer.');
 b=event(b,'L06','recover',F.replay(b).recoveries[0].owner,'Explicit standby designation verified; outgoing ownership retained.');
 b=event(b,'L06','resume',null,'Alternate opens the same version and open work.');
 b=event(b,'L06');set(name+'-composition-session',b);
}
set('composition-pattern-groups',F.compositionGroups());
for(const [name,content] of Object.entries(files)){
 const file=path.join(dir,name);
 if(process.argv.includes('--check')){if(fs.readFileSync(file,'utf8')!==content)throw Error(name+' is out of sync.');}
 else fs.writeFileSync(file,content);
}
console.log(Object.keys(files).length+' composition artifacts '+(process.argv.includes('--check')?'verified':'generated'));
