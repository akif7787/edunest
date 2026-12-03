export const courses = [
 {title:'HSC Physics by Rahman Sir', short:'HSC Physics', teacher:'Mahmud Rahman', lessons:24, price:'1,500', color:'peach', subject:'PHYSICS', icon:'Atom'},
 {title:'HSC Higher Mathematics', short:'HSC Higher Mathematics', teacher:'Farid Sir', lessons:30, price:'1,800', color:'mint', subject:'MATHEMATICS', icon:'Sigma'},
 {title:'HSC Chemistry Essentials', short:'HSC Chemistry Essentials', teacher:'Nadia Ma’am', lessons:20, price:'1,600', color:'lilac', subject:'CHEMISTRY', icon:'FlaskConical'}
];
export const lessonLists = [
 ['Introduction to motion','Vectors and scalars','Newton’s laws of motion','Work, energy and power','Gravitation'],
 ['Functions and graphs','Trigonometric identities','Differentiation','Integration','Coordinate geometry'],
 ['Atomic structure','Periodic properties','Chemical bonding','Mole concept','Chemical equilibrium']
];
export const learningOutcomes = [
 ['Describe motion using vectors','Apply Newton’s laws to problems','Explain work and energy','Explore gravitation'],
 ['Interpret functions and graphs','Apply trigonometric identities','Solve derivatives and integrals','Use coordinate geometry'],
 ['Describe atomic structure','Explain periodic trends','Compare chemical bonds','Solve mole and equilibrium problems']
];
export const quizQuestions = [
 {question:'What is the SI unit of force?',options:['Newton','Joule','Watt','Pascal'],correct:0},
 {question:'Which law relates force, mass and acceleration?',options:['First law','Second law','Third law','Law of gravitation'],correct:1},
 {question:'What is the acceleration due to gravity near Earth?',options:['2.8 m/s²','5.4 m/s²','9.8 m/s²','15 m/s²'],correct:2},
 {question:'A body at rest remains at rest unless acted upon by what?',options:['Time','An external force','Mass','Speed'],correct:1},
 {question:'For every action there is an equal and opposite reaction. Which law is this?',options:['First law','Second law','Third law','Ohm’s law'],correct:2}
];
export const menus:Record<string,string[]> = {
 teacher:['Search Results','Dashboard','My Courses','Course Builder','Lesson Editor','Course Details','Quiz Builder','Quiz Results & Grading','Assignments','Live Classes','Announcements','Certificates','Discounts & Coupons','Payout Settings','Course Analytics','Notifications','Profile Settings','Digital Downloads','Payment Gateway Settings','Staff & Instructor Management','Academy Branding & Domain','Enrolment Approvals','Course Reviews & Ratings','My Subscription & Billing','Earnings','Course Preview as Student'],
 student:['Dashboard','Browse Courses','Search Results','Course Details','Enrolment & Checkout','Lesson Player','Quiz Attempt','Quiz Result Review','Assignment Submission','Live Class Join','Discussion / Q&A','Discussion Thread Detail','My Learning','My Progress','My Notes','Leaderboard','My Certificates','Certificate View','My Orders / Payment History','Wishlist','Profile Settings','Notifications'],
 admin:['Search Results','Course Details','Dashboard','Academies List','Academy Detail','Users Management','User Detail','Subscription Plans Management','Platform Finance / Revenue','Platform Analytics','Support Tickets','Content Moderation','System Settings','Admin Notifications']
};
export const slug=(s:string)=>s.toLowerCase().replace(/&/g,'and').replace(/\//g,' ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const route=(role:string,title:string)=>`/${role}/${slug(title)}`;
