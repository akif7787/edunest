import type {DemoState} from '../types/demo';
import type {StudyState} from '../types/study';
import {lessonLists} from './data';
export function initialStudy():StudyState {return {xp:0,rewards:[],badges:[],activityDates:[],lessonsByDate:{},dailyGoal:1,lastLesson:null,focus:{mode:'focus',remaining:1500,deadline:null,sessionId:null},mastery:[],notes:{},replies:[],classAt:null,celebratedCertificates:[]};}
export function dayKey(date=new Date()) {return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
export function shiftDay(day:string,delta:number) {const date=new Date(day+'T12:00:00');date.setDate(date.getDate()+delta);return dayKey(date);}
export function streakDays(dates:string[],today=dayKey()) {let cursor=dates.includes(today)?today:shiftDay(today,-1);let count=0;while(dates.includes(cursor)){count++;cursor=shiftDay(cursor,-1);}return count;}
export function courseLessons(state:DemoState,index:number):string[] {return index===3?(state.course?.lessonTitles||[state.course?.lesson||''].filter(Boolean)):(lessonLists[index]||[]);}
export function progressPercent(state:DemoState,index:number){const lessons=courseLessons(state,index);return lessons.length?Math.round(lessons.filter((_,lesson)=>state.completedLessons.includes(`${index}:${lesson}`)).length/lessons.length*100):0;}
export const badgeRules=[['First Steps','Complete your first lesson'],['Quiz Star','Pass any quiz'],['On Fire','Study on 3 consecutive days'],['Bookworm','Complete every demo lesson in a course']];
/** Derive rewards from transitions, with durable event IDs to prevent duplicate XP. */
export function rewardStudy(previous:DemoState,next:DemoState,now=new Date()):DemoState {
 const today=dayKey(now);const study={...next.study,rewards:[...next.study.rewards],badges:[...next.study.badges],activityDates:[...next.study.activityDates],lessonsByDate:{...next.study.lessonsByDate}};
 const activity=()=>{if(!study.activityDates.includes(today))study.activityDates.push(today);};
 const reward=(id:string,xp:number)=>{if(!study.rewards.includes(id)){study.rewards.push(id);study.xp+=xp;}};
 for(const key of next.completedLessons){if(typeof key==='string'&&!previous.completedLessons.includes(key)){activity();study.lessonsByDate[today]=Array.from(new Set([...(study.lessonsByDate[today]||[]),key]));reward('lesson:'+key,10);}}
 for(const [index,attempt] of Object.entries(next.attempts)){if(attempt.submitted&&!previous.attempts[index]?.submitted){activity();if(attempt.score/(attempt.questions?.length||5)>=.6)reward('quiz:'+index,50);}}
 if(next.study.focus.mode==='break'&&previous.study.focus.mode==='focus'&&previous.study.focus.deadline!==null&&previous.study.focus.deadline<=now.getTime()&&previous.study.focus.sessionId){activity();reward('focus:'+previous.study.focus.sessionId,10);}
 if((study.lessonsByDate[today]?.length||0)>=study.dailyGoal)reward('goal:'+today,20);
 const earned=[next.completedLessons.length>0,Object.values(next.attempts).some(attempt=>attempt.submitted&&attempt.score/(attempt.questions?.length||5)>=.6),streakDays(study.activityDates,today)>=3,next.enrolled.some(index=>progressPercent(next,index)===100)];
 badgeRules.forEach(([name],index)=>{if(earned[index]&&!study.badges.includes(name))study.badges.push(name);});
 return {...next,study};
}
// Definitions checked against NASA Glenn's Newton's Laws of Motion (see flashcard source link).
export const physicsCards=[
 {question:'What does Newton’s First Law state?',answer:'With zero net external force, an object stays at rest or moves at constant velocity in a straight line.'},
 {question:'How are net force, mass and acceleration related?',answer:'For constant mass, net force F = ma. Acceleration points in the direction of the net force.'},
 {question:'What does Newton’s Third Law state?',answer:'Two interacting objects exert forces of equal magnitude and opposite direction on each other.'},
 {question:'What happens if net force doubles while mass stays constant?',answer:'Acceleration doubles, because a = F / m.'},
 {question:'What happens if mass doubles under the same net force?',answer:'Acceleration halves, because a = F / m.'},
 {question:'Can an object move when the net force is zero?',answer:'Yes. It can move with constant velocity; zero net force means zero acceleration.'}
];
