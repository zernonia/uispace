// Generated from registry/case-study/case-study.spec.mjs: edit the spec, then run `pnpm generate`.
// A customer story: the quote and who said it beside the results, as figures that count up when the section scrolls in.
// <us-case-study>: set `company`, `quote`, `author`, `byline`, `metrics`, `hue`, `link` as properties, listen for "read" (the event's detail).
import { createCaseStudy, type CaseMetric } from '@uispace/core/blocks/case-study'
import { attr, keyed, text } from '@uispace/web/render'

export class CaseStudyElement extends HTMLElement {

  #controller = createCaseStudy({
    company: undefined as unknown as string,
    quote: undefined as unknown as string,
    author: undefined as unknown as string,
    byline: undefined,
    metrics: [] as CaseMetric[],
    hue: undefined,
    link: undefined,
    onRead: (detail) => this.dispatchEvent(new CustomEvent('read', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #company: string = undefined as unknown as string
  get company(): string { return this.#company }
  set company(value: string) {
    this.#company = value
    this.#controller.setCompany(value)
  }

  #quote: string = undefined as unknown as string
  get quote(): string { return this.#quote }
  set quote(value: string) {
    this.#quote = value
    this.#controller.setQuote(value)
  }

  #author: string = undefined as unknown as string
  get author(): string { return this.#author }
  set author(value: string) {
    this.#author = value
    this.#controller.setAuthor(value)
  }

  #byline?: string
  get byline(): string | undefined { return this.#byline }
  set byline(value: string | undefined) {
    this.#byline = value
    this.#controller.setByline(value)
  }

  #metrics: CaseMetric[] = [] as CaseMetric[]
  get metrics(): CaseMetric[] { return this.#metrics }
  set metrics(value: CaseMetric[]) {
    this.#metrics = value
    this.#controller.setMetrics(value)
  }

  #hue?: number
  get hue(): number | undefined { return this.#hue }
  set hue(value: number | undefined) {
    this.#hue = value
    this.#controller.setHue(value)
  }

  #link?: string
  get link(): string | undefined { return this.#link }
  set link(value: string | undefined) {
    this.#link = value
    this.#controller.setLink(value)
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
    n0.setAttribute('data-slot', "case-study")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "case-study-card")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "case-study-quote")
    const n3 = document.createElement('p')
    n3.setAttribute('data-slot', "case-study-company")
    const n4 = document.createElement('i')
    n4.setAttribute('aria-hidden', "true")
    const n5 = document.createTextNode('')
    n4.append(n5)
    n3.append(n4)
    const n6 = document.createTextNode('')
    n3.append(n6)
    n2.append(n3)
    const n7 = document.createElement('blockquote')
    const n8 = document.createElement('p')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    n2.append(n7)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "case-study-author")
    const n11 = document.createElement('span')
    n11.setAttribute('aria-hidden', "true")
    const n12 = document.createTextNode('')
    n11.append(n12)
    n10.append(n11)
    const n13 = document.createElement('b')
    const n14 = document.createTextNode('')
    n13.append(n14)
    n10.append(n13)
    const n15 = document.createElement('small')
    const n16 = document.createTextNode('')
    n15.append(n16)
    n10.append(n15)
    n2.append(n10)
    const n17 = document.createElement('button')
    n17.setAttribute('type', "button")
    n17.setAttribute('data-slot', "case-study-link")
    n17.addEventListener('click', () => controller.read())
    const n18 = document.createTextNode('')
    n17.append(n18)
    const n19 = document.createElement('i')
    n19.setAttribute('aria-hidden', "true")
    const n20 = document.createTextNode("→")
    n19.append(n20)
    n17.append(n19)
    n2.append(n17)
    n1.append(n2)
    const n21 = document.createElement('dl')
    n21.setAttribute('data-slot', "case-study-metrics")
    const n22 = document.createComment('each')
    const n22list = keyed(n22, (m: any) => m.id, (m: any) => {
      const n23 = document.createElement('div')
      n23.setAttribute('data-slot', "case-study-metric")
      const n24 = document.createElement('dt')
      const n25 = document.createTextNode('')
      n24.append(n25)
      n23.append(n24)
      const n26 = document.createElement('dd')
      const n27 = document.createElement('span')
      n27.setAttribute('aria-hidden', "true")
      const n28 = document.createTextNode('')
      n27.append(n28)
      const n29 = document.createElement('b')
      n27.append(n29)
      const n30 = document.createTextNode('')
      n27.append(n30)
      n26.append(n27)
      const n31 = document.createElement('span')
      n31.setAttribute('data-slot', "sr-only")
      const n32 = document.createTextNode('')
      n31.append(n32)
      n26.append(n31)
      n23.append(n26)
      const update = (next: any) => {
        m = next
        n23.style.setProperty('--i', text(m.i))
        n23.style.setProperty('--n', text(m.n))
        n25.data = text(m.label)
        n28.data = text(m.prefix)
        n30.data = text(m.suffix)
        n32.data = text(m.spoken)
      }
      update(m)
      return { node: n23, update }
    })
    n21.append(n22)
    n1.append(n21)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--hue', text(state.hue))
      n5.data = text(state.mark)
      n6.data = text(state.company)
      n9.data = text(state.quote)
      n12.data = text(state.initials)
      n14.data = text(state.author)
      n16.data = text(state.byline)
      n18.data = text(state.link)
      n22list(state.metrics)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'case-study', controller: controller, agent: {'actions':{'read':'Open the full story.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCaseStudy(tag = 'us-case-study') {
  if (!customElements.get(tag)) customElements.define(tag, CaseStudyElement)
}
