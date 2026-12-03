import Link from 'next/link';
import type {HelpMessage as Message} from '../../types/help';

export function HelpMessage({message,onNavigate}:{message:Message;onNavigate:()=>void}) {
  return <article className={`help-message help-message-${message.role}`}>
    <span className="help-speaker">{message.role==='assistant'?'EduNest Guide':'You'}</span>
    <p dir="auto">{message.text}</p>
    {message.links.length>0&&<nav className="help-answer-links" aria-label="Related EduNest pages">
      {message.links.map(link=><Link href={link.href} key={link.href} onClick={onNavigate}>{link.label}</Link>)}
    </nav>}
  </article>;
}
