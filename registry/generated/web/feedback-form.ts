// Generated from registry/feedback-form/feedback-form.spec.mjs: edit the spec, then run `pnpm generate`.
// A feedback form: five faces for how it felt, topics, a note and Send; it thanks you once sent.
// <us-feedback-form>: set `heading`, `subheading`, `topics` as properties, listen for "send" (the event's detail).
import { createFeedbackForm, type ToggleOption } from '@uispace/core/blocks/feedback-form'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'
import { defineToggleGroup } from './toggle-group'

export class FeedbackFormElement extends HTMLElement {

  #controller = createFeedbackForm({
    heading: undefined,
    subheading: undefined,
    topics: [] as ToggleOption[],
    onSend: (detail) => this.dispatchEvent(new CustomEvent('send', { detail })),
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

  #topics: ToggleOption[] = [] as ToggleOption[]
  get topics(): ToggleOption[] { return this.#topics }
  set topics(value: ToggleOption[]) {
    this.#topics = value
    this.#controller.setTopics(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineToggleGroup()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "feedback-form")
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
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "feedback-form-card")
    const n8 = document.createComment('if')
    const n8show = toggle(n8, () => {
      const n9 = document.createElement('div')
      n9.setAttribute('data-slot', "feedback-form-thanks")
      n9.setAttribute('role', "status")
      const n10 = document.createElement('b')
      const n11 = document.createTextNode("Thank you!")
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('p')
      const n13 = document.createTextNode("We read every note.")
      n12.append(n13)
      n9.append(n12)
      const n14 = document.createElement('button')
      n14.setAttribute('type', "button")
      n14.setAttribute('data-slot', "button")
      n14.setAttribute('data-variant', "outline")
      n14.addEventListener('click', () => controller.again())
      const n15 = document.createTextNode("Send another")
      n14.append(n15)
      n9.append(n14)
      return { nodes: [n9], update: () => {
      } }
    }, () => {
      const n16 = document.createElement('form')
      const n17 = document.createElement('p')
      n17.setAttribute('data-slot', "feedback-form-label")
      const n18 = document.createTextNode("How was it? ")
      n17.append(n18)
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n17.append(n19)
      n16.append(n17)
      const n21 = document.createElement('ui-radio-group')
      n21.setAttribute('data-part', "feedback-form-moods")
      n21.setAttribute('data-variant', "tiles")
      n21.setAttribute('aria-label', "How was it?")
      n21.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.mood($value) })
      const n22 = document.createComment('each')
      const n22list = keyed(n22, (m: any) => m.id, (m: any) => {
        const n23 = document.createElement('ui-radio')
        const n24 = document.createTextNode('')
        n23.append(n24)
        const update = (next: any) => {
          m = next
          attr(n23, 'aria-label', m.label)
          n24.data = text(m.e)
          if ('value' in n23) { const n23$value = m.id; queueMicrotask(() => { if ((n23 as any).value !== n23$value) (n23 as any).value = n23$value }) } else attr(n23, 'value', m.id)
        }
        update(m)
        return { node: n23, update }
      })
      n21.append(n22)
      n16.append(n21)
      const n25 = document.createElement('p')
      n25.setAttribute('data-slot', "feedback-form-label")
      const n26 = document.createTextNode("What about?")
      n25.append(n26)
      n16.append(n25)
      const n27 = document.createElement('us-toggle-group') as any
      n27.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.topics($event.value) })
      n16.append(n27)
      const n28 = document.createElement('textarea')
      n28.setAttribute('data-slot', "textarea")
      n28.setAttribute('name', "note")
      n28.setAttribute('placeholder', "Anything else? (optional)")
      n28.setAttribute('aria-label', "Note")
      n16.append(n28)
      const n29 = document.createElement('button')
      n29.setAttribute('type', "submit")
      n29.setAttribute('data-slot', "button")
      n29.setAttribute('data-variant', "solid")
      const n30 = document.createTextNode("Send feedback")
      n29.append(n30)
      n16.append(n29)
      return { nodes: [n16], update: () => {
        n20.data = text(state.moodText)
        n22list(state.moods)
        if ('value' in n21) { const n21$value = state.moodPick; queueMicrotask(() => { if ((n21 as any).value !== n21$value) (n21 as any).value = n21$value }) } else attr(n21, 'value', state.moodPick)
        if (n27.items !== (state.topics)) n27.items = state.topics
        if (n27.value !== (state.picked)) n27.value = state.picked
        if (n27.multiple !== (true)) n27.multiple = true
        n29.toggleAttribute('disabled', Boolean(!state.canSend))
      } }
    })
    n7.append(n8)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n8show(Boolean(state.sent))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'feedback-form', controller: controller, agent: {'actions':{'mood':'Choose how it felt by the face’s index, 0 (worst) to 4 (best).','topics':'Set the chosen topics: pass a list of their values.','send':'Send the feedback: pass the note text.','again':'Clear the form to send more feedback.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFeedbackForm(tag = 'us-feedback-form') {
  if (!customElements.get(tag)) customElements.define(tag, FeedbackFormElement)
}
