// Generated from registry/features-limelight/features-limelight.spec.mjs: edit the spec, then run `pnpm generate`.
// Features under a limelight nav: pick one and its card swaps in, its line revealed word by word.
// <us-features-limelight>: set `heading`, `subheading`, `features`, `value` as properties, listen for "change" (the event's detail).
import { createFeaturesLimelight, type LimelightFeature } from '@uispace/core/blocks/features-limelight'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineLimelightNav } from './limelight-nav'
import { defineTextReveal } from './text-reveal'

export class FeaturesLimelightElement extends HTMLElement {

  #controller = createFeaturesLimelight({
    heading: undefined,
    subheading: undefined,
    features: [] as LimelightFeature[],
    value: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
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

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #features: LimelightFeature[] = [] as LimelightFeature[]
  get features(): LimelightFeature[] { return this.#features }
  set features(value: LimelightFeature[]) {
    this.#features = value
    this.#controller.setFeatures(value)
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineLimelightNav()
    defineTextReveal()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "features-limelight")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('us-limelight-nav') as any
    n7.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.pick($event.value) })
    n0.append(n7)
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "features-limelight-card")
    n8.setAttribute('aria-live', "polite")
    const n9 = document.createElement('div')
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode('')
    n10.append(n11)
    n9.append(n10)
    const n12 = document.createElement('us-text-reveal') as any
    n12.by = "word"
    n9.append(n12)
    const n13 = document.createElement('ul')
    const n14 = document.createComment('each')
    const n14list = keyed(n14, (x: any) => x.id, (x: any) => {
      const n15 = document.createElement('li')
      const n16 = document.createTextNode('')
      n15.append(n16)
      const update = (next: any) => {
        x = next
        n16.data = text(x.t)
      }
      update(x)
      return { node: n15, update }
    })
    n13.append(n14)
    n9.append(n13)
    n8.append(n9)
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('img')
      n18.setAttribute('alt', "")
      n18.setAttribute('decoding', "async")
      return { nodes: [n18], update: () => {
        attr(n18, 'src', state.image)
      } }
    }, undefined)
    n8.append(n17)
    n0.append(n8)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n7.items !== (state.items)) n7.items = state.items
      if (n7.value !== (state.value)) n7.value = state.value
      n11.data = text(state.title)
      if (n12.text !== (state.text)) n12.text = state.text
      n14list(state.points)
      n17show(Boolean(state.image))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-limelight', controller: controller, agent: {'actions':{'pick':'Show one feature: pass its id.'}} })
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

export function defineFeaturesLimelight(tag = 'us-features-limelight') {
  if (!customElements.get(tag)) customElements.define(tag, FeaturesLimelightElement)
}
