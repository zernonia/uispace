// Escape inside one of uispace's popups closes that popup and nothing around it. UI SDK hears
// Escape on the document, after the dialog of another library (MUI, Vuetify, Radix…) has already
// closed itself, so while a component with a popup is mounted, one listener on the window, which is
// first in line, gives the key to the popup alone.

type Layer = { el?: Element; active(): boolean; contains(target: EventTarget | null, event?: Event): boolean; takesEscape?(): boolean; onEscape?(event: KeyboardEvent): void }
// UI SDK's open popups, oldest first, in the registry all its copies on a page share. Without it
// (another version of UI SDK), nothing here acts and Escape works as it always did.
const layers = () => (globalThis as { [k: symbol]: { stack?: Layer[]; escapeAt?: number } | undefined })[Symbol.for('ui-sdk.layers@2')]

function onKey(e: KeyboardEvent) {
  if (e.key !== 'Escape' || e.isComposing || e.defaultPrevented) return
  const realm = layers()
  const top = realm?.stack?.filter((l) => l.active()).at(-1)
  if (!top?.onEscape || top.takesEscape?.() === false || !top.el?.closest('[data-us]:not(html, body)') || !top.contains(e.composedPath()[0])) return
  e.stopImmediatePropagation()
  realm!.escapeAt = performance.now()
  top.onEscape(e)
}

// Mantine's dialogs listen on the window too, and were there first; they skip an element marked so.
const onFocus = (e: FocusEvent) => {
  const el = e.target as Element
  if (el.closest?.('[data-us][data-slot="popover-content"]')) el.setAttribute('data-mantine-stop-propagation', 'true')
}

let users = 0
/** Call where a component with a popup mounts; call what it returns when it goes. */
export function ownEscape(): () => void {
  if (!users++) {
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('focusin', onFocus, true)
  }
  let done = false
  return () => {
    if (done) return
    done = true
    if (--users) return
    window.removeEventListener('keydown', onKey, true)
    window.removeEventListener('focusin', onFocus, true)
  }
}
