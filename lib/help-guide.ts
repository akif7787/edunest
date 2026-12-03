import {helpTopics, helpRouteLinks} from './help-knowledge';
import type {HelpReply} from '../types/help';

export const MAX_HELP_MESSAGE = 600;
const normalize = (text:string)=>text.normalize('NFKC').toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
export const isBanglaQuestion = (text:string)=>/[\u0980-\u09ff]/.test(text)||/\b(ki|kivabe|kibhabe|koto|korbo|korte|chai|chachi|ase|ache|hobe|hocche|vorti|bhorti|taka|khulbo|shikhte|khoroch|bolen|daw|dao)\b/i.test(text);
const contains = (text:string,phrase:string)=>{
  const query=normalize(phrase);
  return /[\u0980-\u09ff]/.test(query)?text.includes(query):` ${text} `.includes(` ${query} `);
};
export function getHelpReply(message:string, previousTopic:string|null=null, pathname='/'):HelpReply {
  const query=normalize(message.slice(0,MAX_HELP_MESSAGE));
  const bangla=isBanglaQuestion(message);
  if(!query) return {text:bangla?'EduNest নিয়ে আপনার প্রশ্ন লিখুন।':'Ask a question about EduNest to get started.',links:[],topic:null};
  if(/^(hi|hello|hey|হাই|হ্যালো|সালাম|আসসালামু আলাইকুম|assalamu alaikum)$/.test(query)) {
    return {text:bangla?'স্বাগতম! আমি EduNest Guide। ভর্তি, একাডেমি খোলা, কুইজ বা Demo পেমেন্ট নিয়ে সাহায্য করতে পারি। আপনি কী জানতে চান?':'Welcome! I’m the EduNest Guide. I can help with courses, opening an academy, quizzes and Demo payments. What would you like to do?',links:helpTopics[0].links,topic:'overview'};
  }
  if(/^(thanks|thank you|ধন্যবাদ|dhonnobad|thank u)$/.test(query)) return {text:bangla?'স্বাগতম! EduNest-এর অন্য কোনো ধাপে সাহায্য লাগলে বলুন।':'You’re welcome! Ask whenever you need help with another EduNest step.',links:[],topic:previousTopic};
  // A short price follow-up refers to the last discussed course, not academy subscriptions.
  const followup=/^(how much|price|cost|fee|koto|koto taka|dam koto|দাম|কত|কত টাকা|দাম কত|ফি কত|how|how do i do that|কিভাবে|কীভাবে|kivabe|kibhabe|তারপর|then|next|more|tell me more)( please)?$/.test(query);
  const previous=helpTopics.find(topic=>topic.id===previousTopic);
  if(previous&&followup) return {text:bangla?previous.bn:previous.en,links:previous.links,topic:previous.id};
  const ranked=helpTopics.map(topic=>({topic,score:topic.keywords.reduce((score,keyword)=>score+(contains(query,keyword)?(topic.id==='overview'?1:['courses','teacher','student'].includes(topic.id)?2:keyword.includes(' ')?4:3):0),0)})).filter(match=>match.score>0).sort((a,b)=>b.score-a.score);
  // An explicit course name is more specific than a generic course/price mention.
  const course=ranked.find(match=>match.topic.id.startsWith('course-'));
  const best=course||ranked[0];
  if(best) return {text:bangla?best.topic.bn:best.topic.en,links:best.topic.links,topic:best.topic.id};
  const role=pathname.split('/')[1];
  const named=helpRouteLinks.filter(link=>contains(query,link.label.replace(/ \(.+\)$/,'')));
  const matching=named.filter(link=>!['student','teacher','admin'].includes(role)||link.href.startsWith(`/${role}/`)).slice(0,3);
  if(matching.length) return {text:bangla?'এই Demo পেজগুলো থেকে কাজটি শুরু করতে পারেন। পরিবর্তন শুধু আপনার ব্রাউজারেই থাকবে।':'These Demo pages can help you get started. Changes remain local to your browser.',links:matching,topic:null};
  return {
    text:bangla?'এই প্রশ্নের নির্ভরযোগ্য উত্তর আমার EduNest গাইডে নেই। আমি সাইটের তথ্যভিত্তিক গাইড, সাধারণ AI নই। কোন পেজ বা কাজ নিয়ে জানতে চান বলুন—ভর্তি, একাডেমি, কুইজ, সার্টিফিকেট বা Demo পেমেন্ট।':'I don’t have a reliable answer to that in the EduNest guide. I’m a built-in site guide, not a general AI. Try naming the page or task: enrolment, your academy, quizzes, certificates or Demo payments.',
    links:[{label:'Help center',href:'/help-center'},{label:'Browse courses',href:'/student/browse-courses'}],topic:null,
  };
}
