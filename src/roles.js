'use strict';
// Role sources remain independent of the legacy Koali workshop maps.
const path=require('node:path'),fs=require('node:fs');
const dir=path.resolve(__dirname,'../data/roles');
module.exports=function loadRoles(patterns){
  const catalog=Object.fromEntries(patterns.map(x=>[x.id,x]));
  const counts=require('../data/quebec-2024.json');
  return fs.readdirSync(dir).filter(file=>/^W\d{3}\.json$/.test(file)).sort().map(file=>{
    const {steps:raw,exception,trigger,finish,measure,title,...p}=require(path.join(dir,file));
    if(p.id+'.json'!==file)throw Error('Role ID does not match '+file);
    const stations=[...new Set([p.role,...raw.map(s=>s.actor)])];
    const roles=stations.map(name=>{
      const actions=raw.filter(s=>s.actor===name);
      return {name,role:name===p.role?'Lead role':'Collaborator',entry:actions[0].place,limit:p.boundary,
        resume:actions.map(s=>s.id+' · '+s.place).join(' / ')};
    });
    const steps=raw.map((s,i)=>{
      const m=catalog[s.pattern], successors=raw.filter(x=>x.needs.includes(s.id));
      const isEnd=i===raw.length-1;
      const question=i===0?trigger:m.title;
      const result=isEnd?finish:'Pass to '+successors.map(x=>x.actor+' at '+x.id).join(' and ')+'.';
      return {...s,stage:i===0?'T0':isEnd?'T2':'T1',when:s.id,question,
        result,visible:p.boundary,alternative:'',recovery:m.recovery};
    });
    const condition={...exception,id:'R1',trigger:exception.title,visible:p.boundary,
      result:'Return to '+exception.before+' with the additional evidence.'};
    const stages=['Open the case','Work and handoffs','Confirm the outcome'].map((title,i)=>({
      id:'T'+i,title,tasks:steps.filter(s=>s.stage==='T'+i).map(s=>({id:p.id+'-'+s.id,title:s.action}))
    }));
    const scope=counts.find(x=>x.id===p.id);
    if(scope)p.employment=scope;
    return {id:p.id,number:Number(p.id.slice(1)),title,profile:p,domain:p.group,steps,roles,stages,
      hook:trigger,start:raw[0].place,finish,measure,condition,
      systems:[...new Set([...raw,exception].map(s=>s.place.split(' · ')[0].trim()))],
      discussion:'When “'+exception.title+'” occurs, which decisions must wait and which evidence can the team keep?',
      tests:[{event:exception.title,response:exception.action+' '+exception.recovery,proof:exception.proof}]};
  });
};
