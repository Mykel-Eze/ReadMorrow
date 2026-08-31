import { Link } from 'react-router-dom';

export function NotFound() {
  return <section className="mx-auto max-w-xl px-4 py-24 text-center"><p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">404</p><h1 className="mt-3 font-serif text-h1 font-semibold">That page is off the reading plan.</h1><Link to="/" className="mt-8 inline-block text-accent underline underline-offset-4">Back to ReadMorrow</Link></section>;
}
