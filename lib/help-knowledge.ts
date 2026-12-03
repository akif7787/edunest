import {courses, menus, route} from './data';
import type {HelpTopic} from '../types/help';

export const helpTopics: HelpTopic[] = [
  {
    id: 'overview', title: 'What is EduNest?',
    keywords: ['edunest','what is this','website','new here','get started','help','guide','সাইট','ওয়েবসাইট','কি করে','নতুন','সাহায্য','ki kore','notun','ki korte pari'],
    en: 'EduNest helps teachers and coaching centres in Bangladesh open an online academy. Students can browse HSC courses, enrol, study lessons, take quizzes and earn Demo certificates.\n\nThis is a Demo: accounts, payments and academy activity are simulated in your browser. Are you here to learn or to teach?',
    bn: 'EduNest-এ বাংলাদেশের শিক্ষক ও কোচিং সেন্টার অনলাইন একাডেমি খুলতে পারেন। শিক্ষার্থীরা HSC কোর্স খুঁজে ভর্তি, লেসন, কুইজ ও Demo সার্টিফিকেটের ধাপ দেখতে পারেন।\n\nএটি Demo—অ্যাকাউন্ট, পেমেন্ট ও একাডেমির কাজ ব্রাউজারেই সিমুলেট করা হয়। আপনি শিখতে চান, নাকি পড়াতে চান?',
    links: [{label:'Browse HSC courses',href:'/student/browse-courses'},{label:'Open an academy',href:'/signup?role=teacher'}],
  },
  {
    id: 'student', title: 'Start learning',
    keywords: ['student','learn','learner','শিক্ষার্থী','ছাত্র','শিখতে','পড়তে চাই','student hote','shikhte','porte chai'],
    en: 'To start learning:\n1. Choose Student on the login page.\n2. Browse courses and open a course’s details.\n3. Follow the Demo checkout. No money is charged.\n4. Complete lessons, take the quiz and view your Demo certificate after passing.\n\nAyesha is the demo student at Rahman Coaching Centre.',
    bn: 'শেখা শুরু করতে:\n১. Login পেজে Student বেছে নিন।\n২. Browse Courses থেকে কোর্সের বিস্তারিত দেখুন।\n৩. Demo checkout শেষ করুন—কোনো টাকা কাটবে না।\n৪. লেসন ও কুইজ শেষ করুন। পাস করলে Demo সার্টিফিকেট দেখুন।\n\nRahman Coaching Centre-এর Demo শিক্ষার্থী Ayesha।',
    links: [{label:'Student login',href:'/login?role=student'},{label:'Browse courses',href:'/student/browse-courses'}],
  },
  {
    id: 'teacher', title: 'Open your academy',
    keywords: ['teacher','academy','coaching','teach','শিক্ষক','একাডেমি','কোচিং','পড়াতে','sir','academy khul','porate'],
    en: 'To open your Demo academy:\n1. Sign up as a Teacher.\n2. Create your academy and teacher profile.\n3. Create a course, add lessons and a quiz.\n4. Have the academy approved in the Admin demo.\n5. Publish from My Courses, review enrolments, then explore earnings and payouts.\n\nThe Free plan includes 50 seats, with no card required. Mahmud Rahman runs the Demo Rahman Coaching Centre.',
    bn: 'Demo একাডেমি খুলতে:\n১. Teacher হিসেবে Sign Up করুন।\n২. একাডেমি ও শিক্ষক প্রোফাইল তৈরি করুন।\n৩. কোর্স, লেসন ও কুইজ যোগ করুন।\n৪. Admin demo থেকে একাডেমি অনুমোদন দিন।\n৫. My Courses থেকে প্রকাশ করুন, ভর্তি ও আয়ের ডেমো দেখুন।\n\nFree plan-এ ৫০টি আসন; কার্ড লাগে না। Demo Rahman Coaching Centre-এর শিক্ষক Mahmud Rahman।',
    links: [{label:'Create your academy',href:'/create-your-academy'},{label:'Teacher dashboard',href:'/teacher/dashboard'}],
  },
  {
    id: 'pricing', title: 'Free plan and pricing',
    keywords: ['free','pricing','subscription','plan','cost','price','fee','টাকা','খরচ','ফ্রি','দাম','ফি','taka','khoroch','dam','koto','how much'],
    en: 'Opening an academy starts with the Free plan: 50 student seats and no card required. Course enrolment prices are separate from the academy plan.\n\nDemo course prices: '+courses.map(course=>`${course.short}: ৳${course.price} (Demo)`).join('; ')+'. No real payment is processed in this prototype.',
    bn: 'একাডেমির Free plan-এ ৫০ জন শিক্ষার্থীর আসন আছে, কার্ড লাগে না। কোর্সে ভর্তির দাম একাডেমির প্ল্যান থেকে আলাদা।\n\nDemo কোর্সের দাম: '+courses.map(course=>`${course.short}: ৳${course.price} (Demo)`).join('; ')+ '। এখানে বাস্তবে টাকা নেওয়া হয় না।',
    links: [{label:'See pricing',href:'/pricing'},{label:'Compare Demo courses',href:'/student/browse-courses'}],
  },
  {
    id:'courses',title:'Find an HSC course',keywords:['course','catalog','hsc','কোর্স','বিষয়','বিষয়','subject','search','খুঁজ','kors'],
    en:'Browse HSC Physics, HSC Higher Mathematics and HSC Chemistry Essentials. Filter by subject or price, compare the Demo course details, and save courses to your wishlist. Course labels show illustrative catalog lesson counts; the playable Demo has a smaller sample of lessons.',
    bn:'HSC Physics, HSC Higher Mathematics ও HSC Chemistry Essentials কোর্স আছে। বিষয় বা দাম দিয়ে ফিল্টার করুন, Demo কোর্সের বিস্তারিত দেখুন এবং Wishlist-এ রাখুন। ক্যাটালগের লেসন সংখ্যা উদাহরণ; চালু Demo-তে কিছু নমুনা লেসন আছে।',
    links:[{label:'Browse courses',href:'/student/browse-courses'},{label:'Your wishlist',href:'/student/wishlist'}],
  },
  ...courses.map((course,index):HelpTopic=>({
    id:`course-${index}`,title:course.short,keywords:[course.subject.toLowerCase(),course.short.toLowerCase(),...([['পদার্থ','ফিজিক্স','rahman','রহমান'],['গণিত','ম্যাথ','math','maths','gonit'],['রসায়ন','রসায়ন','কেমিস্ট্রি','rosayon']][index])],
    en:`${course.title} is taught by ${course.teacher}. The displayed enrolment price is ৳${course.price} (Demo). Open the course details to review its sample syllabus and enrolment steps. No real money is charged.`,
    bn:`${course.title} কোর্সের শিক্ষক ${course.teacher}। দেখানো ভর্তি ফি ৳${course.price} (Demo)। কোর্সের বিস্তারিত পেজে নমুনা সিলেবাস ও ভর্তির ধাপ দেখুন। বাস্তবে টাকা কাটা হয় না।`,
    links:[{label:`View ${course.short}`,href:`/student/course-details?course=${index}`},{label:'Demo enrolment',href:`/student/enrolment-and-checkout?course=${index}`}],
  })),
  {
    id:'enrolment',title:'Enrol in a course',keywords:['enrol','enroll','admission','ভর্তি','vorti','bhorti','join course'],
    en:'Open Browse Courses, choose a course and select Enrol now. On the Demo checkout, choose bKash or Nagad, use a dummy 11-digit number, and select Simulate successful payment. The success page links to your lesson and Demo invoice. Never enter a real PIN or OTP.',
    bn:'Browse Courses থেকে একটি কোর্স খুলে Enrol now চাপুন। Demo checkout-এ bKash বা Nagad বেছে নমুনা ১১ সংখ্যার নম্বর দিন, তারপর Simulate successful payment চাপুন। Success পেজ থেকে লেসন ও Demo invoice খুলতে পারবেন। আসল PIN বা OTP দেবেন না।',
    links:[{label:'Choose a course',href:'/student/browse-courses'},{label:'My learning',href:'/student/my-learning'}],
  },
  {
    id:'payment',title:'Demo payments and invoices',keywords:['payment','bkash','nagad','checkout','invoice','failed','fail','refund','pay','পেমেন্ট','বিকাশ','নগদ','রিফান্ড','ব্যর্থ','টাকা কেটে','bill'],
    en:'bKash and Nagad checkout is a simulation. You can try success or failure; neither sends money. Success opens the lesson and invoice. A failed payment offers Try again. Review your Demo orders for payment history.\n\nI cannot check transactions or issue refunds. For a real charge, contact your payment provider. Do not share a PIN, OTP or account details here.',
    bn:'bKash ও Nagad checkout শুধু Demo। সফল বা ব্যর্থ পেমেন্ট পরীক্ষা করা যায়; টাকা পাঠানো হয় না। সফল হলে লেসন ও invoice খুলুন। ব্যর্থ হলে Try again চাপুন। My Orders-এ Demo ইতিহাস দেখুন।\n\nআমি লেনদেন যাচাই বা রিফান্ড করতে পারি না। বাস্তব লেনদেনের সমস্যায় পেমেন্ট সেবাদাতার সঙ্গে যোগাযোগ করুন। PIN, OTP বা অ্যাকাউন্টের তথ্য এখানে দেবেন না।',
    links:[{label:'Demo payment history',href:'/student/my-orders-payment-history'},{label:'Help center',href:'/help-center'}],
  },
  {
    id:'quiz',title:'Quiz rules and results',keywords:['quiz','mcq','exam','mark','pass','attempt','কুইজ','পরীক্ষা','পাস','নম্বর','result','রেজাল্ট'],
    en:'A Demo MCQ quiz gives 1 mark per question, lasts 15 minutes and allows 1 attempt per course in this browser. Pass with 60% or more. After submission, grading is instant and the correct answers are marked in green. Reloading does not restart an active quiz timer. Enrol in the course before starting its quiz.',
    bn:'Demo MCQ কুইজে প্রশ্নপ্রতি ১ নম্বর, সময় ১৫ মিনিট এবং এই ব্রাউজারে কোর্সপ্রতি ১টি সুযোগ। ৬০% বা বেশি পেলে পাস। জমা দিলে সঙ্গে সঙ্গে ফল এবং সবুজ রঙে সঠিক উত্তর দেখা যায়। Reload করলে চলমান কুইজের সময় নতুন করে শুরু হয় না। আগে কোর্সে ভর্তি হন।',
    links:[{label:'My learning',href:'/student/my-learning'},{label:'Quiz result review',href:'/student/quiz-result-review'}],
  },
  {
    id:'certificate',title:'Earn a Demo certificate',keywords:['certificate','সার্টিফিকেট','সনদ','সার্টিফিকিট','certificat'],
    en:'Pass a course’s Demo quiz with at least 60% to unlock its certificate. Open View demo certificate after the result or visit My Certificates. You can print the certificate. It is illustrative, not an official credential, and real certificate verification is not connected.',
    bn:'কোর্সের Demo কুইজে কমপক্ষে ৬০% পেলে সার্টিফিকেট খুলবে। ফলের পরে View demo certificate চাপুন অথবা My Certificates-এ যান। এটি প্রিন্ট করা যায়। এটি উদাহরণ, অফিসিয়াল সনদ নয়; বাস্তব যাচাই চালু নেই।',
    links:[{label:'My certificates',href:'/student/my-certificates'},{label:'My learning',href:'/student/my-learning'}],
  },
  {
    id:'login',title:'Login and profiles',keywords:['login','log in','sign in','signup','sign up','password','otp','account','লগইন','লগ ইন','পাসওয়ার্ড','পাসওয়ার্ড','অ্যাকাউন্ট','একাউন্ট'],
    en:'Choose Student or Teacher on the login page to open the correct Demo dashboard. Sign Up starts role and profile setup. Forgot Password and email verification are Demo screens: no reset email or real OTP is sent. I cannot access or change account details. Use dummy information when exploring this prototype.',
    bn:'Login পেজে Student বা Teacher বেছে নিলে সংশ্লিষ্ট Demo dashboard খুলবে। Sign Up থেকে ভূমিকা ও প্রোফাইল সেটআপ শুরু হয়। Forgot Password ও email verification-ও Demo—বাস্তবে ইমেইল বা OTP পাঠায় না। আমি অ্যাকাউন্টের তথ্য দেখতে বা বদলাতে পারি না। এখানে নমুনা তথ্য ব্যবহার করুন।',
    links:[{label:'Student login',href:'/login?role=student'},{label:'Teacher login',href:'/login?role=teacher'},{label:'Forgot password',href:'/forgot-password'}],
  },
  {
    id:'publish',title:'Build and publish a course',keywords:['publish','builder','create course','add lesson','lesson editor','quiz builder','প্রকাশ','কোর্স তৈরি','লেসন যোগ','publish hocche na'],
    en:'In the Teacher demo, save a course in Course Builder, add lessons in Lesson Editor and add questions with correct options in Quiz Builder. The academy must be approved in the Admin demo. Then open My Courses and choose Publish demo course. The course appears in the catalog in this browser. Approval, a lesson and a quiz are required before publishing.',
    bn:'Teacher demo-তে Course Builder দিয়ে কোর্স সংরক্ষণ করুন, Lesson Editor-এ লেসন এবং Quiz Builder-এ সঠিক উত্তরসহ প্রশ্ন দিন। Admin demo-তে একাডেমির অনুমোদন থাকতে হবে। এরপর My Courses থেকে Publish demo course চাপুন। একই ব্রাউজারের ক্যাটালগে কোর্সটি দেখা যাবে। প্রকাশের আগে অনুমোদন, লেসন ও কুইজ লাগে।',
    links:[{label:'Course builder',href:'/teacher/course-builder'},{label:'My courses',href:'/teacher/my-courses'},{label:'Academy approval demo',href:'/admin/academy-detail'}],
  },
  {
    id:'payout',title:'Teacher earnings and payouts',keywords:['payout','earning','withdraw','income','আয়','আয়','পেআউট','ইনকাম','টাকা তুল','earnings'],
    en:'Use Teacher Earnings to view browser-local Demo earnings. In Payout Settings, select and save a Demo payout method, then return to Earnings and request a Demo payout. This records a local request only; no funds are held or transferred.',
    bn:'Teacher Earnings-এ ব্রাউজারে থাকা Demo আয় দেখুন। Payout Settings-এ নমুনা পদ্ধতি বেছে সংরক্ষণ করুন। তারপর Earnings-এ ফিরে Demo payout request দিন। শুধু স্থানীয় অনুরোধ সংরক্ষিত হয়; বাস্তবে টাকা রাখা বা পাঠানো হয় না।',
    links:[{label:'Payout settings',href:'/teacher/payout-settings'},{label:'Demo earnings',href:'/teacher/earnings'}],
  },
  {
    id:'study',title:'Lessons and study tools',keywords:['lesson','video','progress','notes','flashcard','timer','streak','xp','badge','wishlist','লেসন','ভিডিও','নোট','প্রগ্রেস','পড়াশোনা','porashona'],
    en:'My Learning opens your enrolled Demo courses. Use the lesson player and mark a lesson complete to update progress. You can save lesson notes, practise Newton’s laws flashcards and use the focus timer. The student dashboard shows Demo XP, streaks and badges. These are browser-local practice features; demo video/live meeting services are not connected.',
    bn:'My Learning-এ ভর্তি হওয়া Demo কোর্স খুলুন। Lesson Player-এ পড়ে Mark lesson complete দিলে অগ্রগতি বদলাবে। লেসনের নোট, Newton’s laws flashcards ও focus timer ব্যবহার করতে পারবেন। Student Dashboard-এ Demo XP, streak ও badge দেখা যায়। এগুলো ব্রাউজারভিত্তিক অনুশীলন; বাস্তব ভিডিও বা মিটিং সেবা যুক্ত নেই।',
    links:[{label:'My learning',href:'/student/my-learning'},{label:'Student dashboard',href:'/student/dashboard'},{label:'My notes',href:'/student/my-notes'}],
  },
  {
    id:'live',title:'Live classes and assignments',keywords:['live','class','assignment','discussion','q&a','লাইভ','ক্লাস','অ্যাসাইনমেন্ট','আলোচনা'],
    en:'Explore Live Class Join for the Demo class schedule; no live meeting is connected. Assignment Submission lets you explore the coursework flow. Discussion / Q&A accepts a local Demo reply about the course, which you can revisit in this browser.',
    bn:'Demo ক্লাসের জন্য Live Class Join দেখুন; বাস্তব মিটিং যুক্ত নেই। Assignment Submission-এ কাজ জমার ধাপ দেখুন। Discussion / Q&A-তে কোর্সের প্রশ্ন বা ব্যাখ্যা নিয়ে স্থানীয় Demo reply দিতে পারবেন।',
    links:[{label:'Demo live class',href:'/student/live-class-join'},{label:'Assignment submission',href:'/student/assignment-submission'},{label:'Course discussion',href:'/student/discussion-thread-detail'}],
  },
  {
    id:'admin',title:'Admin approvals',keywords:['admin','approval','approve','pending','administrator','অ্যাডমিন','অনুমোদন','পেন্ডিং'],
    en:'The Admin demo can approve or reject an academy, manage illustrative users and resolve support tickets. Create a Demo academy first, then open its detail page to approve it. The Teacher demo separately approves student enrolments. These actions affect browser-local data only; they are not real authorization.',
    bn:'Admin demo-তে একাডেমি অনুমোদন বা প্রত্যাখ্যান, নমুনা ব্যবহারকারী এবং support ticket পরিচালনা করা যায়। আগে Demo একাডেমি তৈরি করে তার বিস্তারিত পেজ থেকে অনুমোদন দিন। শিক্ষার্থীর ভর্তি Teacher demo থেকে অনুমোদিত হয়। এগুলো ব্রাউজারভিত্তিক Demo, বাস্তব অনুমতি ব্যবস্থা নয়।',
    links:[{label:'Academy applications',href:'/admin/academies-list'},{label:'Student approvals',href:'/teacher/enrolment-approvals'}],
  },
  {
    id:'privacy',title:'Demo data and privacy',keywords:['privacy','data','saved','reset','delete','secure','প্রাইভেসি','তথ্য','ডেটা','ডাটা','রিসেট','মুছে'],
    en:'Demo learning and academy activity is saved in this browser. Reset demo in the dashboard navigation clears that local activity; clearing browser storage does too. This help chat does not read your stored activity and does not send messages to an AI service. Chat messages last only until you refresh or clear the conversation. Do not share passwords, PINs or OTPs.',
    bn:'শেখা ও একাডেমির Demo কাজ এই ব্রাউজারে থাকে। Dashboard-এর Reset demo বা ব্রাউজারের storage মুছলে সেই কাজ মুছে যায়। এই গাইড আপনার সংরক্ষিত কাজ পড়ে না, কোনো AI সার্ভিসেও প্রশ্ন পাঠায় না। Refresh বা Clear conversation করলে চ্যাট মুছে যায়। পাসওয়ার্ড, PIN বা OTP দেবেন না।',
    links:[{label:'Privacy information',href:'/privacy'},{label:'Help center',href:'/help-center'}],
  },
  {
    id:'contact',title:'More help',keywords:['contact','support','human','email','bug','problem','broken','সমস্যা','যোগাযোগ','সাপোর্ট','কাজ করছে না','kaj korche na'],
    en:'Tell me which EduNest page or step you need help with, such as course enrolment, publishing or quizzes. You can also read the Help Center or FAQ. The Contact page is a Demo message preview and does not send a support request. I cannot contact staff or fix account data for you.',
    bn:'EduNest-এর কোন পেজ বা ধাপে সমস্যা হচ্ছে বলুন—যেমন ভর্তি, কোর্স প্রকাশ বা কুইজ। Help Center ও FAQ-ও দেখতে পারেন। Contact পেজ শুধু Demo message preview; সাপোর্টে বার্তা পাঠায় না। আমি কর্মীদের সঙ্গে যোগাযোগ বা অ্যাকাউন্টের তথ্য বদলাতে পারি না।',
    links:[{label:'Help center',href:'/help-center'},{label:'Read FAQ',href:'/faq'},{label:'Contact Demo',href:'/contact'}],
  },
];

// Only existing product routes can be returned. No generated or executable URLs.
export const helpRouteLinks = Object.entries(menus).flatMap(([role,titles])=>titles.map(title=>({label:`${title} (${role} Demo)`,href:route(role,title)})));
