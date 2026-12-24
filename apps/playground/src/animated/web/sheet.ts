import { defineSheet, type SheetElement } from '@registry/web/sheet'
import { log } from '../../components/web/log'
import { SNAPS, tracks, snapName } from '../items'

export function mount(root: HTMLElement) {
  defineSheet()
  root.innerHTML = `
    <div class="sheet-demo">
      <div data-slot="controls"><button type="button" data-snap="1">Open</button><button type="button" data-snap="2">Full</button></div>
      <us-sheet><h3>Up next</h3><ul class="sheet-rows">${tracks.map((t) => `<li><img src="${t.image}" alt="" /><b>${t.title}</b><small>${t.artist}</small></li>`).join('')}</ul></us-sheet>
    </div>`
  const sheet = root.querySelector('us-sheet') as SheetElement
  sheet.snaps = SNAPS
  sheet.addEventListener('snapchange', (e) => log(root, snapName((e as CustomEvent<{ snap: number }>).detail.snap)))
  root.querySelectorAll<HTMLButtonElement>('[data-snap]').forEach((b) => b.addEventListener('click', () => (sheet.snap = Number(b.dataset.snap))))
}
