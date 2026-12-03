import {initialStudy} from './study';
import type { DemoState } from '../types/demo';
import {courses, quizQuestions} from './data';

export const DEMO_STORAGE_KEY = 'edunest.demo.v2';
export function initialDemoState(): DemoState {
  return {study:initialStudy(),academy:null, course:null, enrolled:[], orders:[], attempts:{}, completedLessons:[], wishlist:[], records:{}, payoutMethod:'', payoutRequested:false, studentApproved:false, ticketStatus:'open', userStatus:'active', planName:'Free'};
}
export function readDemoState(): DemoState {
  if (typeof window === 'undefined') return initialDemoState();
  try { const data = localStorage.getItem(DEMO_STORAGE_KEY); if(!data)return initialDemoState(); const parsed=JSON.parse(data); return {...initialDemoState(),...parsed,study:{...initialStudy(),...parsed.study}}; } catch { return initialDemoState(); }
}
export function saveDemoState(state: DemoState): void {
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new Event('edunest-demo-change'));
}
export function gradeAnswers(answers: Record<number, number>, correct: number[]): number {
  return correct.reduce((total, answer, index) => total + (answers[index] === answer ? 1 : 0), 0);
}
export function hasPassed(score: number, questionCount: number): boolean { return questionCount > 0 && score / questionCount >= 0.6; }

export function selectedIndex():number { if(typeof window==='undefined') return 0; const value=Number(new URLSearchParams(window.location.search).get('course')||0); return Number.isInteger(value)&&value>=0&&value<=3?value:0; }
export function courseAt(state:DemoState,index:number) {
 if(index===3 && state.course) return {title:state.course.title, short:state.course.title, teacher:'Mahmud Rahman', lessons:state.course.lessonTitles?.length||Number(Boolean(state.course.lesson)), price:state.course.price||'1,500', color:'peach', subject:'DEMO COURSE',icon:'BookOpen',description:state.course.description};
 return {...(courses[index] || courses[0]),description:''};
}
export function questionsFor(state:DemoState,index:number) { return index===3 && state.course?.questions?.length ? state.course.questions : quizQuestions; }
export function successfulRevenue(state:DemoState,teacherOnly=false) { return state.orders.filter(order=>order.status==='success'&&(!teacherOnly||order.courseIndex===0||order.courseIndex===3)).reduce((sum,order)=>sum+Number((order.price||courseAt(state,order.courseIndex).price).replace(/,/g,'')),0); }
