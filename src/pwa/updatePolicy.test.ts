import { describe, expect, it } from 'vitest';
import { hasUnsavedText, isProtectedWorkflowRoute, shouldAutoApply } from './updatePolicy';

describe('shouldAutoApply', () => {
  const base = { resumedFromBackground: true, isProtectedWorkflow: false, hasUnsavedText: false };

  it('applies silently when the app was just resumed and nothing is at stake', () => {
    expect(shouldAutoApply(base)).toBe(true);
  });

  it('never interrupts an open book', () => {
    expect(shouldAutoApply({ ...base, isProtectedWorkflow: true })).toBe(false);
  });

  it('never discards text the user has typed', () => {
    expect(shouldAutoApply({ ...base, hasUnsavedText: true })).toBe(false);
  });

  it('waits for a resume rather than reloading mid-session', () => {
    expect(shouldAutoApply({ ...base, resumedFromBackground: false })).toBe(false);
  });
});

describe('isProtectedWorkflowRoute', () => {
  it('matches intake, active runs, and plan review', () => {
    expect(isProtectedWorkflowRoute('/plan/new')).toBe(true);
    expect(isProtectedWorkflowRoute('/run/run-123')).toBe(true);
    expect(isProtectedWorkflowRoute('/plans/plan-123')).toBe(true);
  });

  it('does not match other routes', () => {
    for (const path of ['/demo', '/evaluation', '/about', '/']) {
      expect(isProtectedWorkflowRoute(path)).toBe(false);
    }
  });
});

describe('hasUnsavedText', () => {
  function fieldsFrom(html: string) {
    const root = document.createElement('div');
    root.innerHTML = html;
    return root;
  }

  it('is false when every field is empty', () => {
    expect(hasUnsavedText(fieldsFrom('<input /><textarea></textarea>'))).toBe(false);
  });

  it('is true when a text field holds content', () => {
    const root = fieldsFrom('<textarea></textarea>');
    root.querySelector('textarea')!.value = 'half-written message';
    expect(hasUnsavedText(root)).toBe(true);
  });

  it('ignores whitespace-only content', () => {
    const root = fieldsFrom('<input />');
    root.querySelector('input')!.value = '   ';
    expect(hasUnsavedText(root)).toBe(false);
  });

  it('ignores checkboxes and other non-text controls', () => {
    const root = fieldsFrom('<input type="checkbox" /><input type="hidden" value="x" />');
    root.querySelector<HTMLInputElement>('[type=checkbox]')!.checked = true;
    expect(hasUnsavedText(root)).toBe(false);
  });
});
