import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck2, CheckCircle2, Route, ShieldCheck } from 'lucide-react';

const assurances = [
  { icon: Route, label: 'Plans around real constraints' },
  { icon: ShieldCheck, label: 'Verifies before it recommends' },
  { icon: CheckCircle2, label: 'Waits for human approval' },
];

export function LandingPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div className="self-center">
          <p className="utility-label text-accent">Reading plans that survive real life</p>
          <h1 className="mt-5 max-w-3xl font-serif text-display font-semibold">A plan for the <span className="relative whitespace-nowrap">pages ahead<span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-accent" /></span>.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-text-muted">ReadMorrow turns books, deadlines, blackout dates, and actual free time into a plan it can prove is feasible. If the goal cannot fit, you choose what changes.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/demo" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-fg shadow-soft">Run Amara’s case <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/evaluation" className="rounded-full border border-border bg-surface px-6 py-3 font-bold text-text">See measured evidence</Link>
          </div>
          <p className="mt-6 text-sm text-text-muted">Clone, install, evaluate, replay. No account and no secret setup.</p>
        </div>
        <div className="relative rounded-[2rem] border border-border bg-surface p-6 shadow-lift sm:p-8" aria-label="Example reading route">
          <div className="flex items-center justify-between"><span className="utility-label">Amara · Sep 01–18</span><span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent">Needs approval</span></div>
          <div className="relative mt-8 space-y-6 before:absolute before:bottom-7 before:left-[1.15rem] before:top-7 before:w-1 before:rounded-full before:bg-accent/30">
            {[['Observe', '610 pages · two blackout dates'], ['Verify', 'Goal exceeds declared capacity'], ['Ask', 'Choose scope, time, or deadline']].map(([label, detail], index) => (
              <div key={label} className="relative flex gap-4">
                <span className={`z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-4 border-surface font-extrabold ${index === 2 ? 'bg-accent text-accent-fg' : 'bg-primary text-primary-fg'}`}>{index + 1}</span>
                <div className="min-w-0 rounded-2xl border border-border bg-bg/50 p-4"><p className="font-extrabold">{label}</p><p className="mt-1 text-sm text-text-muted">{detail}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-border bg-surface/60">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:px-6 md:grid-cols-3">
          {assurances.map(({ icon: Icon, label }) => <div key={label} className="flex items-center gap-4 p-4"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent"><Icon className="h-5 w-5" /></span><p className="font-bold">{label}</p></div>)}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div><p className="utility-label">The bottleneck</p><h2 className="mt-3 text-h1 font-semibold">Equal page splits ignore the hard parts.</h2><p className="mt-4 max-w-xl text-text-muted">A tidy baseline can still schedule work on blackout dates, exceed daily capacity, or hide unfinished required pages. ReadMorrow routes the same input through explicit tools and a verifier.</p></div>
          <div className="grid gap-3">
            <div className="rounded-2xl border border-danger/30 bg-danger/10 p-5"><span className="utility-label text-danger">Baseline</span><p className="mt-2 font-bold">Divide pages across dates and hope they fit.</p></div>
            <div className="rounded-2xl border border-accent/30 bg-accent/10 p-5"><span className="utility-label text-accent">ReadMorrow</span><p className="mt-2 flex items-center gap-2 font-bold"><CalendarCheck2 className="h-5 w-5" /> Allocate, verify, repair, then ask.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
