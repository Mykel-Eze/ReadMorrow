import type { PlanningGoal, PlanSession, VerificationIssue } from './types';

const ORDER: VerificationIssue['code'][] = ['INVALID_INPUT', 'BLACKOUT_CONFLICT', 'DEADLINE_MISS', 'OVER_CAPACITY', 'SESSION_TOO_LONG', 'UNALLOCATED_PAGES'];

export function verifyPlan(goal: PlanningGoal, sessions: PlanSession[]): VerificationIssue[] {
  const issues: VerificationIssue[] = [];
  const activeSessions = sessions.filter((session) => session.status !== 'missed');
  const blackouts = new Set(goal.blackoutDates);
  const capacity = new Map(goal.availability.map((day) => [day.date, blackouts.has(day.date) ? 0 : day.minutes]));
  const usedByDate = new Map<string, number>();
  const pagesByItem = new Map<string, number>();

  for (const session of activeSessions) {
    usedByDate.set(session.date, (usedByDate.get(session.date) ?? 0) + session.estimatedMinutes);
    pagesByItem.set(session.itemId, (pagesByItem.get(session.itemId) ?? 0) + session.pages);
    if (blackouts.has(session.date)) issues.push({ code: 'BLACKOUT_CONFLICT', severity: 'blocking', message: `A session is scheduled on blackout date ${session.date}.`, evidence: { date: session.date, sessionId: session.id } });
    if (session.date > goal.deadline) issues.push({ code: 'DEADLINE_MISS', severity: 'blocking', message: `A session falls after the ${goal.deadline} deadline.`, evidence: { date: session.date, deadline: goal.deadline, sessionId: session.id } });
    if (session.estimatedMinutes > goal.maxSessionMinutes) issues.push({ code: 'SESSION_TOO_LONG', severity: 'blocking', message: `A ${session.estimatedMinutes}-minute session exceeds the ${goal.maxSessionMinutes}-minute limit.`, evidence: { minutes: session.estimatedMinutes, limit: goal.maxSessionMinutes, sessionId: session.id } });
  }

  for (const [date, used] of usedByDate) {
    const available = capacity.get(date) ?? 0;
    if (used > available) issues.push({ code: 'OVER_CAPACITY', severity: 'blocking', message: `${date} uses ${used} minutes but only ${available} are available.`, evidence: { date, usedMinutes: used, availableMinutes: available, overloadMinutes: used - available } });
  }

  for (const item of goal.items.filter((candidate) => candidate.required)) {
    const allocated = pagesByItem.get(item.id) ?? 0;
    if (allocated < item.remainingPages) issues.push({ code: 'UNALLOCATED_PAGES', severity: 'blocking', message: `${item.remainingPages - allocated} required pages of ${item.title} are not scheduled.`, evidence: { itemId: item.id, pages: item.remainingPages - allocated } });
  }

  return issues.sort((a, b) => ORDER.indexOf(a.code) - ORDER.indexOf(b.code) || String(a.evidence.date ?? '').localeCompare(String(b.evidence.date ?? '')));
}
