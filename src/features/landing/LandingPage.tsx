import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Route, ShieldCheck } from 'lucide-react';

const assurances = [
  { icon: Route, label: 'Plans around real constraints' },
  { icon: ShieldCheck, label: 'Verifies before it recommends' },
  { icon: CheckCircle2, label: 'Waits for human approval' },
];

export function LandingPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-28">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">Constraint-aware reading plans</p>
        <h1 className="mt-5 max-w-3xl font-serif text-display font-semibold">A plan for the pages ahead.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-text-muted">ReadMorrow turns books, deadlines, and real availability into a verified weekly plan—and asks before changing what matters.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/demo" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-bold text-accent-fg">Run the synthetic demo <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/evaluation" className="rounded-full border border-border px-5 py-3 font-bold text-text">See the evidence</Link>
        </div>
      </div>
      <div className="grid gap-3 self-center">
        {assurances.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-soft">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-accent/15 text-accent"><Icon className="h-5 w-5" /></span>
            <p className="font-semibold">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
