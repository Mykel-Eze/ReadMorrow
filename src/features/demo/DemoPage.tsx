import { Link } from 'react-router-dom';
export function DemoPage() {
  return <section className="mx-auto max-w-4xl px-4 py-16"><p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">Synthetic case pack</p><h1 className="mt-3 font-serif text-h1 font-semibold">Choose a planning challenge</h1><p className="mt-4 text-text-muted">Start with Amara’s exam deadline or build a custom local case.</p><Link to="/plan/new" className="mt-8 inline-block rounded-full bg-accent px-5 py-3 font-bold text-accent-fg">Build a plan</Link></section>;
}
