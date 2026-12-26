// Generated from registry/orbit/orbit.spec.mjs: edit the spec, then run `pnpm generate`.
// People, logos or tools circling a centre on their rings. They slow to a stop under the pointer, so any of them can be read and pressed.
// <us-orbit>: set `items`, `seconds`, `rings`, `label` as properties, listen for "select" (the event's detail); children fill the content.
import { createOrbit, type OrbitItem } from '@uispace/core/orbit'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class OrbitElement extends HTMLElement {

  #given?: Node[]
  #controller = createOrbit({
    items: [] as OrbitItem[],
    seconds: undefined,
    rings: undefined,
    label: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: OrbitItem[] = [] as OrbitItem[]
  get items(): OrbitItem[] { return this.#items }
  set items(value: OrbitItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #seconds?: number
  get seconds(): number | undefined { return this.#seconds }
  set seconds(value: number | undefined) {
    this.#seconds = value
    this.#controller.setSeconds(value)
  }

  #rings?: number
  get rings(): number | undefined { return this.#rings }
  set rings(value: number | undefined) {
    this.#rings = value
    this.#controller.setRings(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "orbit")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (g: any) => g.id, (g: any) => {
      const n2 = document.createElement('span')
      n2.setAttribute('data-slot', "orbit-ring")
      n2.setAttribute('aria-hidden', "true")
      const update = (next: any) => {
        g = next
        n2.style.setProperty('--r', text(g.r))
      }
      update(g)
      return { node: n2, update }
    })
    n0.append(n1)
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "orbit-centre")
    const n4 = document.createElement('span')
    n4.style.display = 'contents'
    const n4given = slotted(given, 'default')
    const n4render = n4given.length ? () => n4given : undefined
    if (!n4render) (() => {

      n4.append()
      return () => {
      }
    })()
    if (n4render) n4.append(...[n4render()].flat())
    n3.append(n4)
    n0.append(n3)
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (x: any) => x.id, (x: any) => {
      const n6 = document.createElement('button')
      n6.setAttribute('type', "button")
      n6.setAttribute('data-slot', "orbit-item")
      n6.addEventListener('click', () => controller.pick(x.id))
      const n7 = document.createElement('span')
      n7.setAttribute('data-slot', "orbit-face")
      const n8 = document.createComment('if')
      const n8show = toggle(n8, () => {
        const n9 = document.createElement('img')
        n9.setAttribute('alt', "")
        n9.setAttribute('draggable', "false")
        n9.setAttribute('decoding', "async")
        return { nodes: [n9], update: () => {
          attr(n9, 'src', x.image)
        } }
      }, () => {
        const n10 = document.createElement('i')
        n10.setAttribute('aria-hidden', "true")
        const n11 = document.createTextNode('')
        n10.append(n11)
        return { nodes: [n10], update: () => {
          n11.data = text(x.icon)
        } }
      })
      n7.append(n8)
      n6.append(n7)
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "orbit-card")
      n12.setAttribute('aria-hidden', "true")
      const n13 = document.createElement('b')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n12.append(n13)
      const n15 = document.createComment('if')
      const n15show = toggle(n15, () => {
        const n16 = document.createElement('small')
        const n17 = document.createTextNode('')
        n16.append(n17)
        return { nodes: [n16], update: () => {
          n17.data = text(x.text)
        } }
      }, undefined)
      n12.append(n15)
      n6.append(n12)
      const update = (next: any) => {
        x = next
        attr(n6, 'data-id', x.id)
        attr(n6, 'data-on', x.on ? '' : undefined)
        attr(n6, 'aria-label', x.label)
        n6.style.setProperty('--at', text(x.at))
        n6.style.setProperty('--r', text(x.r))
        n6.style.setProperty('--dir', text(x.dir))
        n6.style.setProperty('--i', text(x.i))
        n6.style.setProperty('--tint', text(x.color))
        n8show(Boolean(x.image))
        n14.data = text(x.label)
        n15show(Boolean(x.text))
      }
      update(x)
      return { node: n6, update }
    })
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'data-reading', state.on ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1list(state.rings)
      n5list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'orbit', controller: controller, agent: {'actions':{'pick':'Choose one: pass its id.'}} })
    root.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineOrbit(tag = 'us-orbit') {
  if (!customElements.get(tag)) customElements.define(tag, OrbitElement)
}
