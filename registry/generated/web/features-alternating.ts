// Generated from registry/features-alternating/features-alternating.spec.mjs: edit the spec, then run `pnpm generate`.
// Features in rows that swap sides, words on one side and a chart on the other, each row sliding in from its own side.
// <us-features-alternating>: set `heading`, `items` as properties, listen for  (the event's detail).
import { createFeaturesAlternating, type FeatureRow } from '@uispace/core/blocks/features-alternating'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FeaturesAlternatingElement extends HTMLElement {

  #controller = createFeaturesAlternating({
    heading: undefined,
    items: [] as FeatureRow[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #items: FeatureRow[] = [] as FeatureRow[]
  get items(): FeatureRow[] { return this.#items }
  set items(value: FeatureRow[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "features-alternating")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
      } }
    }, undefined)
    n0.append(n1)
    const n5 = document.createElement('div')
    n5.setAttribute('data-slot', "features-alternating-list")
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (r: any) => r.id, (r: any) => {
      const n7 = document.createElement('article')
      n7.setAttribute('data-slot', "features-alternating-row")
      const n8 = document.createElement('div')
      n8.setAttribute('data-slot', "features-alternating-copy")
      const n9 = document.createComment('if')
      const n9show = toggle(n9, () => {
        const n10 = document.createElement('p')
        n10.setAttribute('data-slot', "features-alternating-eyebrow")
        const n11 = document.createTextNode('')
        n10.append(n11)
        return { nodes: [n10], update: () => {
          n11.data = text(r.eyebrow)
        } }
      }, undefined)
      n8.append(n9)
      const n12 = document.createElement('h3')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n8.append(n12)
      const n14 = document.createElement('p')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n8.append(n14)
      const n16 = document.createElement('ul')
      const n17 = document.createComment('each')
      const n17list = keyed(n17, (p: any) => p.id, (p: any) => {
        const n18 = document.createElement('li')
        const n19 = document.createTextNode('')
        n18.append(n19)
        const update = (next: any) => {
          p = next
          n19.data = text(p.text)
        }
        update(p)
        return { node: n18, update }
      })
      n16.append(n17)
      n8.append(n16)
      n7.append(n8)
      const n20 = document.createElement('div')
      n20.setAttribute('data-slot', "features-alternating-art")
      n20.setAttribute('aria-hidden', "true")
      const n21 = document.createElement('div')
      n21.setAttribute('data-slot', "features-alternating-bars")
      const n22 = document.createComment('each')
      const n22list = keyed(n22, (b: any) => b.id, (b: any) => {
        const n23 = document.createElement('span')
        const update = (next: any) => {
          b = next
          n23.style.setProperty('--h', text(b.h))
          n23.style.setProperty('--i', text(b.i))
        }
        update(b)
        return { node: n23, update }
      })
      n21.append(n22)
      n20.append(n21)
      n7.append(n20)
      const update = (next: any) => {
        r = next
        attr(n7, 'data-id', r.id)
        attr(n7, 'data-flip', r.flip ? '' : undefined)
        attr(n7, 'data-visible', r.visible ? '' : undefined)
        n9show(Boolean(r.eyebrow))
        n13.data = text(r.title)
        n15.data = text(r.text)
        n17list(r.points)
        n22list(r.bars)
      }
      update(r)
      return { node: n7, update }
    })
    n5.append(n6)
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n6list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-alternating', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFeaturesAlternating(tag = 'us-features-alternating') {
  if (!customElements.get(tag)) customElements.define(tag, FeaturesAlternatingElement)
}
