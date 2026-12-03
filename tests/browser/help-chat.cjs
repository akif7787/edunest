const assert=require('node:assert/strict');
const {createRequire}=require('node:module');
const fs=require('node:fs/promises');
const requireBrowser=createRequire((process.env.HALLMARK_PUPPETEER||process.cwd())+'/package.json');
const puppeteer=requireBrowser('puppeteer-core');
(async()=>{
 const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
 const page=await browser.newPage();const errors=[],posts=[],external=[];const results=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('request',request=>{if(request.method()==='POST')posts.push(request.url());if(!request.url().startsWith('http://127.0.0.1:3000')&&!request.url().startsWith('data:'))external.push(request.url())});
 async function open(){await page.click('.help-launcher');await page.waitForSelector('.help-dialog[open]');await page.waitForFunction(()=>document.activeElement.id==='help-question');}
 async function ask(text){const count=await page.$$eval('.help-message-assistant',items=>items.length);await page.type('#help-question',text);await page.click('.help-send');await page.waitForFunction(count=>document.querySelectorAll('.help-message-assistant').length>count,{},count);return page.$eval('.help-message-assistant:last-of-type',element=>element.innerText)}
 try {
  await page.setViewport({width:1440,height:900});await page.goto('http://127.0.0.1:3000/',{waitUntil:'networkidle0'});await open();
  assert.ok(await page.$eval('.help-send',button=>button.disabled));
  await page.click('.help-starters button:nth-child(2)');await page.waitForFunction(()=>document.querySelectorAll('.help-message-assistant').length===2);
  assert.match(await page.$eval('.help-message-assistant:last-of-type',element=>element.innerText),/dummy 11-digit/);
  assert.match(await ask('কুইজ কিভাবে দেব?'),/৬০%/);
  await page.screenshot({path:'artifacts/help-chat-1440.png'});
  await page.keyboard.press('Escape');assert.ok(await page.$eval('.help-launcher',button=>button===document.activeElement));await open();
  await page.click('[aria-label="Clear conversation"]');assert.equal(await page.$$eval('.help-message',items=>items.length),1);
  assert.match(await ask('What is the capital of Peru?'),/not a general AI/);
  await ask('How much is Physics?');assert.match(await ask('koto taka'),/1,500/);
  await page.click('.help-message-assistant:last-of-type a');await page.waitForFunction(()=>location.pathname==='/student/course-details');assert.equal(await page.$('.help-dialog[open]'),null);
  await open();assert.ok((await page.$$('.help-message')).length>1);await page.keyboard.press('Escape');
  results.push('English, Bengali, suggestions, unknown fallback, course-price follow-up, local navigation and conversation continuity');
  for(const [width,height]of [[320,740],[390,844],[768,1024],[640,360],[1440,900]]){
   await page.setViewport({width,height});await open();await new Promise(resolve=>setTimeout(resolve,250));
   const bounds=await page.$eval('.help-dialog',element=>{const r=element.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:innerWidth,height:innerHeight,scroll:document.documentElement.scrollWidth}});
   assert.ok(bounds.left>=0&&bounds.right<=width&&bounds.top>=0&&bounds.bottom<=height,JSON.stringify(bounds));assert.ok(bounds.scroll<=width);
   for(let i=0;i<15;i++){await page.keyboard.press('Tab');assert.ok(await page.evaluate(()=>document.querySelector('.help-dialog').contains(document.activeElement)));}
   if(width===390)await page.screenshot({path:'artifacts/help-chat-390.png'});
   await page.keyboard.press('Escape');results.push(`Modal bounds, keyboard trap and Escape at ${width}x${height}`);
  }
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await open();assert.match(await ask('How do I start teaching?'),/Free plan|academy/);await page.keyboard.press('Escape');
  await page.reload({waitUntil:'networkidle0'});await open();assert.equal(await page.$$eval('.help-message',items=>items.length),1);
  assert.deepEqual(posts,[]);assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
  results.push('Reduced motion, refresh clears chat, no POST or external network requests, no JavaScript errors');
  await fs.writeFile('artifacts/help-chat-browser.json',JSON.stringify({results,posts,external,errors},null,2));console.log(results.join('\n'));
 } finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
