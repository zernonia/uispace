// Generated from registry/features-scroll/features-scroll.spec.mjs: edit the spec, then run `pnpm generate`.
// Features told as you scroll: steps pass on one side while a sticky panel on the other cross-fades to the one in the middle of the screen.
// <us-features-scroll>: set `heading`, `subheading`, `items` as properties, listen for  (the event's detail).
import { createFeaturesScroll, type ScrollFeature } from '@uispace/core/blocks/features-scroll'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FeaturesScrollElement extends HTMLElement {

  #controller = createFeaturesScroll({
    heading: undefined as unknown as string,
    subheading: undefined,
    items: [] as ScrollFeature[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading: string = undefined as unknown as string
  get heading(): string { return this.#heading }
  set heading(value: string) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #items: ScrollFeature[] = [] as ScrollFeature[]
  get items(): ScrollFeature[] { return this.#items }
  set items(value: ScrollFeature[]) {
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
    n0.setAttribute('data-slot', "features-scroll")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "features-scroll-body")
    const n7 = document.createElement('ol')
    n7.setAttribute('data-slot', "features-scroll-steps")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (it: any) => it.id, (it: any) => {
      const n9 = document.createElement('li')
      n9.setAttribute('data-slot', "features-scroll-step")
      const n10 = document.createElement('button')
      n10.setAttribute('type', "button")
      n10.addEventListener('click', () => controller.show(it.i))
      const n11 = document.createElement('span')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('b')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n10.append(n13)
      n9.append(n10)
      const n15 = document.createElement('p')
      const n16 = document.createTextNode('')
      n15.append(n16)
      n9.append(n15)
      const update = (next: any) => {
        it = next
        attr(n9, 'data-index', it.i)
        attr(n9, 'data-active', it.on ? '' : undefined)
        attr(n10, 'aria-current', it.on ? 'step' : undefined)
        n12.data = text(it.n)
        n14.data = text(it.title)
        n16.data = text(it.text)
      }
      update(it)
      return { node: n9, update }
    })
    n7.append(n8)
    n6.append(n7)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "features-scroll-sticky")
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "features-scroll-panel")
    n18.setAttribute('aria-hidden', "true")
    const n19 = document.createComment('each')
    const n19list = keyed(n19, (it: any) => it.id, (it: any) => {
      const n20 = document.createElement('div')
      n20.setAttribute('data-slot', "features-scroll-scene")
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('img')
        n22.setAttribute('alt', "")
        n22.setAttribute('draggable', "false")
        n22.setAttribute('decoding', "async")
        return { nodes: [n22], update: () => {
          attr(n22, 'src', it.image)
        } }
      }, undefined)
      n20.append(n21)
      const n23 = document.createComment('if')
      const n23show = toggle(n23, () => {
        const n24 = document.createElement('i')
        return { nodes: [n24], update: () => {
        } }
      }, undefined)
      n20.append(n23)
      const n25 = document.createComment('if')
      const n25show = toggle(n25, () => {
        const n26 = document.createElement('i')
        return { nodes: [n26], update: () => {
        } }
      }, undefined)
      n20.append(n25)
      const n27 = document.createComment('if')
      const n27show = toggle(n27, () => {
        const n28 = document.createElement('i')
        return { nodes: [n28], update: () => {
        } }
      }, undefined)
      n20.append(n27)
      const n29 = document.createComment('if')
      const n29show = toggle(n29, () => {
        const n30 = document.createElement('b')
        const n31 = document.createTextNode('')
        n30.append(n31)
        return { nodes: [n30], update: () => {
          n31.data = text(it.stat)
        } }
      }, undefined)
      n20.append(n29)
      const n32 = document.createComment('if')
      const n32show = toggle(n32, () => {
        const n33 = document.createElement('span')
        const n34 = document.createTextNode('')
        n33.append(n34)
        return { nodes: [n33], update: () => {
          n34.data = text(it.title)
        } }
      }, undefined)
      n20.append(n32)
      const n35 = document.createElement('ul')
      const n36 = document.createComment('each')
      const n36list = keyed(n36, (x: any) => x.id, (x: any) => {
        const n37 = document.createElement('li')
        const n38 = document.createElement('span')
        const n39 = document.createTextNode('')
        n38.append(n39)
        n37.append(n38)
        const n40 = document.createComment('if')
        const n40show = toggle(n40, () => {
          const n41 = document.createElement('small')
          const n42 = document.createTextNode('')
          n41.append(n42)
          return { nodes: [n41], update: () => {
            n42.data = text(x.meta)
          } }
        }, undefined)
        n37.append(n40)
        const update = (next: any) => {
          x = next
          attr(n37, 'data-tone', x.tone)
          n37.style.setProperty('--j', text(x.j))
          n39.data = text(x.label)
          n40show(Boolean(x.meta))
        }
        update(x)
        return { node: n37, update }
      })
      n35.append(n36)
      n20.append(n35)
      const update = (next: any) => {
        it = next
        attr(n20, 'data-active', it.on ? '' : undefined)
        n20.style.setProperty('--hue', text(it.hue))
        n21show(Boolean(it.image))
        n23show(Boolean(it.plain))
        n25show(Boolean(it.plain))
        n27show(Boolean(it.plain))
        n29show(Boolean(it.stat))
        n32show(Boolean(it.plain))
        n36list(it.lines)
      }
      update(it)
      return { node: n20, update }
    })
    n18.append(n19)
    const n43 = document.createElement('span')
    n43.setAttribute('data-slot', "features-scroll-progress")
    n18.append(n43)
    n17.append(n18)
    n6.append(n17)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5.data = text(state.subheading)
      n8list(state.items)
      n19list(state.items)
      n43.style.setProperty('--p', text(state.progress))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-scroll', controller: controller, agent: {'actions':{'show':'Show one step in the sticky panel by its index.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFeaturesScroll(tag = 'us-features-scroll') {
  if (!customElements.get(tag)) customElements.define(tag, FeaturesScrollElement)
}
