import { useNavigate, useSearchParams } from 'react-router-dom';
import { runAgent } from '@/agent/runtime';
import { evaluationCases } from '@/data/scenarios';
import { useRepository } from '@/data/RepositoryProvider';
import type { PlanningGoal, PlanningGoalInput } from '@/domain/types';
import { GoalForm } from './GoalForm';

const blankGoal: PlanningGoalInput = { readerName: 'Reader', deadline: '2026-09-18', pacePagesPerHour: 30, maxSessionMinutes: 45, items: [{ title: 'My book', totalPages: 200, remainingPages: 200, difficulty: 'standard', required: true }], availability: [], blackoutDates: [] };

export function IntakePage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { repository, ready } = useRepository();
  const selected = evaluationCases.find((scenario) => scenario.id === params.get('case'));
  const initialGoal = selected?.goal ?? blankGoal;

  const start = async (goal: PlanningGoal) => {
    const seed = selected?.seed ?? `custom-${goal.id}`;
    const result = await runAgent({ goal, seed });
    await repository.saveGoal(goal);
    await repository.saveRun(result.run);
    if (result.proposal) await repository.saveProposal(result.proposal);
    navigate(`/run/${result.run.id}${result.proposal ? `?proposal=${result.proposal.id}` : ''}`);
  };

  return <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6"><p className="utility-label text-accent">Goal intake</p><h1 className="mt-3 font-serif text-h1 font-semibold">Describe the reading goal</h1><p className="mt-4 max-w-2xl text-text-muted">Every value below becomes a declared constraint. ReadMorrow may propose a change, but it cannot make one without your approval.</p>{!ready ? <p className="mt-8" role="status">Preparing local storage…</p> : <GoalForm initialGoal={initialGoal} onGoal={start} />}</section>;
}
