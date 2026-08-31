/**
 * When it is safe to swap in a new app version without asking.
 *
 * An installed iOS PWA resumes from the app switcher rather than reloading, so
 * a resume is the one natural moment where a refresh reads as "the app was
 * already like this" instead of "the page jumped". Everything else gets the
 * prompt — see design.md §3.7 for the PWA update flow.
 */
export interface UpdateContext {
  /** The app was hidden and has just become visible again. */
  resumedFromBackground: boolean;
  /** A goal, run, approval, or recovery workflow owns the screen. */
  isProtectedWorkflow: boolean;
  /** A field holds text the user has not submitted. */
  hasUnsavedText: boolean;
}

export function shouldAutoApply({
  resumedFromBackground,
  isProtectedWorkflow,
  hasUnsavedText,
}: UpdateContext): boolean {
  return resumedFromBackground && !isProtectedWorkflow && !hasUnsavedText;
}

/** Routes where a reload could obscure an active decision or locally stored draft. */
export function isProtectedWorkflowRoute(pathname: string): boolean {
  return pathname === '/plan/new' || pathname.startsWith('/run/') || pathname.startsWith('/plans/');
}

// Controls whose value is state, not typing — losing these costs the user nothing.
const NON_TEXT_TYPES = new Set(['checkbox', 'radio', 'hidden', 'submit', 'button', 'range']);

/**
 * Conservative on purpose: a stray search term counts as unsaved text and
 * downgrades us to the prompt, which is the harmless direction to be wrong in.
 */
export function hasUnsavedText(root: ParentNode = document): boolean {
  const fields = root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea');
  return Array.from(fields).some((field) => {
    if (field instanceof HTMLInputElement && NON_TEXT_TYPES.has(field.type)) return false;
    return field.value.trim().length > 0;
  });
}
