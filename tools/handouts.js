'use strict';
// Optional print build. Requires Playwright and Chromium.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const data=require('../src/data');
(async()=>{
 const html=path.resolve(process.argv[2]||'kOA-Workflow-Studio.html');
 const out=path.resolve(process.argv[3]||'handouts');
 fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,headless:true});
 try{
   const page=await browser.newPage();
   await page.goto(pathToFileURL(html).href);
   await page.evaluate(()=>document.fonts.ready);
   for(const c of data.cases){
     const prefix=String(c.number).padStart(2,'0');
     await page.evaluate(id=>{go(id);printDoc();document.title=g.c.title+' • kOA'},c.id);
     const result=await page.pdf({path:path.join(out,prefix+'-'+(c.number===14?'furniture':c.id.slice(4))+'.pdf'),printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<div></div>',footerTemplate:'<div style="margin:0 60px;width:100%;font:9px Arial;color:#36545b;display:flex;justify-content:space-between"><span>kOA &nbsp; / &nbsp; WORKFLOW '+prefix+' &nbsp; / &nbsp; STUDIO REHEARSAL</span><div><span class="pageNumber"></span> &nbsp; / &nbsp; <span class="totalPages"></span></div></div>'});
     console.log(c.id,result.length);
   }
 }finally{await browser.close()}
})()
