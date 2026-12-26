// Generated from registry/settings-list/settings-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A settings list of switches and choices in groups, each change confirmed with a small “Saved” that fades in beside it.
// <us-settings-list>: set `groups` as properties, listen for "change" (the event's detail).
import { createSettingsList, type SettingsGroup } from '@uispace/core/settings-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'

export class SettingsListElement extends HTMLElement {

  #controller = createSettingsList({
    groups: [] as SettingsGroup[],
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #groups: SettingsGroup[] = [] as SettingsGroup[]
  get groups(): SettingsGroup[] { return this.#groups }
  set groups(value: SettingsGroup[]) {
    this.#groups = value
    this.#controller.setGroups(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "settings-list")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (g: any) => g.id, (g: any) => {
      const n2 = document.createElement('section')
      n2.setAttribute('data-slot', "settings-list-group")
      const n3 = document.createElement('h4')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createComment('each')
      const n5list = keyed(n5, (s: any) => s.id, (s: any) => {
        const n6 = document.createElement('div')
        n6.setAttribute('data-slot', "settings-list-row")
        const n7 = document.createElement('span')
        n7.setAttribute('data-slot', "settings-list-text")
        const n8 = document.createElement('b')
        const n9 = document.createTextNode('')
        n8.append(n9)
        const n10 = document.createComment('if')
        const n10show = toggle(n10, () => {
          const n11 = document.createElement('em')
          n11.setAttribute('data-slot', "settings-list-saved")
          n11.setAttribute('role', "status")
          const n12 = document.createTextNode("Saved")
          n11.append(n12)
          return { nodes: [n11], update: () => {
          } }
        }, undefined)
        n8.append(n10)
        n7.append(n8)
        const n13 = document.createElement('small')
        const n14 = document.createTextNode('')
        n13.append(n14)
        n7.append(n13)
        n6.append(n7)
        const n15 = document.createComment('if')
        const n15show = toggle(n15, () => {
          const n16 = document.createElement('button')
          n16.setAttribute('type', "button")
          n16.setAttribute('role', "switch")
          n16.setAttribute('data-slot', "settings-list-switch")
          n16.addEventListener('click', () => controller.flip(s.id))
          const n17 = document.createElement('i')
          n16.append(n17)
          return { nodes: [n16], update: () => {
            attr(n16, 'aria-checked', s.on ? 'true' : 'false')
            attr(n16, 'aria-label', s.label)
          } }
        }, undefined)
        n6.append(n15)
        const n18 = document.createComment('if')
        const n18show = toggle(n18, () => {
          const n19 = document.createElement('ui-segmented-control')
          n19.setAttribute('data-part', "settings-list-choice")
          n19.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.choose(s.id, $value) })
          const n20 = document.createElement('ui-segmented-control-indicator')
          n19.append(n20)
          const n21 = document.createComment('each')
          const n21list = keyed(n21, (o: any) => o.id, (o: any) => {
            const n22 = document.createElement('ui-segmented-control-item')
            const n23 = document.createTextNode('')
            n22.append(n23)
            const update = (next: any) => {
              o = next
              n23.data = text(o.label)
              if ('value' in n22) { const n22$value = o.id; queueMicrotask(() => { if ((n22 as any).value !== n22$value) (n22 as any).value = n22$value }) } else attr(n22, 'value', o.id)
            }
            update(o)
            return { node: n22, update }
          })
          n19.append(n21)
          return { nodes: [n19], update: () => {
            attr(n19, 'aria-label', s.label)
            n21list(s.options)
            if ('value' in n19) { const n19$value = s.pick; queueMicrotask(() => { if ((n19 as any).value !== n19$value) (n19 as any).value = n19$value }) } else attr(n19, 'value', s.pick)
          } }
        }, undefined)
        n6.append(n18)
        const update = (next: any) => {
          s = next
          n6.style.setProperty('--i', text(s.i))
          n9.data = text(s.label)
          n10show(Boolean(s.saved))
          n14.data = text(s.text)
          n15show(Boolean(s.isSwitch))
          n18show(Boolean(s.isChoice))
        }
        update(s)
        return { node: n6, update }
      })
      n2.append(n5)
      const update = (next: any) => {
        g = next
        n4.data = text(g.label)
        n5list(g.items)
      }
      update(g)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1list(state.groups)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-list', controller: controller, agent: {'actions':{'flip':'Switch a setting on or off: pass its id.','choose':'Set a choice: pass the setting id and the value.'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSettingsList(tag = 'us-settings-list') {
  if (!customElements.get(tag)) customElements.define(tag, SettingsListElement)
}
