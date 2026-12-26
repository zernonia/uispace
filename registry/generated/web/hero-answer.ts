// Generated from registry/hero-answer/hero-answer.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for an assistant that shows its work: pick a question and the answer arrives sentence by sentence, each number opening the source and the line behind it.
// <us-hero-answer>: set `heading`, `subheading`, `primary`, `secondary`, `note`, `questions`, `questionsLabel`, `sourcesLabel` as properties, listen for "action", "source" (the event's detail).
import { createHeroAnswer, type AnswerQuestion } from '@uispace/core/blocks/hero-answer'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class HeroAnswerElement extends HTMLElement {

  #controller = createHeroAnswer({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    secondary: undefined,
    note: undefined,
    questions: [] as AnswerQuestion[],
    questionsLabel: undefined,
    sourcesLabel: undefined,
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
    onSource: (detail) => this.dispatchEvent(new CustomEvent('source', { detail })),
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

  #primary?: string
  get primary(): string | undefined { return this.#primary }
  set primary(value: string | undefined) {
    this.#primary = value
    this.#controller.setPrimary(value)
  }

  #secondary?: string
  get secondary(): string | undefined { return this.#secondary }
  set secondary(value: string | undefined) {
    this.#secondary = value
    this.#controller.setSecondary(value)
  }

  #note?: string
  get note(): string | undefined { return this.#note }
  set note(value: string | undefined) {
    this.#note = value
    this.#controller.setNote(value)
  }

  #questions: AnswerQuestion[] = [] as AnswerQuestion[]
  get questions(): AnswerQuestion[] { return this.#questions }
  set questions(value: AnswerQuestion[]) {
    this.#questions = value
    this.#controller.setQuestions(value)
  }

  #questionsLabel?: string
  get questionsLabel(): string | undefined { return this.#questionsLabel }
  set questionsLabel(value: string | undefined) {
    this.#questionsLabel = value
    this.#controller.setQuestionsLabel(value)
  }

  #sourcesLabel?: string
  get sourcesLabel(): string | undefined { return this.#sourcesLabel }
  set sourcesLabel(value: string | undefined) {
    this.#sourcesLabel = value
    this.#controller.setSourcesLabel(value)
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
    n0.setAttribute('data-slot', "hero-answer")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-answer-copy")
    const n2 = document.createElement('h1')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createComment('if')
    const n4show = toggle(n4, () => {
      const n5 = document.createElement('p')
      n5.setAttribute('data-slot', "hero-answer-subheading")
      const n6 = document.createTextNode('')
      n5.append(n6)
      return { nodes: [n5], update: () => {
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n1.append(n4)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "hero-answer-actions")
    const n8 = document.createElement('button')
    n8.setAttribute('type', "button")
    n8.setAttribute('data-slot', "button")
    n8.setAttribute('data-variant', "solid")
    n8.setAttribute('data-size', "lg")
    n8.addEventListener('click', () => controller.act('primary'))
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('button')
      n11.setAttribute('type', "button")
      n11.setAttribute('data-slot', "button")
      n11.setAttribute('data-variant', "ghost")
      n11.setAttribute('data-size', "lg")
      n11.addEventListener('click', () => controller.act('secondary'))
      const n12 = document.createTextNode('')
      n11.append(n12)
      return { nodes: [n11], update: () => {
        n12.data = text(state.secondary)
      } }
    }, undefined)
    n7.append(n10)
    n1.append(n7)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('p')
      n14.setAttribute('data-slot', "hero-answer-note")
      const n15 = document.createTextNode('')
      n14.append(n15)
      return { nodes: [n14], update: () => {
        n15.data = text(state.note)
      } }
    }, undefined)
    n1.append(n13)
    n0.append(n1)
    const n16 = document.createElement('div')
    n16.setAttribute('data-slot', "hero-answer-panel")
    const n17 = document.createElement('ui-radio-group')
    n17.setAttribute('data-variant', "chips")
    n17.setAttribute('data-part', "hero-answer-questions")
    n17.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.choose($value) })
    const n18 = document.createComment('each')
    const n18list = keyed(n18, (c: any) => c.id, (c: any) => {
      const n19 = document.createElement('ui-radio')
      const n20 = document.createTextNode('')
      n19.append(n20)
      const update = (next: any) => {
        c = next
        n20.data = text(c.label)
        if ('value' in n19) { const n19$value = c.id; queueMicrotask(() => { if ((n19 as any).value !== n19$value) (n19 as any).value = n19$value }) } else attr(n19, 'value', c.id)
      }
      update(c)
      return { node: n19, update }
    })
    n17.append(n18)
    n16.append(n17)
    const n21 = document.createElement('div')
    n21.setAttribute('data-slot', "hero-answer-body")
    const n22 = document.createElement('div')
    n22.setAttribute('data-slot', "hero-answer-text")
    const n23 = document.createElement('h2')
    const n24 = document.createTextNode('')
    n23.append(n24)
    n22.append(n23)
    const n25 = document.createElement('p')
    const n26 = document.createComment('each')
    const n26list = keyed(n26, (s: any) => s.id, (s: any) => {
      const n27 = document.createElement('span')
      n27.setAttribute('data-slot', "hero-answer-sentence")
      const n28 = document.createTextNode('')
      n27.append(n28)
      const n29 = document.createComment('if')
      const n29show = toggle(n29, () => {
        const n30 = document.createElement('button')
        n30.setAttribute('type', "button")
        n30.setAttribute('data-slot', "hero-answer-cite")
        n30.addEventListener('click', () => controller.cite(s.source))
        const n31 = document.createTextNode('')
        n30.append(n31)
        return { nodes: [n30], update: () => {
          attr(n30, 'data-source', s.source)
          attr(n30, 'aria-label', s.label)
          n31.data = text(s.n)
        } }
      }, undefined)
      n27.append(n29)
      const update = (next: any) => {
        s = next
        attr(n27, 'data-shown', s.shown ? '' : undefined)
        attr(n27, 'data-on', s.on ? '' : undefined)
        n28.data = text(s.text)
        n29show(Boolean(s.n))
      }
      update(s)
      return { node: n27, update }
    })
    n25.append(n26)
    n22.append(n25)
    const n32 = document.createElement('p')
    n32.setAttribute('data-slot', "hero-answer-work")
    n32.setAttribute('role', "status")
    const n33 = document.createTextNode('')
    n32.append(n33)
    n22.append(n32)
    n21.append(n22)
    const n34 = document.createElement('div')
    n34.setAttribute('data-slot', "hero-answer-sources")
    const n35 = document.createElement('h3')
    const n36 = document.createTextNode('')
    n35.append(n36)
    n34.append(n35)
    const n37 = document.createElement('ol')
    const n38 = document.createComment('each')
    const n38list = keyed(n38, (x: any) => x.id, (x: any) => {
      const n39 = document.createElement('li')
      const n40 = document.createElement('i')
      n40.setAttribute('aria-hidden', "true")
      const n41 = document.createTextNode('')
      n40.append(n41)
      n39.append(n40)
      const n42 = document.createElement('div')
      const n43 = document.createElement('b')
      const n44 = document.createTextNode('')
      n43.append(n44)
      n42.append(n43)
      const n45 = document.createElement('small')
      const n46 = document.createTextNode('')
      n45.append(n46)
      n42.append(n45)
      const n47 = document.createElement('q')
      const n48 = document.createTextNode('')
      n47.append(n48)
      n42.append(n47)
      n39.append(n42)
      const update = (next: any) => {
        x = next
        attr(n39, 'data-shown', x.shown ? '' : undefined)
        attr(n39, 'data-on', x.on ? '' : undefined)
        n41.data = text(x.n)
        n44.data = text(x.title)
        n46.data = text(x.from)
        n48.data = text(x.quote)
      }
      update(x)
      return { node: n39, update }
    })
    n37.append(n38)
    n34.append(n37)
    n21.append(n34)
    n16.append(n21)
    n0.append(n16)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n4show(Boolean(state.subheading))
      n9.data = text(state.primary)
      n10show(Boolean(state.secondary))
      n13show(Boolean(state.note))
      attr(n17, 'aria-label', state.questionsLabel)
      n18list(state.chips)
      if ('value' in n17) { const n17$value = state.pick; queueMicrotask(() => { if ((n17 as any).value !== n17$value) (n17 as any).value = n17$value }) } else attr(n17, 'value', state.pick)
      n24.data = text(state.question)
      n26list(state.sentences)
      attr(n32, 'data-done', state.done ? '' : undefined)
      n33.data = text(state.done ? state.work : '')
      n36.data = text(state.sourcesLabel)
      n38list(state.sources)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-answer', controller: controller, agent: {'actions':{'choose':'Ask one of the questions: pass its id.','cite':'Light up a source: pass its id.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroAnswer(tag = 'us-hero-answer') {
  if (!customElements.get(tag)) customElements.define(tag, HeroAnswerElement)
}
