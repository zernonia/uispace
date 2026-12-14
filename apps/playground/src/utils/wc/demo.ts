// Web Components flavour: the core sources used as they are.
import { createMagicKeys, bindHotkey, createElementSize, createStoredValue, createSpring, createMediaQuery, createDark, createNow } from '@uispace/web'

export function mountWc(host: HTMLElement) {
  host.innerHTML = `<div class="ud">
    <p data-out="keys"></p><p data-out="hotkey">0</p>
    <div class="ud-box"><span data-out="width">0</span></div>
    <button type="button" data-act="count">0</button>
    <button type="button" data-act="spring">Spring</button><p data-out="spring">0</p>
    <p data-out="wide"></p>
    <button type="button" data-act="dark">Dark</button><p data-out="dark"></p><p data-out="now"></p></div>`
  const out = (k: string) => host.querySelector<HTMLElement>(`[data-out="${k}"]`)!
  const act = (k: string) => host.querySelector<HTMLButtonElement>(`[data-act="${k}"]`)!
  let hits = 0
  const keys = createMagicKeys(), size = createElementSize(host.querySelector('.ud-box')), count = createStoredValue('ud-count', 0)
  const spring = createSpring(0), wide = createMediaQuery('(min-width: 600px)'), dark = createDark({ storageKey: 'ud-scheme' }), now = createNow({ interval: 200 })
  const stops = [
    keys.subscribe((s) => (out('keys').textContent = s.pressed.join('+'))),
    bindHotkey('mod+k', () => (out('hotkey').textContent = String(++hits))),
    size.subscribe((s) => (out('width').textContent = String(Math.round(s.width)))),
    count.subscribe((n) => (act('count').textContent = String(n))),
    spring.subscribe((s) => (out('spring').textContent = String(Math.round(s.value)))),
    wide.subscribe((w) => (out('wide').textContent = w ? 'yes' : 'no')),
    dark.subscribe((d) => (out('dark').textContent = String(d.dark))),
    now.subscribe((d) => (out('now').textContent = String(d.getTime()))),
  ]
  act('count').textContent = String(count.get())
  out('wide').textContent = wide.get() ? 'yes' : 'no'
  out('dark').textContent = String(dark.get().dark)
  act('count').onclick = () => count.set((c) => c + 1)
  act('spring').onclick = () => spring.set(100)
  act('dark').onclick = () => dark.toggle()
  return () => stops.forEach((s) => s())
}
