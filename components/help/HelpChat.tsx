'use client';
import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';
import {motion,useReducedMotion} from 'framer-motion';
import {MessageCircle,Send,X,RotateCcw,BookOpen} from 'lucide-react';
import {getHelpReply,MAX_HELP_MESSAGE} from '../../lib/help-guide';
import type {HelpMessage as Message} from '../../types/help';
import {HelpMessage} from './HelpMessage';

const starterQuestions=['What is EduNest?','How do I enrol?','Open an academy','Free plan and pricing'];
const greeting:Message={id:0,role:'assistant',text:'Hello! New to EduNest? I can explain the website and help you find your next step. Ask in English, বাংলা or Banglish.',links:[],topic:null};

export function HelpChat(){
  const [open,setOpen]=useState(false);
  const [messages,setMessages]=useState<Message[]>([greeting]);
  const [draft,setDraft]=useState('');
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const dialog=useRef<HTMLDialogElement>(null);
  const input=useRef<HTMLTextAreaElement>(null);
  const launcher=useRef<HTMLButtonElement>(null);
  const history=useRef<HTMLDivElement>(null);
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const sequence=useRef(0);
  const pathname=usePathname();
  const reduced=useReducedMotion();

  useEffect(()=>{if(open&&!dialog.current?.open){dialog.current?.showModal();input.current?.focus();}else if(!open&&dialog.current?.open)dialog.current.close();},[open]);
  useEffect(()=>{if(open&&history.current)history.current.scrollTop=history.current.scrollHeight;},[open,messages,busy]);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current);},[]);

  const close=()=>{setOpen(false);launcher.current?.focus();};
  const clear=()=>{if(timer.current)clearTimeout(timer.current);timer.current=null;setMessages([greeting]);setBusy(false);setDraft('');setError('');input.current?.focus();};
  function send(text=draft){
    const question=text.trim();
    if(busy)return;
    if(!question){setError('Write your EduNest question first.');input.current?.focus();return;}
    if(question.length>MAX_HELP_MESSAGE){setError(`Please keep your question within ${MAX_HELP_MESSAGE} characters.`);return;}
    const previous=[...messages].reverse().find(message=>message.role==='assistant')?.topic||null;
    setError('');setDraft('');setBusy(true);
    setMessages(current=>[...current,{id:++sequence.current,role:'user' as const,text:question,links:[],topic:null}].slice(-40));
    // Local guide lookup only: no API, model download, analytics event or storage write.
    timer.current=setTimeout(()=>{
      const reply=getHelpReply(question,previous,pathname);
      setMessages(current=>[...current,{id:++sequence.current,role:'assistant' as const,...reply}].slice(-40));
      setBusy(false);timer.current=null;input.current?.focus();
    },reduced?0:180);
  }
  return <>
    <button ref={launcher} className="help-launcher" type="button" aria-label="Open EduNest help chat" aria-haspopup="dialog" aria-expanded={open} aria-controls="edunest-help" onClick={()=>setOpen(true)}><MessageCircle size={22} aria-hidden="true"/><span>Ask EduNest</span></button>
    <dialog ref={dialog} id="edunest-help" className="help-dialog" aria-labelledby="help-title" aria-describedby="help-description" onKeyDown={event=>{
      if(event.key!=='Tab')return;
      const controls=Array.from(dialog.current?.querySelectorAll<HTMLElement>('button:not(:disabled),a[href],textarea,[tabindex="0"]')||[]).filter(control=>control.getClientRects().length);
      const first=controls[0],last=controls[controls.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
    }} onCancel={()=>setOpen(false)} onClose={()=>setOpen(false)} onClick={event=>{if(event.target===event.currentTarget)close();}}>
      {open&&<motion.div className="help-panel" initial={reduced?false:{opacity:0,y:12,scale:.98}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.18}}>
        <header className="help-header">
          <div className="help-heading"><BookOpen size={24} aria-hidden="true"/><div><h2 id="help-title">EduNest Guide</h2><p>Website help / Demo</p></div></div>
          <div className="help-header-actions"><button type="button" aria-label="Clear conversation" title="Clear conversation" onClick={clear} disabled={messages.length===1&&!draft}><RotateCcw size={19}/></button><button type="button" aria-label="Close help chat" onClick={close}><X size={22}/></button></div>
        </header>
        <p className="help-description" id="help-description">Built-in answers about EduNest. No external AI service.</p>
        <div ref={history} className="help-history" role="log" aria-label="Help conversation" aria-live="polite" aria-relevant="additions" data-lenis-prevent tabIndex={0}>
          {messages.map(message=><HelpMessage key={message.id} message={message} onNavigate={close}/>)}
          {messages.length===1&&<div className="help-starters" aria-label="Suggested questions">{starterQuestions.map(question=><button type="button" key={question} onClick={()=>send(question)}>{question}</button>)}</div>}
          {busy&&<p className="help-loading" role="status">Finding the right guide…</p>}
        </div>
        <form className="help-composer" onSubmit={event=>{event.preventDefault();send();}}>
          <label htmlFor="help-question">How can we help?</label>
          <div className="help-input-row"><textarea ref={input} id="help-question" rows={2} maxLength={MAX_HELP_MESSAGE} value={draft} onChange={event=>{setDraft(event.target.value);setError('');}} aria-describedby="help-note help-count" aria-invalid={!!error} placeholder="Ask about courses, quizzes or your academy…" onKeyDown={event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.nativeEvent.isComposing){event.preventDefault();send();}}}/><button type="submit" className="help-send" disabled={busy||!draft.trim()} aria-label="Send question" aria-busy={busy}><Send size={20} aria-hidden="true"/></button></div>
          {error&&<p className="help-error" role="alert">{error}</p>}
          <div className="help-composer-note"><small id="help-note">No passwords, PINs or OTPs. Refresh clears this chat.</small><small id="help-count">{draft.length}/{MAX_HELP_MESSAGE}</small></div>
        </form>
      </motion.div>}
    </dialog>
  </>;
}
