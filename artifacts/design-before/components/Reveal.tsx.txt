'use client';
import {motion,useReducedMotion} from 'framer-motion';
export function Reveal({children,className='',delay=0}:{children:React.ReactNode;className?:string;delay?:number}){const reduced=useReducedMotion();return <motion.div data-reveal className={className} initial={reduced?false:{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-40px'}} transition={{duration:.5,ease:'easeOut',delay:reduced?0:delay}}>{children}</motion.div>}
