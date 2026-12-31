// The tile maps start through here. MapLibre throws where WebGL is off (an old graphics driver, a
// locked-down or remote desktop), and an error in `mount` can take the rest of the page with it.
// So the map's place says so instead, and the lists, legends and routes beside it keep working.
import { openMap } from './tile-kit'

export const NO_WEBGL = 'This map needs WebGL, which is off in this browser.'

/** `openMap`, or null with a note in the box when there is no WebGL to draw with. */
export function tryOpenMap(box: HTMLElement, o: Parameters<typeof openMap>[1]): ReturnType<typeof openMap> | null {
  try {
    return openMap(box, o)
  } catch (e) {
    if (!/webgl/i.test(String(e))) throw e
    const note = document.createElement('p')
    note.textContent = NO_WEBGL
    // MapLibre leaves what it had built so far.
    box.classList.remove('maplibregl-map')
    box.replaceChildren(note)
    box.setAttribute('data-no-map', '')
    return null
  }
}
