import { useState } from 'react';
import type { PlanningGoal, PlanProposal } from '@/domain/types';
import { createRecoveryProposal } from './recovery';

export function RecoveryPanel({ goal, plan, onProposal }: { goal: PlanningGoal; plan: PlanProposal; onProposal(proposal: PlanProposal): Promise<void> }) {
  const [message, setMessage] = useState('');
  const recover = async (sessionId: string) => { const proposal = createRecoveryProposal(goal, plan, sessionId, `${plan.id}:${sessionId}`); await onProposal(proposal); setMessage('Recovery proposal saved for review. The approved plan was not changed.'); };
  return <section className="mt-12 rounded-2xl border border-border p-6"><h2 className="text-h2 font-semibold">Missed a session?</h2><p className="mt-2 text-text-muted">Create a separate recovery proposal. Your approved plan remains an audit record.</p><div className="mt-5 flex flex-wrap gap-2">{plan.sessions.filter((session) => session.status !== 'missed').slice(0, 4).map((session) => <button key={session.id} type="button" onClick={() => void recover(session.id)} className="rounded-full border border-border px-4 py-2 text-sm font-bold hover:border-accent">Missed {session.date}</button>)}</div>{message && <p className="mt-4 text-sm font-bold text-accent" role="status">{message}</p>}</section>;
}
