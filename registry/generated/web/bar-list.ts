// Generated from registry/bar-list/bar-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Ranked rows (pages, sources, countries) with a bar behind each label: bars grow in one after another and ease to new widths, with a button for the rest.
// <us-bar-list>: set `data`, `limit`, `valueLabel`, `format` as properties, listen for  (the event's detail).
import { createBarList, type BarListItem } from '@uispace/core/bar-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class BarListElement extends HTMLElement {

  #controller = createBarList({
    data: [] as BarListItem[],
    limit: undefined,
    valueLabel: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: BarListItem[] = [] as BarListItem[]
  get data(): BarListItem[] { return this.#data }
  set data(value: BarListItem[]) {
    this.#data = value
    this.#controller.setData(value)
  }

  #limit?: number
  get limit(): number | undefined { return this.#limit }
  set limit(value: number | undefined) {
    this.#limit = value
    this.#controller.setLimit(value)
  }

  #valueLabel?: string
  get valueLabel(): string | undefined { return this.#valueLabel }
  set valueLabel(value: string | undefined) {
    this.#valueLabel = value
    this.#controller.setValueLabel(value)
  }

  #format?: Intl.NumberFormatOptions
  get format(): Intl.NumberFormatOptions | undefined { return this.#format }
  set format(value: Intl.NumberFormatOptions | undefined) {
    this.#format = value
    this.#controller.setFormat(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "bar-list")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('ol')
    n1.setAttribute('data-slot', "bar-list-rows")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (r: any) => r.id, (r: any) => {
      const n3 = document.createElement('li')
      n3.setAttribute('data-slot', "bar-list-row")
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "bar-list-bar")
      n4.setAttribute('aria-hidden', "true")
      n3.append(n4)
      const n5 = document.createElement('span')
      n5.setAttribute('data-slot', "bar-list-label")
      const n6 = document.createTextNode('')
      n5.append(n6)
      const n7 = document.createComment('if')
      const n7show = toggle(n7, () => {
        const n8 = document.createElement('small')
        const n9 = document.createTextNode('')
        n8.append(n9)
        return { nodes: [n8], update: () => {
          n9.data = text(r.detail)
        } }
      }, undefined)
      n5.append(n7)
      n3.append(n5)
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "bar-list-value")
      const n11 = document.createTextNode('')
      n10.append(n11)
      const n12 = document.createElement('small')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n10.append(n12)
      n3.append(n10)
      const update = (next: any) => {
        r = next
        n3.style.setProperty('--w', text(r.width))
        n3.style.setProperty('--i', text(r.index))
        n6.data = text(r.label)
        n7show(Boolean(r.detail))
        n11.data = text(r.value)
        n13.data = text(r.share)
      }
      update(r)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n14 = document.createComment('if')
    const n14show = toggle(n14, () => {
      const n15 = document.createElement('button')
      n15.setAttribute('type', "button")
      n15.setAttribute('data-slot', "bar-list-more")
      n15.addEventListener('click', () => controller.showAll())
      const n16 = document.createTextNode('')
      n15.append(n16)
      return { nodes: [n15], update: () => {
        n16.data = text(state.rest)
      } }
    }, undefined)
    n0.append(n14)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', 'Ranked by ' + state.valueLabel)
      n2list(state.rows)
      n14show(Boolean(state.more))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'bar-list', controller: controller, agent: {'actions':{'showAll':'Show the rows that are folded away.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineBarList(tag = 'us-bar-list') {
  if (!customElements.get(tag)) customElements.define(tag, BarListElement)
}
