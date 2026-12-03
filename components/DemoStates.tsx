import {BookOpen} from 'lucide-react';
import Link from 'next/link';
import type {ReactNode} from 'react';
export function DemoLoading() { return <div className="paper" role="status" aria-label="Loading demo"><div className="skeleton skeleton-title"/><div className="skeleton"/><div className="skeleton short"/><span className="sr-only">Loading demo…</span></div>; }
export function DemoError({message}:{message:string}) { return message ? <p className="demo-error" role="alert">{message}</p> : null; }
export function DemoEmpty({title,description,href,action}:{title:string;description:string;href:string;action:string}) { return <div className="paper empty-state"><div className="empty-illustration" aria-hidden="true"><BookOpen size={42}/><span/><span/></div><h3>{title}</h3><p>{description}</p><Link href={href} className="button secondary">{action}</Link></div>; }
export function DemoNotice({children}:{children:ReactNode}) { return <div className="demo-notice">Demo / {children}</div>; }
