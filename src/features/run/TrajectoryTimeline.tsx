import { Check, ChevronRight, CircleDot, Hand, Search, Wrench } from 'lucide-react';
import type { TrajectoryEvent, TrajectoryPhase } from '@/domain/types';

const phaseIcon: Record<TrajectoryPhase, typeof Search> = { observation: Search, tool_call: Wrench, tool_result: Check, decision: CircleDot, verification: Check, human_checkpoint: Hand, final: Check };

export function TrajectoryTimeline({ events }: { events: TrajectoryEvent[] }) {
  return <ol className="relative space-y-3 before:absolute before:bottom-6 before:left-5 before:top-6 before:w-px before:bg-border">{events.map((event) => {
    const Icon = phaseIcon[event.phase];
    return <li key={event.id} className="relative"><details className="group rounded-2xl border border-border bg-surface p-4"><summary className="flex cursor-pointer list-none items-start gap-4"><span className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface-2 text-accent"><Icon className="h-4 w-4" /></span><span className="min-w-0 flex-1"><span className="utility-label">{event.phase.replace('_', ' ')}</span><span className="mt-1 block font-extrabold">{event.label}</span><span className="mt-1 block text-sm text-text-muted">{event.summary}</span></span><ChevronRight className="mt-3 h-4 w-4 text-text-muted transition group-open:rotate-90" /></summary>{Object.keys(event.payload).length > 0 && <pre className="ml-14 mt-4 max-h-56 overflow-auto rounded-xl bg-bg p-4 text-xs text-text-muted">{JSON.stringify(event.payload, null, 2)}</pre>}</details></li>;
  })}</ol>;
}
