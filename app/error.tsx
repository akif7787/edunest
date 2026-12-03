'use client';
export default function ErrorPage({reset}:{error:Error;reset:()=>void}) {return <main className="wrap section"><div className="paper"><h1>Something went wrong</h1><p>The demo could not load this page. Please try again.</p><button className="button" onClick={reset}>Try again</button></div></main>;}
