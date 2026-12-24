// Sound on this site: off until someone turns it on in the sidebar, then remembered (cookies.ts).
// @uispace/sound is fetched only when it is first needed.
import { getCookie, setCookie } from './cookies'

export type Engine = ReturnType<typeof import('@uispace/sound').createSound>
export type PackId = 'felt' | 'kalimba' | 'soft'

let engine: Promise<Engine> | undefined
let everywhere = false // the Sound page is audible whatever the switch says
const heard = new Set<(cue: string, element: Element | null) => void>()

export const isOn = () => getCookie('us-sound') === 'on'
export const packId = (): PackId => {
  const p = getCookie('us-sound-pack')
  return p === 'kalimba' || p === 'soft' ? p : 'felt'
}

export const soundEngine = () => (engine ??= import('@uispace/sound').then(({ createSound }) =>
  createSound({ pack: packId(), muted: !(isOn() || everywhere), onPlay: ({ cue, element }) => heard.forEach((fn) => fn(cue, element)) })))

const settle = async () => {
  if (isOn() || everywhere || engine) (await soundEngine()).setMuted(!(isOn() || everywhere))
}

export async function setSound(on: boolean) {
  setCookie('us-sound', on ? 'on' : null)
  await settle()
  if (on) (await soundEngine()).play('on')
}

export async function setPack(p: PackId) {
  setCookie('us-sound-pack', p === 'felt' ? null : p)
  ;(await soundEngine()).setPack(p)
}

/** The Sound page: audible while it is open, and told of every sound. */
export function listenHere(fn: (cue: string, element: Element | null) => void) {
  everywhere = true
  heard.add(fn)
  void settle()
  return () => {
    everywhere = false
    heard.delete(fn)
    void settle()
  }
}

/** The switch in the sidebar. */
export function wireSoundSwitch(root: ParentNode) {
  const button = root.querySelector<HTMLButtonElement>('[data-sound-switch]')
  if (!button) return
  const show = () => {
    button.setAttribute('aria-pressed', String(isOn()))
    button.querySelector('[data-sound-state]')!.textContent = isOn() ? 'On' : 'Off'
  }
  show()
  button.addEventListener('click', () => {
    const on = !isOn()
    void setSound(on)
    show()
  })
  if (isOn()) void soundEngine()
}
