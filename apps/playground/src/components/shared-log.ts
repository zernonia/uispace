// Examples report what happened ("Saved the note") through `log`; the gallery shows it.
export const emit = (message: string, from?: Element) =>
  (from ?? window).dispatchEvent(new CustomEvent('uv-log', { detail: String(message), bubbles: true, composed: true }))
