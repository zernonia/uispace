// Generated from registry/bento-product/bento-product.spec.mjs: edit the spec, then run `pnpm generate`.
// A bento of product moments: each card carries a fragment of real interface — a number counting up, bars growing, a command palette typing, a list and a feed filling in — as the grid scrolls into view.
// <us-bento-product>: set `eyebrow`, `title`, `subtitle`, `cards` as properties, listen for  (the event's detail).
import { createBentoProduct, type BentoCard } from '@uispace/core/blocks/bento-product'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class BentoProductElement extends HTMLElement {

  #controller = createBentoProduct({
    eyebrow: undefined,
    title: undefined as unknown as string,
    subtitle: undefined,
    cards: [] as BentoCard[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #eyebrow?: string
  get eyebrow(): string | undefined { return this.#eyebrow }
  set eyebrow(value: string | undefined) {
    this.#eyebrow = value
    this.#controller.setEyebrow(value)
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #cards: BentoCard[] = [] as BentoCard[]
  get cards(): BentoCard[] { return this.#cards }
  set cards(value: BentoCard[]) {
    this.#cards = value
    this.#controller.setCards(value)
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
    n0.setAttribute('data-slot', "bento-product")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "bento-product-head")
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('p')
      n3.setAttribute('data-slot', "block-eyebrow")
      const n4 = document.createTextNode('')
      n3.append(n4)
      return { nodes: [n3], update: () => {
        n4.data = text(state.eyebrow)
      } }
    }, undefined)
    n1.append(n2)
    const n5 = document.createElement('h2')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n1.append(n5)
    const n7 = document.createComment('if')
    const n7show = toggle(n7, () => {
      const n8 = document.createElement('p')
      const n9 = document.createTextNode('')
      n8.append(n9)
      return { nodes: [n8], update: () => {
        n9.data = text(state.subtitle)
      } }
    }, undefined)
    n1.append(n7)
    n0.append(n1)
    const n10 = document.createElement('ul')
    n10.setAttribute('data-slot', "bento-product-grid")
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (c: any) => c.id, (c: any) => {
      const n12 = document.createElement('li')
      n12.setAttribute('data-slot', "bento-product-card")
      const n13 = document.createElement('div')
      n13.setAttribute('data-slot', "bento-product-ui")
      n13.setAttribute('aria-hidden', "true")
      const n14 = document.createComment('if')
      const n14show = toggle(n14, () => {
        const n15 = document.createElement('div')
        n15.setAttribute('data-slot', "bento-product-metric")
        const n16 = document.createElement('b')
        const n17 = document.createTextNode('')
        n16.append(n17)
        n15.append(n16)
        const n18 = document.createElement('small')
        const n19 = document.createTextNode('')
        n18.append(n19)
        n15.append(n18)
        return { nodes: [n15], update: () => {
          n17.data = text(c.figure)
          n19.data = text(c.caption)
        } }
      }, undefined)
      n13.append(n14)
      const n20 = document.createComment('if')
      const n20show = toggle(n20, () => {
        const n21 = document.createElement('div')
        n21.setAttribute('data-slot', "bento-product-bars")
        const n22 = document.createElement('div')
        const n23 = document.createComment('each')
        const n23list = keyed(n23, (b: any) => b.id, (b: any) => {
          const n24 = document.createElement('span')
          const update = (next: any) => {
            b = next
            attr(n24, 'data-last', b.last ? '' : undefined)
            n24.style.setProperty('--h', text(b.h))
            n24.style.setProperty('--i', text(b.index))
          }
          update(b)
          return { node: n24, update }
        })
        n22.append(n23)
        n21.append(n22)
        const n25 = document.createElement('small')
        const n26 = document.createTextNode('')
        n25.append(n26)
        n21.append(n25)
        return { nodes: [n21], update: () => {
          n23list(c.bars)
          n26.data = text(c.caption)
        } }
      }, undefined)
      n13.append(n20)
      const n27 = document.createComment('if')
      const n27show = toggle(n27, () => {
        const n28 = document.createElement('div')
        n28.setAttribute('data-slot', "bento-product-command")
        const n29 = document.createElement('p')
        n29.setAttribute('data-slot', "bento-product-query")
        const n30 = document.createElement('kbd')
        const n31 = document.createTextNode("⌘K")
        n30.append(n31)
        n29.append(n30)
        const n32 = document.createElement('span')
        const n33 = document.createTextNode('')
        n32.append(n33)
        n29.append(n32)
        const n34 = document.createElement('i')
        n29.append(n34)
        n28.append(n29)
        const n35 = document.createElement('ul')
        const n36 = document.createComment('each')
        const n36list = keyed(n36, (l: any) => l.id, (l: any) => {
          const n37 = document.createElement('li')
          n37.setAttribute('data-slot', "bento-product-line")
          const n38 = document.createElement('i')
          n38.setAttribute('aria-hidden', "true")
          const n39 = document.createTextNode('')
          n38.append(n39)
          n37.append(n38)
          const n40 = document.createElement('span')
          const n41 = document.createTextNode('')
          n40.append(n41)
          n37.append(n40)
          const n42 = document.createComment('if')
          const n42show = toggle(n42, () => {
            const n43 = document.createElement('small')
            const n44 = document.createTextNode('')
            n43.append(n44)
            return { nodes: [n43], update: () => {
              n44.data = text(l.meta)
            } }
          }, undefined)
          n37.append(n42)
          const n45 = document.createElement('kbd')
          const n46 = document.createTextNode("↵")
          n45.append(n46)
          n37.append(n45)
          const update = (next: any) => {
            l = next
            attr(n37, 'data-tone', l.tone)
            n37.style.setProperty('--i', text(l.index))
            n39.data = text(l.avatar)
            n41.data = text(l.label)
            n42show(Boolean(l.meta))
          }
          update(l)
          return { node: n37, update }
        })
        n35.append(n36)
        n28.append(n35)
        return { nodes: [n28], update: () => {
          n33.data = text(c.typed)
          n36list(c.lines)
        } }
      }, undefined)
      n13.append(n27)
      const n47 = document.createComment('if')
      const n47show = toggle(n47, () => {
        const n48 = document.createElement('ul')
        n48.setAttribute('data-slot', "bento-product-list")
        const n49 = document.createComment('each')
        const n49list = keyed(n49, (l: any) => l.id, (l: any) => {
          const n50 = document.createElement('li')
          n50.setAttribute('data-slot', "bento-product-line")
          const n51 = document.createElement('i')
          n51.setAttribute('aria-hidden', "true")
          const n52 = document.createTextNode('')
          n51.append(n52)
          n50.append(n51)
          const n53 = document.createElement('span')
          const n54 = document.createTextNode('')
          n53.append(n54)
          n50.append(n53)
          const n55 = document.createComment('if')
          const n55show = toggle(n55, () => {
            const n56 = document.createElement('small')
            const n57 = document.createTextNode('')
            n56.append(n57)
            return { nodes: [n56], update: () => {
              n57.data = text(l.meta)
            } }
          }, undefined)
          n50.append(n55)
          const update = (next: any) => {
            l = next
            attr(n50, 'data-tone', l.tone)
            n50.style.setProperty('--i', text(l.index))
            n52.data = text(l.avatar)
            n54.data = text(l.label)
            n55show(Boolean(l.meta))
          }
          update(l)
          return { node: n50, update }
        })
        n48.append(n49)
        return { nodes: [n48], update: () => {
          n49list(c.lines)
        } }
      }, undefined)
      n13.append(n47)
      n12.append(n13)
      const n58 = document.createElement('div')
      n58.setAttribute('data-slot', "bento-product-copy")
      const n59 = document.createComment('if')
      const n59show = toggle(n59, () => {
        const n60 = document.createElement('p')
        n60.setAttribute('data-slot', "bento-product-eyebrow")
        const n61 = document.createTextNode('')
        n60.append(n61)
        return { nodes: [n60], update: () => {
          n61.data = text(c.eyebrow)
        } }
      }, undefined)
      n58.append(n59)
      const n62 = document.createElement('h3')
      const n63 = document.createTextNode('')
      n62.append(n63)
      n58.append(n62)
      const n64 = document.createElement('p')
      const n65 = document.createTextNode('')
      n64.append(n65)
      n58.append(n64)
      n12.append(n58)
      const update = (next: any) => {
        c = next
        attr(n12, 'data-kind', c.kind)
        n12.style.setProperty('--i', text(c.index))
        n14show(Boolean(c.kind === 'metric'))
        n20show(Boolean(c.kind === 'bars'))
        n27show(Boolean(c.kind === 'command'))
        n47show(Boolean(c.kind === 'list' || c.kind === 'activity'))
        n59show(Boolean(c.eyebrow))
        n63.data = text(c.title)
        n65.data = text(c.text)
      }
      update(c)
      return { node: n12, update }
    })
    n10.append(n11)
    n0.append(n10)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2show(Boolean(state.eyebrow))
      n6.data = text(state.title)
      n7show(Boolean(state.subtitle))
      n11list(state.cards)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'bento-product', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineBentoProduct(tag = 'us-bento-product') {
  if (!customElements.get(tag)) customElements.define(tag, BentoProductElement)
}
