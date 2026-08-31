import type { EvaluationCase } from '@/domain/types';
import case01 from '../../evaluation/cases/01-even-short-book.json';
import case02 from '../../evaluation/cases/02-mixed-difficulty.json';
import case03 from '../../evaluation/cases/03-weekend-only.json';
import case04 from '../../evaluation/cases/04-blackout-dates.json';
import case05 from '../../evaluation/cases/05-impossible-deadline.json';
import case06 from '../../evaluation/cases/06-session-cap.json';
import case07 from '../../evaluation/cases/07-partial-book.json';
import case08 from '../../evaluation/cases/08-invalid-availability.json';
import case09 from '../../evaluation/cases/09-month-boundary.json';
import case10 from '../../evaluation/cases/10-missed-session.json';
import case11 from '../../evaluation/cases/11-required-and-optional.json';
import case12 from '../../evaluation/cases/12-amara-conflict.json';

export const evaluationCases = [case01, case02, case03, case04, case05, case06, case07, case08, case09, case10, case11, case12] as EvaluationCase[];

export function getScenario(id: string): EvaluationCase | undefined {
  return evaluationCases.find((item) => item.id === id);
}
