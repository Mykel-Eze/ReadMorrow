import { useForm } from 'react-hook-form';
import type { PlanningGoal, PlanningGoalInput } from '@/domain/types';
import { normalizeGoal } from '@/domain/schema';
import { Button } from '@/components/ui/Button';

interface GoalFormValues {
  readerName: string;
  deadline: string;
  pacePagesPerHour: number;
  maxSessionMinutes: number;
  items: PlanningGoalInput['items'];
  availabilityText: string;
  blackoutText: string;
}

const fieldClass = 'mt-2 w-full rounded-xl border border-field-border bg-field px-4 py-3 text-text placeholder:text-text-muted/60';

function availabilityToText(goal: PlanningGoalInput) {
  return goal.availability.map((window) => `${window.date}: ${window.minutes}`).join('\n');
}

function parseAvailability(value: string) {
  return value.split(/\n|,/).map((line) => line.trim()).filter(Boolean).map((line) => {
    const match = line.match(/^(\d{4}-\d{2}-\d{2})\s*:\s*(\d+)$/);
    if (!match) throw new Error('Use one line per day in YYYY-MM-DD: minutes format.');
    return { date: match[1], minutes: Number(match[2]) };
  });
}

export function GoalForm({ initialGoal, onGoal }: { initialGoal: PlanningGoalInput; onGoal(goal: PlanningGoal): Promise<void> }) {
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<GoalFormValues>({
    defaultValues: {
      readerName: initialGoal.readerName,
      deadline: initialGoal.deadline,
      pacePagesPerHour: initialGoal.pacePagesPerHour,
      maxSessionMinutes: initialGoal.maxSessionMinutes,
      items: initialGoal.items,
      availabilityText: availabilityToText(initialGoal),
      blackoutText: initialGoal.blackoutDates.join(', '),
    },
  });

  const submit = handleSubmit(async (values) => {
    try {
      if (!values.availabilityText.trim()) {
        setError('availabilityText', { message: 'Available reading time is required.' });
        return;
      }
      const goal = normalizeGoal({
        id: initialGoal.id,
        readerName: values.readerName,
        deadline: values.deadline,
        pacePagesPerHour: Number(values.pacePagesPerHour),
        maxSessionMinutes: Number(values.maxSessionMinutes),
        items: values.items.map((item) => ({ ...item, totalPages: Number(item.totalPages), remainingPages: Number(item.remainingPages) })),
        availability: parseAvailability(values.availabilityText),
        blackoutDates: values.blackoutText.split(',').map((date) => date.trim()).filter(Boolean),
      });
      await onGoal(goal);
    } catch (error) {
      setError('root', { message: error instanceof Error ? error.message : 'The goal could not be validated.' });
    }
  });

  return <form onSubmit={submit} className="mt-8 space-y-8" noValidate><fieldset className="grid gap-5 rounded-2xl border border-border bg-surface p-5 sm:grid-cols-2"><legend className="px-2 font-extrabold">Reader and deadline</legend><label className="font-bold">Reader name<input className={fieldClass} {...register('readerName', { required: true })} /></label><label className="font-bold">Deadline<input type="date" className={fieldClass} {...register('deadline', { required: true })} /></label><label className="font-bold">Pace, pages per hour<input type="number" min="1" className={fieldClass} {...register('pacePagesPerHour', { valueAsNumber: true })} /></label><label className="font-bold">Maximum session, minutes<input type="number" min="5" className={fieldClass} {...register('maxSessionMinutes', { valueAsNumber: true })} /></label></fieldset><fieldset className="space-y-5 rounded-2xl border border-border bg-surface p-5"><legend className="px-2 font-extrabold">Books</legend>{initialGoal.items.map((item, index) => <div key={item.id ?? index} className="grid gap-4 rounded-xl bg-surface-2 p-4 sm:grid-cols-5"><label className="font-bold sm:col-span-2">Title<input className={fieldClass} {...register(`items.${index}.title`)} /></label><label className="font-bold">Total pages<input type="number" className={fieldClass} {...register(`items.${index}.totalPages`, { valueAsNumber: true })} /></label><label className="font-bold">Pages left<input type="number" className={fieldClass} {...register(`items.${index}.remainingPages`, { valueAsNumber: true })} /></label><label className="font-bold">Difficulty<select className={fieldClass} {...register(`items.${index}.difficulty`)}><option value="light">Light</option><option value="standard">Standard</option><option value="technical">Technical</option></select></label><input type="hidden" {...register(`items.${index}.id`)} /><input type="hidden" value="true" {...register(`items.${index}.required`)} /></div>)}</fieldset><fieldset className="grid gap-5 rounded-2xl border border-border bg-surface p-5 md:grid-cols-2"><legend className="px-2 font-extrabold">Time constraints</legend><label className="font-bold">Available reading time<span className="mt-1 block text-sm font-normal text-text-muted">One line per day: YYYY-MM-DD: minutes</span><textarea rows={7} className={fieldClass} placeholder="2026-09-01: 45" aria-describedby="availability-error" {...register('availabilityText')} />{errors.availabilityText && <span id="availability-error" role="alert" className="mt-2 block text-sm text-danger">{errors.availabilityText.message}</span>}</label><label className="font-bold">Blackout dates<span className="mt-1 block text-sm font-normal text-text-muted">Comma-separated dates with no reading time</span><textarea rows={7} className={fieldClass} placeholder="2026-09-08, 2026-09-15" {...register('blackoutText')} /></label></fieldset>{errors.root && <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 p-4 font-bold text-danger">{errors.root.message}</p>}<div className="flex justify-end"><Button type="submit" size="lg" loading={isSubmitting}>Build my plan</Button></div></form>;
}
