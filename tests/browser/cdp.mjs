import fs from 'node:fs/promises';
export const base='http://127.0.0.1:3001';
const targets=await(await fetch('http://127.0.0.1:9223/json/list')).json();
const target=targets.find(target=>target.type==='page');
const socket=new WebSocket(target.webSocketDebuggerUrl);await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
let sequence=0;const pending=new Map();export const exceptions=[];
socket.addEventListener('message',event=>{const message=JSON.parse(event.data);if(message.id){const request=pending.get(message.id);pending.delete(message.id);if(message.error)request.reject(new Error(JSON.stringify(message.error)));else request.resolve(message.result);}if(message.method==='Runtime.exceptionThrown')exceptions.push(message.params.exceptionDetails.text+': '+message.params.exceptionDetails.exception?.description);});
export function cdp(method,params={}){return new Promise((resolve,reject)=>{const id=++sequence;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});}
export async function evaluate(expression){const result=await cdp('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(result.exceptionDetails)throw Error(result.exceptionDetails.exception?.description||result.exceptionDetails.text);return result.result.value;}
export const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
export async function until(expression){for(let retry=0;retry<80;retry++){try{if(await evaluate(expression))return;}catch{}await delay(100);}throw Error('Timed out: '+expression);}
export async function navigate(path){await cdp('Page.navigate',{url:base+path});await until(`location.pathname===${JSON.stringify(path.split('?')[0].split('#')[0])}&&document.readyState==='complete'&&!!document.querySelector('main,.auth-page,.payment-page')`);await delay(180);await until(`!document.querySelector('[aria-label="Loading demo"]')`);}
export async function size(width,height=900){await cdp('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});await cdp('Emulation.setTouchEmulationEnabled',{enabled:width<1025,maxTouchPoints:1});}
export async function tap(selector){await until(`!!document.querySelector(${JSON.stringify(selector)})`);await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center',behavior:'instant'})`);await delay(60);const rect=await evaluate(`(()=>{const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[rect]});await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await delay(100);}
export async function button(text){const selector=await evaluate(`(()=>{const item=[...document.querySelectorAll('button,a.button')].find(item=>item.textContent.trim()===${JSON.stringify(text)});if(!item)throw Error('Missing button '+${JSON.stringify(text)});item.setAttribute('data-test-target','true');return '[data-test-target="true"]'})()`);await tap(selector);await evaluate(`document.querySelector('[data-test-target]')?.removeAttribute('data-test-target')`);}
export async function fill(selector,value){await tap(selector);await evaluate(`(()=>{const item=document.querySelector(${JSON.stringify(selector)});item.focus();item.select()})()`);await cdp('Input.insertText',{text:value});await delay(100);}
export async function select(selector,value){await evaluate(`(()=>{const item=document.querySelector(${JSON.stringify(selector)});item.value=${JSON.stringify(value)};item.dispatchEvent(new Event('change',{bubbles:true}));})()`);await delay(100);}
export const readState=()=>evaluate(`JSON.parse(localStorage.getItem('edunest.demo.v2'))`);
export async function screenshot(name){const result=await cdp('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await fs.writeFile('artifacts/'+name+'.png',Buffer.from(result.data,'base64'));}
export function close(){socket.close();}
await cdp('Page.enable');await cdp('Runtime.enable');
