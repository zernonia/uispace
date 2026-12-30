// Copying text, for every component with a copy button: says whether it worked, so none of them shows
// a tick for text that never reached the clipboard.
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Older browsers, a page without https, or no clipboard permission: copy through a hidden selection.
    if (typeof document === 'undefined') return false
    const was = document.activeElement as HTMLElement | null
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.cssText = 'position:fixed;opacity:0;pointer-events:none'
    document.body.append(area)
    area.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    area.remove()
    was?.focus?.({ preventScroll: true })
    return ok
  }
}
