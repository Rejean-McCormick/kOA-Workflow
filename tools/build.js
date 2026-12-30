'use strict';
const fs=require('node:fs'),path=require('node:path'),data=require('../src/data');
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f),'utf-8');
const font=(w,n)=>'@font-face{font-family:DM; font-weight:'+w+'; src:url(data:font/ttf;base64,'+fs.readFileSync(path.resolve(__dirname,'../assets/DMSans_'+n+'.ttf')).toString('base64')+') format("truetype");}';
const journeys=JSON.parse(read('data/journeys.json'));
const safe=value=>JSON.stringify(value).replaceAll('<','\\u003c');
if(journeys.length!==100||journeys.some(r=>r.stories.length!==5))throw Error('Expected five tasks for each of 100 roles.');
const extension=['const JOURNEYS='+safe(journeys)+';', 'const JOURNEY_CSS='+safe(read('src/journeys.css'))+';', read('src/journeys.js')].join('\n');
const page=read('src/index.html').replace('/*STYLE*/',()=>font(400,'400Regular')+font(700,'700Bold')+read('src/style.css')+read('src/directory.css')).replace('/*APP*/',()=>[
  read('src/composer.js'),read('src/engine.js'),'const DATA='+JSON.stringify(data).replaceAll('<','\\u003c')+';',read('src/composition-ui.js'),read('src/app.js').replace('/*JOURNEYS*/',()=>extension).replace('/*DIRECTORY*/',()=>read('src/directory.js'))
].join('\n')).replace('/*OFL*/',()=>read('assets/OFL-DMSans.txt').replaceAll('--','–'));
const file=process.argv[2]||'kOA-Workflow-Studio.html';
fs.writeFileSync(file,page);
console.log(file,Buffer.byteLength(page),'bytes');
