// Generated from registry/expanding-card/expanding-card.spec.mjs: edit the spec, then run `pnpm generate`.
// Cards that grow into their whole story, picture and title along with them, and shrink back into place when you close them or pull them down.
// <us-expanding-card>: set `items`, `label` as properties, listen for "openchange" (the event's detail).
import { createExpandingCard, type ExpandingItem } from '@uispace/core/expanding-card'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ExpandingCardElement extends HTMLElement {
  renderDetail?: (item: ExpandingItem) => Node | string
  #controller = createExpandingCard({
    items: [] as ExpandingItem[],
    label: undefined,
    onOpenChange: (detail) => this.dispatchEvent(new CustomEvent('openchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: ExpandingItem[] = [] as ExpandingItem[]
  get items(): ExpandingItem[] { return this.#items }
  set items(value: ExpandingItem[]) {
    this.#items = value
    this.#controller.setItems(value)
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
    n0.setAttribute('data-slot', "expanding-card")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (x: any) => x.id, (x: any) => {
      const n2 = document.createElement('button')
      n2.setAttribute('type', "button")
      n2.setAttribute('data-slot', "expanding-card-tile")
      n2.setAttribute('aria-haspopup', "dialog")
      n2.addEventListener('click', () => controller.open(x.id))
      const n3 = document.createElement('img')
      n3.setAttribute('alt', "")
      n3.setAttribute('draggable', "false")
      n3.setAttribute('decoding', "async")
      n2.append(n3)
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "expanding-card-words")
      const n5 = document.createComment('if')
      const n5show = toggle(n5, () => {
        const n6 = document.createElement('small')
        const n7 = document.createTextNode('')
        n6.append(n7)
        return { nodes: [n6], update: () => {
          n7.data = text(x.eyebrow ?? '')
        } }
      }, undefined)
      n4.append(n5)
      const n8 = document.createElement('b')
      const n9 = document.createTextNode('')
      n8.append(n9)
      n4.append(n8)
      const n10 = document.createComment('if')
      const n10show = toggle(n10, () => {
        const n11 = document.createElement('span')
        const n12 = document.createTextNode('')
        n11.append(n12)
        return { nodes: [n11], update: () => {
          n12.data = text(x.text ?? '')
        } }
      }, undefined)
      n4.append(n10)
      n2.append(n4)
      const update = (next: any) => {
        x = next
        attr(n2, 'data-id', x.id)
        n2.style.setProperty('--tint', text(x.color ?? ''))
        attr(n3, 'src', x.image)
        n5show(Boolean(x.eyebrow))
        n9.data = text(x.title)
        n10show(Boolean(x.text))
      }
      update(x)
      return { node: n2, update }
    })
    n0.append(n1)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('div')
      n14.setAttribute('data-slot', "expanding-card-overlay")
      n14.setAttribute('role', "dialog")
      n14.setAttribute('aria-modal', "true")
      const n15 = document.createElement('div')
      n15.setAttribute('data-slot', "expanding-card-backdrop")
      n15.setAttribute('aria-hidden', "true")
      n15.addEventListener('click', () => controller.close())
      n14.append(n15)
      const n16 = document.createElement('article')
      n16.setAttribute('data-slot', "expanding-card-open")
      const n17 = document.createElement('div')
      n17.setAttribute('data-slot', "expanding-card-hero")
      const n18 = document.createElement('img')
      n18.setAttribute('draggable', "false")
      n17.append(n18)
      const n19 = document.createElement('span')
      n19.setAttribute('data-slot', "expanding-card-words")
      const n20 = document.createComment('if')
      const n20show = toggle(n20, () => {
        const n21 = document.createElement('small')
        const n22 = document.createTextNode('')
        n21.append(n22)
        return { nodes: [n21], update: () => {
          n22.data = text(state.current!.eyebrow ?? '')
        } }
      }, undefined)
      n19.append(n20)
      const n23 = document.createElement('b')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n19.append(n23)
      const n25 = document.createComment('if')
      const n25show = toggle(n25, () => {
        const n26 = document.createElement('span')
        const n27 = document.createTextNode('')
        n26.append(n27)
        return { nodes: [n26], update: () => {
          n27.data = text(state.current!.text ?? '')
        } }
      }, undefined)
      n19.append(n25)
      n17.append(n19)
      n16.append(n17)
      const n28 = document.createElement('div')
      n28.setAttribute('data-slot', "expanding-card-more")
      const n29 = document.createElement('span')
      n29.style.display = 'contents'
      const n29render = this.renderDetail
      const n29fallback = n29render ? undefined : (() => {
        const n30 = document.createComment('each')
        const n30list = keyed(n30, (line: any) => line, (line: any) => {
          const n31 = document.createElement('p')
          const n32 = document.createTextNode('')
          n31.append(n32)
          const update = (next: any) => {
            line = next
            n32.data = text(line)
          }
          update(line)
          return { node: n31, update }
        })
        n29.append(n30)
        return () => {
          n30list((state.current?.body ?? []))
        }
      })()
      let n29last: unknown
      n28.append(n29)
      n16.append(n28)
      const n33 = document.createElement('button')
      n33.setAttribute('type', "button")
      n33.setAttribute('data-slot', "expanding-card-close")
      n33.setAttribute('aria-label', "Close")
      n33.addEventListener('click', () => controller.close())
      const n34 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n34.setAttribute('viewBox', "0 0 16 16")
      n34.setAttribute('aria-hidden', "true")
      const n35 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n35.setAttribute('d', "m4 4 8 8M12 4l-8 8")
      n34.append(n35)
      n33.append(n34)
      n16.append(n33)
      n14.append(n16)
      return { nodes: [n14], update: () => {
        attr(n14, 'aria-label', state.current?.title ?? '')
        n17.style.setProperty('--tint', text(state.current?.color ?? ''))
        attr(n18, 'src', state.current?.image ?? '')
        attr(n18, 'alt', state.current?.alt ?? '')
        n20show(Boolean(state.current!.eyebrow))
        n24.data = text(state.current!.title)
        n25show(Boolean(state.current!.text))
        if (n29render && n29last !== (state.current!)) {
          n29last = state.current!
          n29.replaceChildren(...[n29render(state.current!)].flat())
        }
        n29fallback?.()
      } }
    }, undefined)
    n0.append(n13)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      n1list(state.items)
      n13show(Boolean(state.isOpen && state.current))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'expanding-card', controller: controller, agent: {'actions':{'open':'Open one card: pass its id.','close':'Close the open card.'}} })
    controller.mount(root, () => {})
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineExpandingCard(tag = 'us-expanding-card') {
  if (!customElements.get(tag)) customElements.define(tag, ExpandingCardElement)
}
