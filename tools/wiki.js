'use strict';
// Render the repository's relative Markdown links for a portable GitHub Wiki.
const fs=require('node:fs');
const path=require('node:path');
const source=path.resolve(__dirname,'../wiki');
function pages(base=''){
  if(base&&!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/wiki$/.test(base))
    throw Error('Expected a GitHub wiki root URL without a trailing slash.');
  const files=fs.readdirSync(source).filter(f=>f.endsWith('.md')).sort();
  const out={};
  for(const name of files){
    const page=fs.readFileSync(path.join(source,name),'utf8');
    out[name]=page.replace(/^# [^\n]+\n\n/,'').replace(/\[([^\]\n]+)\]\(([\w-]+)\.md\)/g,(_,label,k)=>{
      if(!files.includes(k+'.md')) throw Error(name+' links to a missing page '+k);
      return base?'['+label+']('+base+'/'+k+')':'[['+label+'|'+k+']]';
    });
  }
  return out;
}
if(require.main===module){
  const target=path.resolve(process.argv[2]||'build/wiki');
  const content=pages(process.argv[3]);
  fs.mkdirSync(target,{recursive:true});
  if(fs.readdirSync(target).length)throw Error('Choose a new or empty output directory. No pages were written.');
  for(const [name,body] of Object.entries(content))fs.writeFileSync(path.join(target,name),body,{flag:'wx'});
  console.log(Object.keys(content).length+' wiki files written to '+target);
}
module.exports=pages;
