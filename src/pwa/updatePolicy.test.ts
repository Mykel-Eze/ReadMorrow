import { describe, expect, it } from 'vitest';
import { hasUnsavedText, isReadingRoute, shouldAutoApply } from './updatePolicy';

describe('shouldAutoApply', () => {
  const base = { resumedFromBackground: true, isReading: false, hasUnsavedText: false };

  it('applies silently when the app was just resumed and nothing is at stake', () => {
    expect(shouldAutoApply(base)).toBe(true);
  });

  it('never interrupts an open book', () => {
    expect(shouldAutoApply({ ...base, isReading: true })).toBe(false);
  });

  it('never discards text the user has typed', () => {
    expect(shouldAutoApply({ ...base, hasUnsavedText: true })).toBe(false);
  });

  it('waits for a resume rather than reloading mid-session', () => {
    expect(shouldAutoApply({ ...base, resumedFromBackground: false })).toBe(false);
  });
});

describe('isReadingRoute', () => {
  it('matches the fullscreen reader', () => {
    expect(isReadingRoute('/read/abc-123')).toBe(true);
  });

  it('does not match other routes', () => {
    for (const path of ['/home', '/library', '/reading-list', '/']) {
      expect(isReadingRoute(path)).toBe(false);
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
