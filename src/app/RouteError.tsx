import { Link, useRouteError } from 'react-router-dom';

export function RouteError() {
  const error = useRouteError();
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">Run interrupted</p>
      <h1 className="mt-3 font-serif text-h1 font-semibold">ReadMorrow could not open this view.</h1>
      <p className="mt-4 text-text-muted">{error instanceof Error ? error.message : 'The local demo hit an unexpected error.'}</p>
      <Link to="/demo" className="mt-8 inline-block rounded-full bg-primary px-5 py-3 font-bold text-primary-fg">Return to demo</Link>
    </main>
  );
}
