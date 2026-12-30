'use strict';
// Optional offline browser smoke test: Node 24, Playwright and Chromium required.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,headless:true});
 try{
 const context=await browser.newContext({offline:true,viewport:{width:1400,height:1000}});
 const page=await context.newPage(),errors=[],remote=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(/^https?:/.test(r.url()))remote.push(r.url())});
 page.on('dialog',d=>d.accept());
 const click=(a,v)=>page.locator('[data-a="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':'')).first().click();
 const check=async(text)=>assert.ok((await page.locator('body').innerText()).includes(text),'Missing UI text '+text);
 const importSample=async(name)=>{await page.locator('#read').setInputFiles(path.resolve(__dirname,'../examples/'+name+'.json'));await page.waitForTimeout(160)};
 const openStep=async(id)=>{await page.locator('button.item[data-a="step"][data-v="'+id+'"]').click()};
 const studioUrl=pathToFileURL(path.resolve(__dirname,'../kOA-Workflow-Studio.html')).href;
 await page.goto(studioUrl);
 await check('500 journeys');
 await click('mode','100 roles');
 await check('100 roles, 500 journeys');
 await click('directoryFilter','trial');
 await click('profile','W031');
 await click('roleTrial','W031');
 await check('R1');await check('A homepage tile still promises all regions');
 await openStep('D04');await check('D02');await check('D03');
 // Original role and workshop retain existing behavior.
 await page.goto(studioUrl+'#W071/D03/orkestra');
 await page.locator('button.item.active[data-a="step"][data-v="D03"]').waitFor();
 await click('orkestra-return');
 await check('Return to OrKestra');
 await check('Alt+Tab');
 await page.goto(studioUrl+'#ksm-roadworks/D10');
 await check('D10');await check('Orgo · Inspection');
 await importSample('shipping-delay-session');await check('Table 17 waits its turn');await openStep('D16');await check('Waiting for');
 // Create from explicit inputs and edit generated prose/station without changing structure.
 await click('new');await click('composeInput');await check('Composition input');
 await page.locator('#composeInput button[type="submit"],#composeInput button.primary').click();
 await check('Build a workflow');await click('editstep','L01');
 assert.equal(await page.locator('#actor').isDisabled(),true);
 await page.locator('#action').fill('Review commissioned scope and preserve distinct section versions.');
 await page.locator('#draftStep button.primary').click();
 await page.locator('#draft button.primary').click();
 await check('One street, two sections');await check('3 input gaps to review');await check('Composition provenance');
 await importSample('street-partial-session');await check('15 / 26 accepted');
 await click('public');await check('Section A');assert.ok(!(await page.locator('#dialog').innerText()).includes('Section B'));await click('close');
 await importSample('street-refusal-session');await check('Refused handoff');await check('Assigned owner · Alex');
 await click('recoverTask','L06');await check('Recovery · C001');
 await page.locator('#memo').fill('Fictional standby designation verified.');await page.locator('#confirm').check();await page.locator('#note button.primary').click();
 await check('Proposed receiver: Taylor');await openStep('L06');await click('resume');await page.locator('#memo').fill('Alternate opens same version.');await page.locator('#note button.primary').click();
 await click('accept');await page.locator('#memo').fill('Alternate confirms open work and version.');await page.locator('#confirm').check();await page.locator('#note button.primary').click();await check('Assigned owner · Taylor');
 await importSample('street-correction-session');await check('Notice correction');await click('public');await check('correction pending');await click('close');
 await openStep('L18');await click('mode','History');await check('Reopened');
 await click('mode','Studio');
 if(process.env.SMOKE_SCREENSHOT)await page.screenshot({path:process.env.SMOKE_SCREENSHOT,fullPage:true});
 assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
 console.log('Offline Chromium smoke PASS: W031/R1, OrKestra W071/D03, Koali roadworks, furniture session, generated draft editing, partial public notice, refusal recovery, correction session/history; no page errors or remote requests.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
