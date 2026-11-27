'use client';
export default function ErrorPage({ reset }: { reset: () => void }) { return <main className="not-found"><h1>Let’s try that again.</h1><p>This page could not be loaded.</p><button className="button" onClick={reset}>Try again</button></main>; }
