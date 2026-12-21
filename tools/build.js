'use strict';
const fs=require('node:fs'),path=require('node:path'),data=require('../src/data');
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f),'utf-8');
const font=(w,n)=>'@font-face{font-family:DM; font-weight:'+w+'; src:url(data:font/ttf;base64,'+fs.readFileSync(path.resolve(__dirname,'../assets/DMSans_'+n+'.ttf')).toString('base64')+') format("truetype");}';
const page=read('src/index.html').replace('/*STYLE*/',()=>font(400,'400Regular')+font(700,'700Bold')+read('src/style.css')+read('src/directory.css')).replace('/*APP*/',()=>[
  read('src/engine.js'),'const DATA='+JSON.stringify(data).replaceAll('<','\\u003c')+';',read('src/app.js').replace('/*DIRECTORY*/',()=>read('src/directory.js'))
].join('\n')).replace('/*OFL*/',()=>read('assets/OFL-DMSans.txt').replaceAll('--','–'));
const file=process.argv[2]||'kOA-Workflow-Studio.html';
fs.writeFileSync(file,page);
console.log(file,Buffer.byteLength(page),'bytes');
