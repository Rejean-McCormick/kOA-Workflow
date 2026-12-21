'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const data=require('../src/data');
const pages=require('../tools/wiki');
const engine=require('../src/engine')(data);
const read=f=>fs.readFileSync(path.resolve(root,f),'utf8');
const run=(tool,...args)=>execFileSync(process.execPath,['tools/'+tool+'.js',...args],{cwd:root,encoding:'utf8',maxBuffer:5e6});
test('The offline application rebuilds byte for byte',()=>{
  const tmp=fs.mkdtempSync(path.join(root,'.check-'));
  try{
    const out=path.join(tmp,'studio.html');
    run('build',out);
    assert.equal(read(out)===read('kOA-Workflow-Studio.html'),true,'Regenerate the standalone app with npm run build');
  }finally{fs.rmSync(tmp,{recursive:true,force:true})}
});
test('GitHub description fits and all local documentation links resolve',()=>{
  const description=read('DESCRIPTION.txt').trim();
  assert.equal(description,require('../package.json').description);
  assert.ok(description.length>0&&description.length<=350&&!description.includes('\n'));
  const files=['README.md','CONTRIBUTING.md','Workflow-Codex.md'];
  for(const folder of ['wiki','docs'])for(const f of fs.readdirSync(path.join(root,folder)))if(f.endsWith('.md'))files.push(folder+'/'+f);
  for(const name of files){
    for(const m of read(name).matchAll(/\]\(([^)\n]+)\)/g)){
      const ref=m[1].split('#')[0];
      if(!ref||ref.startsWith('https://'))continue;
      const abs=path.resolve(root,path.dirname(name),ref);
      assert.ok(abs.startsWith(root+path.sep)&&fs.existsSync(abs),name+' has a missing target '+ref);
    }
  }
});
test('Wiki navigation covers all pages in portable and owner-specific exports',()=>{
  const wiki=pages(),url='https://github.com/example/kOA-Workflow/wiki',web=pages(url);
  const names=Object.keys(wiki).filter(k=>!k.startsWith('_'));
  assert.equal(names.length,12);
  assert.ok(wiki['Home.md']&&wiki['_Footer.md']&&wiki['_Sidebar.md']);
  for(const file of names){
    const k=file.slice(0,-3);
    assert.ok(wiki['_Sidebar.md'].includes('|'+k+']]'));
    assert.ok(web['_Sidebar.md'].includes(']('+url+'/'+k+')'));
    if(k!=='Home')assert.ok(wiki['Home.md'].includes('|'+k+']]'));
  }
  assert.throws(()=>pages('not a wiki root'));
  for(const name of Object.keys(wiki)){
    assert.ok(!wiki[name].includes('](Home.md)'));
    for(const m of wiki[name].matchAll(/\[\[([^\]|]+)\|([^\]]+)\]\]/g))assert.ok(wiki[m[2]+'.md']);
  }
});
test('All 14 wiki exercises refer to the correct rule and anchor',()=>{
  const md=read('wiki/Case-Library.md');
  for(const c of data.cases){
    const line=md.split('\n').find(l=>l.includes('`'+c.id+'`'));
    assert.ok(line&&line.includes(c.title),c.id);
    assert.ok(data.rules[c.id].some(r=>line.includes('`'+r.id+'` → `'+r.before+'`')),c.id);
  }
});
test('CLI regenerates the checked-in examples and validates saved sessions',()=>{
  for(const [file,...args] of [
    ['variants.csv','matrix'],['mosaic-links.json','mosaic'],['furniture-plan.json','plan','14','R2'],
    ['furniture-session.json','session','14','R2'],['appeal-session.json','draft','appeal','private','review']]){
    assert.ok(run('cli',...args)===read('examples/'+file),file+' is out of sync');
  }
  assert.deepEqual(JSON.parse(read('examples/shipping-delay-session.json')),engine.shippingDemo());
  const result=JSON.parse(run('cli','replay','examples/shipping-delay-session.json'));
  assert.equal(result.accepted,14);assert.equal(result.status.D16,'wait');
  assert.equal(fs.readdirSync(path.join(root,'handouts')).filter(f=>f.endsWith('.pdf')).length,14);
});
