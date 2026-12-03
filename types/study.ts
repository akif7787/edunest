export type FocusState = {mode:'focus'|'break'; remaining:number; deadline:number|null; sessionId:string|null};
export type StudyState = {
 xp:number; rewards:string[]; badges:string[]; activityDates:string[];
 lessonsByDate:Record<string,string[]>; dailyGoal:1|2|3;
 lastLesson:{course:number;lesson:number}|null;
 focus:FocusState; mastery:number[]; notes:Record<string,string>;
 replies:{id:string;body:string;date:string}[]; classAt:number|null; celebratedCertificates:number[];
};
