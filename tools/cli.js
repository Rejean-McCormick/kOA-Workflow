#!/usr/bin/env node
'use strict';
const fs=require('node:fs'), data=require('../src/data'), engine=require('../src/engine')(data);
const [cmd,subject,...args]=process.argv.slice(2);
const print=v=>process.stdout.write(JSON.stringify(v,null,2)+'\n');
const csv=s=>'"'+String(s).replaceAll('"','""')+'"';
const spec=rules=>({rules,inserts:[],custom:null});
function active(id){
 const c=data.roleCases.find(x=>x.id===id?.toUpperCase())||data.cases.find(x=>x.id===id||x.number===Number(id));
 if(!c)throw Error('Unknown workflow. Run list for the available IDs.');
 return c.id;
}
function run(){
 switch(cmd){
   case 'list':
     return print({cases:data.cases.map(({number,id,title})=>({number,id,title})),starters:data.recipes.map(({id,title})=>({id,title}))});
   case 'mosaic':return print({
     format:'koa.mosaic-links/1.0',
     source:'Rejean-McCormick/Koali-Scenario-Mosaic@cedb255aa7d4f0361ccfd788705bf400f0b3c2cb',
     relation:'Shared stage only. No one-to-one task match is assumed.',
     worlds:data.cases.filter(c=>c.id.startsWith('ksm-')).map(c=>({
       world_key:c.id,href:'kOA-Workflow-Studio.html#'+c.id,
       checkpoints:c.stages.map(st=>({
         key:st.id,href:'kOA-Workflow-Studio.html#'+c.id+'/'+st.id,
         tasks:st.tasks.map(t=>t.id),
         decisions:c.steps.filter(s=>s.stage===st.id).map(s=>({id:s.id,owner:s.actor,
           pattern:data.mapping[c.id][s.id].pattern,href:'kOA-Workflow-Studio.html#'+c.id+'/'+s.id}))
       }))
     }))
   });
   case 'rules':return print(engine.compile(active(subject),spec([])).available);
   case 'roles':return print(data.roleCases.map(({id,title,profile:p})=>({id,role:p.role,roleFr:p.roleFr,title,missionFr:p.missionFr,group:p.group,audience:p.audience,starter:p.starter,origins:p.origins})));
   case 'plan':return print(engine.documentOf(engine.compile(active(subject),spec(args))));
   case 'session':{
     const b=engine.fresh(active(subject));b.editions[0].spec.rules=args;
     engine.replay(b);return print(b);
   }
   case 'compose':return print(engine.fresh('custom',engine.composeScenario(JSON.parse(fs.readFileSync(subject,'utf8')))));
   case 'compose-plan':return print(engine.documentOf(engine.replay(engine.fresh('custom',engine.composeScenario(JSON.parse(fs.readFileSync(subject,'utf8')))))));
   case 'composition-groups':return print(engine.compositionGroups());
   case 'public-notice':return print(engine.publicNotice(engine.replay(JSON.parse(fs.readFileSync(subject,'utf8')))));
   case 'session-plan':return print(engine.documentOf(engine.replay(JSON.parse(fs.readFileSync(subject,'utf8')))));
   case 'draft':return print(engine.fresh('custom',engine.compose(subject,args)));
   case 'replay':{
     const b=JSON.parse(fs.readFileSync(subject,'utf8')),g=engine.replay(b);
     return print({edition:g.edition,workflow:g.c.title,complete:g.complete,accepted:g.done,ready:g.ready,status:Object.fromEntries(g.steps.map(s=>[s.id,engine.status(g,s.id)])),stats:g.stats,...(g.c.generated?{handoffs:engine.handoffStatus(g),recoveries:g.recoveries,reviewGaps:g.c.generated.gaps}:{})});
   }
   case 'matrix':{
     const keys=['steps','roles','links','depth','relays','changes','joins','forks','guards'];
     console.log(['id','workflow','rules',...keys].join(','));
     for(const c of data.cases){
       for(const rules of engine.variants(c.id)){
         const g=engine.compile(c.id,spec(rules));
         console.log([c.id,csv(c.title),csv(rules.join(' + ')||'Base'),...keys.map(k=>g.stats[k])].join(','));
       }
     }
     break;
   }
   default:throw Error('Use list, roles, mosaic, rules <ID>, plan <ID> [R1 R2 ...], session <ID> [R1 R2 ...], draft <starter> [private shift review], replay <file.json> or matrix, compose <input.json>, compose-plan <input.json>, composition-groups, public-notice <session.json>, session-plan <session.json>.');
 }
}
try{run()}catch(e){console.error(e.message);process.exitCode=1}
