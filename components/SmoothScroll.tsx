'use client';
import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
import Lenis from 'lenis';
import {ArrowUp} from 'lucide-react';

export function SmoothScroll(){
 const pathname=usePathname();const [visible,setVisible]=useState(false);
 useEffect(()=>{
  document.documentElement.classList.add('js');
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');let instance:Lenis|null=null;let frame=0;let observer:MutationObserver|null=null;
  const onNativeScroll=()=>setVisible(window.scrollY>500);
  function close(){cancelAnimationFrame(frame);observer?.disconnect();observer=null;instance?.destroy();instance=null;window.removeEventListener('scroll',onNativeScroll);}
  function init(){close();window.addEventListener('scroll',onNativeScroll,{passive:true});onNativeScroll();if(media.matches)return;
   instance=new Lenis({lerp:0.07,smoothWheel:true,syncTouch:false,autoRaf:false,anchors:false});
   const tick=(time:number)=>{instance?.raf(time);frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);
   const modal=()=>{const open=document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]');if(open)instance?.stop();else instance?.start()};
   observer=new MutationObserver(modal);observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','aria-modal','role']});modal();
   if(location.hash){const element=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(element)instance.scrollTo(element,{immediate:true});}
  }
  const click=(event:MouseEvent)=>{const target=event.target as Element|null;const anchor=target?.closest('a[href]') as HTMLAnchorElement|null;if(!anchor||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;const url=new URL(anchor.href,location.href);if(url.origin!==location.origin||url.pathname!==location.pathname||!url.hash)return;const id=decodeURIComponent(url.hash.slice(1));const element=id?document.getElementById(id):null;if(!element)return;if(instance){event.preventDefault();history.pushState(null,'',url.hash);instance.scrollTo(element,{offset:0});}};
  const top=()=>{if(instance)instance.scrollTo(0);else window.scrollTo({top:0,behavior:media.matches?'auto':'smooth'})};
  document.addEventListener('click',click);window.addEventListener('edunest-scroll-top',top);media.addEventListener('change',init);init();
  return()=>{close();document.removeEventListener('click',click);window.removeEventListener('edunest-scroll-top',top);media.removeEventListener('change',init)};
 },[pathname]);
 return <button type="button" className={`back-to-top ${visible?'visible':''}`} onClick={()=>window.dispatchEvent(new Event('edunest-scroll-top'))} tabIndex={visible?0:-1} aria-hidden={!visible} aria-label="Back to top"><ArrowUp size={22}/></button>;
}
