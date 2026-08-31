import { useEffect, useState } from 'react';
import { Download, RotateCw } from 'lucide-react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { resumeWithApproval } from '@/agent/runtime';
import { exportTrajectory } from '@/agent/trajectory';
import type { AgentRun, PlanProposal } from '@/domain/types';
import { useRepository } from '@/data/RepositoryProvider';
import { TrajectoryTimeline } from './TrajectoryTimeline';
import { ApprovalPanel } from '@/features/plan/ApprovalPanel';
import { PlanCalendar } from '@/features/plan/PlanCalendar';

export function RunPage() {
  const { runId = '' } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { repository, ready } = useRepository();
  const [run, setRun] = useState<AgentRun | null>(null);
  const [proposal, setProposal] = useState<PlanProposal | null>(null);
  const [selectedId, setSelectedId] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!ready) return;
    const proposalId = params.get('proposal');
    void Promise.all([repository.getRun(runId), proposalId ? repository.getProposal(proposalId) : Promise.resolve(null)]).then(([storedRun, storedProposal]) => { setRun(storedRun); setProposal(storedProposal); });
  }, [params, ready, repository, runId]);

  if (!ready || !run) return <section className="mx-auto max-w-5xl px-4 py-16"><p role="status">Loading the local run…</p></section>;
  if (!proposal) return <section className="mx-auto max-w-5xl px-4 py-16"><h1 className="text-h1 font-semibold">Run stopped safely</h1><p className="mt-4 text-text-muted">The input did not pass validation. Inspect the trajectory below.</p><div className="mt-8"><TrajectoryTimeline events={run.trajectory} /></div></section>;

  const approve = async () => {
    setBusy(true); setError('');
    try {
      const approved = await resumeWithApproval({ result: { run, proposal }, alternativeId: selectedId || undefined, approvedAt: new Date().toISOString(), persistApprovedPlan: (value) => repository.saveProposal(value) });
      await repository.saveRun(approved.run);
      navigate(`/plans/${approved.proposal!.id}`);
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Approval failed.'); } finally { setBusy(false); }
  };

  const download = () => {
    const blob = new Blob([JSON.stringify(exportTrajectory(run.trajectory), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url; anchor.download = `readmorrow-trajectory-${run.id}.json`; anchor.click(); URL.revokeObjectURL(url);
  };

  return <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="utility-label text-accent">Agent run · {run.attempts} attempt{run.attempts === 1 ? '' : 's'}</p><h1 className="mt-3 font-serif text-h1 font-semibold">{proposal.alternatives.length ? 'The goal needs your approval' : 'The plan needs your approval'}</h1><p className="mt-3 max-w-2xl text-text-muted">The agent has finished its bounded work and stopped at the human checkpoint.</p></div><button type="button" onClick={download} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-bold"><Download className="h-4 w-4" />Download trajectory</button></div><div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]"><div><div className="mb-5 flex items-center gap-2"><RotateCw className="h-4 w-4 text-accent" /><h2 className="font-sans text-lg font-extrabold">What the agent did</h2></div><TrajectoryTimeline events={run.trajectory} /></div><div className="space-y-6"><div><h2 className="mb-5 font-sans text-lg font-extrabold">Proposed sessions</h2><PlanCalendar proposal={proposal} /></div><ApprovalPanel proposal={proposal} selectedId={selectedId} onSelect={setSelectedId} onApprove={() => void approve()} busy={busy} />{error && <p role="alert" className="rounded-xl bg-danger/10 p-4 font-bold text-danger">{error}</p>}</div></div></section>;
}
