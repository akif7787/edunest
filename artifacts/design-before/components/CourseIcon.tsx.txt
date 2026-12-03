import {Atom, Sigma, FlaskConical, BookOpen} from 'lucide-react';
export function CourseIcon({name}:{name:string}) {const Icon=name==='Atom'?Atom:name==='Sigma'?Sigma:name==='FlaskConical'?FlaskConical:BookOpen;return <Icon size={90} strokeWidth={1.5} aria-hidden="true"/>;}
