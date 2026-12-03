const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
require.extensions['.ts']=(module,filename)=>{module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,filename)};
const {getHelpReply,MAX_HELP_MESSAGE}=require('../lib/help-guide.ts');
const {helpTopics,helpRouteLinks}=require('../lib/help-knowledge.ts');
test('guide distinguishes roles, enrolment, real-payment limitations and quiz rules',()=>{
 assert.equal(getHelpReply('How do I enrol?').topic,'enrolment');
 assert.equal(getHelpReply('Open an academy').topic,'teacher');
 assert.equal(getHelpReply('How do I publish a course?').topic,'publish');
 assert.match(getHelpReply('Can I get a refund?').text,/cannot check transactions or issue refunds/);
 assert.match(getHelpReply('quiz').text,/1 mark.*15 minutes.*1 attempt/s);
 assert.match(getHelpReply('quiz').text,/60%/);
 assert.match(getHelpReply('certificate').text,/not an official credential/);
});
test('Bengali and Banglish receive grounded Bengali help',()=>{
 assert.equal(getHelpReply('কিভাবে ভর্তি হব?').topic,'enrolment');
 assert.match(getHelpReply('vorti kivabe korbo').text,/ভর্তি|checkout/);
 assert.equal(getHelpReply('শিক্ষক হিসেবে একাডেমি খুলব').topic,'teacher');
 assert.equal(getHelpReply('বিকাশ পেমেন্ট ব্যর্থ').topic,'payment');
 assert.equal(getHelpReply('কুইজ কিভাবে দেব').topic,'quiz');
});
test('specific courses and follow-up prices preserve context and demo amounts',()=>{
 const reply=getHelpReply('How much is HSC Physics?');assert.equal(reply.topic,'course-0');assert.match(reply.text,/1,500 \(Demo\)/);
 assert.match(getHelpReply('koto taka',reply.topic).text,/1,500/);
 assert.equal(getHelpReply('Free plan and pricing').topic,'pricing');
 assert.equal(getHelpReply('tell me more','teacher').topic,'teacher');
});
test('unknown questions are not fabricated and private data is not claimed',()=>{
 assert.equal(getHelpReply('What is the capital of Peru?').topic,null);
 assert.match(getHelpReply('What is the capital of Peru?').text,/not a general AI/);
 assert.match(getHelpReply('privacy').text,/does not read your stored activity/);
 assert.match(getHelpReply('<script>alert(1)</script>').text,/reliable answer/);
 assert.equal(getHelpReply('x'.repeat(MAX_HELP_MESSAGE+100)).topic,null);
});
test('every returned destination exists and uses a local route',()=>{
 for(const link of [...helpTopics.flatMap(topic=>topic.links),...helpRouteLinks]){
  assert.ok(link.href.startsWith('/')&&!link.href.startsWith('//'));
  const pathname=link.href.split('?')[0];assert.ok(fs.existsSync('app'+pathname+'/page.tsx'),link.href);
 }
});
