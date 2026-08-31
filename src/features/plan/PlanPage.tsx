import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useRepository } from '@/data/RepositoryProvider';
import type { PlanProposal } from '@/domain/types';
import { PlanCalendar } from './PlanCalendar';
import { RecoveryPanel } from './RecoveryPanel';

export function PlanPage() {
  const { planId = '' } = useParams();
  const { repository, ready } = useRepository();
  const [plan, setPlan] = useState<PlanProposal | null>(null);
  useEffect(() => { if (ready) void repository.getProposal(planId).then(setPlan); }, [planId, ready, repository]);
  if (!ready || !plan) return <section className="mx-auto max-w-5xl px-4 py-16"><p role="status">Loading the local plan…</p></section>;
  return <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6"><div className="flex gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-fg"><CheckCircle2 className="h-6 w-6" /></span><div><p className="utility-label text-accent">Verified · human-approved</p><h1 className="mt-1 font-serif text-h1 font-semibold">{plan.goal.readerName}’s reading route</h1><p className="mt-2 text-text-muted">Approved {plan.approvedAt ? new Date(plan.approvedAt).toLocaleString() : 'as a proposal'} · stored only in this browser</p></div></div><div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.38fr]"><PlanCalendar proposal={plan} /><aside className="space-y-4"><div className="rounded-2xl border border-border bg-surface p-5"><p className="utility-label">Plan totals</p><p className="mt-3 text-3xl font-extrabold">{plan.sessions.filter((session) => session.status !== 'missed').reduce((sum, session) => sum + session.pages, 0)}</p><p className="text-sm text-text-muted">scheduled pages</p></div><div className="rounded-2xl border border-border bg-surface p-5"><p className="utility-label">Why this route</p><ul className="mt-3 space-y-2 text-sm text-text-muted">{plan.rationale.map((reason) => <li key={reason}>• {reason}</li>)}</ul></div></aside></div><RecoveryPanel goal={plan.goal} plan={plan} onProposal={(value) => repository.saveProposal(value)} /></section>;
}
