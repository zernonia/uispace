// Generated from registry/virtual-list/virtual-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Ten thousand rows of any height, scrolling as smoothly as ten: only those near the view are in the page. Jump to any row, load at either end, or follow the newest.
// <us-virtual-list>: set `items`, `estimate`, `show`, `follow`, `label` as properties, listen for "endreached" (the event's detail).
import { createVirtualList, type VirtualItem } from '@uispace/core/virtual-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class VirtualListElement extends HTMLElement {
  renderItem?: (item: VirtualItem) => Node | string
  #controller = createVirtualList({
    items: [] as VirtualItem[],
    estimate: undefined,
    show: undefined,
    follow: undefined,
    label: undefined,
    onEndReached: (detail) => this.dispatchEvent(new CustomEvent('endreached', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: VirtualItem[] = [] as VirtualItem[]
  get items(): VirtualItem[] { return this.#items }
  set items(value: VirtualItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #estimate?: number
  get estimate(): number | undefined { return this.#estimate }
  set estimate(value: number | undefined) {
    this.#estimate = value
    this.#controller.setEstimate(value)
  }

  #show?: string
  get show(): string | undefined { return this.#show }
  set show(value: string | undefined) {
    this.#show = value
    this.#controller.setShow(value)
  }

  #follow?: boolean
  get follow(): boolean | undefined { return this.#follow }
  set follow(value: boolean | undefined) {
    this.#follow = value
    this.#controller.setFollow(value)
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
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "virtual-list")
    n0.setAttribute('role', "region")
    n0.setAttribute('tabindex', "0")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "virtual-list-rows")
    n1.setAttribute('role', "list")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (r: any) => r.id, (r: any) => {
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "virtual-list-row")
      n3.setAttribute('role', "listitem")
      const n4 = document.createElement('span')
      n4.style.display = 'contents'
      const n4render = this.renderItem
      const n4fallback = n4render ? undefined : (() => {
        const n5 = document.createElement('div')
        n5.setAttribute('data-slot', "virtual-list-line")
        const n6 = document.createComment('if')
        const n6show = toggle(n6, () => {
          const n7 = document.createElement('img')
          n7.setAttribute('alt', "")
          n7.setAttribute('draggable', "false")
          n7.setAttribute('decoding', "async")
          return { nodes: [n7], update: () => {
            attr(n7, 'src', r.item.image ?? '')
          } }
        }, undefined)
        n5.append(n6)
        const n8 = document.createElement('div')
        n8.setAttribute('data-slot', "virtual-list-words")
        const n9 = document.createElement('span')
        const n10 = document.createElement('b')
        const n11 = document.createTextNode('')
        n10.append(n11)
        n9.append(n10)
        const n12 = document.createComment('if')
        const n12show = toggle(n12, () => {
          const n13 = document.createElement('small')
          const n14 = document.createTextNode('')
          n13.append(n14)
          return { nodes: [n13], update: () => {
            n14.data = text(r.item.meta ?? '')
          } }
        }, undefined)
        n9.append(n12)
        n8.append(n9)
        const n15 = document.createComment('if')
        const n15show = toggle(n15, () => {
          const n16 = document.createElement('p')
          const n17 = document.createTextNode('')
          n16.append(n17)
          return { nodes: [n16], update: () => {
            n17.data = text(r.item.text ?? '')
          } }
        }, undefined)
        n8.append(n15)
        n5.append(n8)
        n4.append(n5)
        return () => {
          n6show(Boolean(r.item.image))
          n11.data = text(r.item.title ?? '')
          n12show(Boolean(r.item.meta))
          n15show(Boolean(r.item.text))
        }
      })()
      let n4last: unknown
      n3.append(n4)
      const update = (next: any) => {
        r = next
        attr(n3, 'data-id', r.id)
        attr(n3, 'aria-setsize', r.size)
        attr(n3, 'aria-posinset', r.at)
        n3.style.setProperty('--y', text(r.y))
        if (n4render && n4last !== (r.item)) {
          n4last = r.item
          n4.replaceChildren(...[n4render(r.item)].flat())
        }
        n4fallback?.()
      }
      update(r)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      n1.style.setProperty('--tall', text(state.height))
      n2list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'virtual-list', controller: controller, agent: {'actions':{'jump':'Bring a row into view: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineVirtualList(tag = 'us-virtual-list') {
  if (!customElements.get(tag)) customElements.define(tag, VirtualListElement)
}
