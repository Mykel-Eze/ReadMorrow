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
  /** The fullscreen reader owns the screen. */
  isReading: boolean;
  /** A field holds text the user has not submitted. */
  hasUnsavedText: boolean;
}

export function shouldAutoApply({
  resumedFromBackground,
  isReading,
  hasUnsavedText,
}: UpdateContext): boolean {
  return resumedFromBackground && !isReading && !hasUnsavedText;
}

/** The fullscreen reader route (`/read/:userBookId`). */
export function isReadingRoute(pathname: string): boolean {
  return pathname.startsWith('/read/');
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
