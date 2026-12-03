import './globals.css';
import localFont from 'next/font/local';
import {StudyRuntime} from '../components/StudyTools';
import {SmoothScroll} from '../components/SmoothScroll';
import {HelpChat} from '../components/help/HelpChat';
import type {Metadata} from 'next';
const inter=localFont({src:[{path:'../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2',weight:'400'},{path:'../node_modules/@fontsource/inter/files/inter-latin-500-normal.woff2',weight:'500'},{path:'../node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2',weight:'600'},{path:'../node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2',weight:'700'},{path:'../node_modules/@fontsource/inter/files/inter-latin-800-normal.woff2',weight:'800'},{path:'../node_modules/@fontsource/inter/files/inter-latin-900-normal.woff2',weight:'900'}],variable:'--font-inter',display:'swap'});
const bengali=localFont({src:[{path:'../node_modules/@fontsource/noto-sans-bengali/files/noto-sans-bengali-bengali-400-normal.woff2',weight:'400'},{path:'../node_modules/@fontsource/noto-sans-bengali/files/noto-sans-bengali-bengali-700-normal.woff2',weight:'700'}],variable:'--font-bengali',display:'swap'});
export const metadata:Metadata={title:'EduNest — Your academy, online',description:'A brighter way to teach and learn in Bangladesh.',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en" className={`${inter.variable} ${bengali.variable}`}><body><noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important}.back-to-top,.help-launcher{display:none!important}.count-dynamic{display:none!important}`}</style></noscript><SmoothScroll/><StudyRuntime/>{children}<HelpChat/></body></html>}
