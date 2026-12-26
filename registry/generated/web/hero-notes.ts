// Generated from registry/hero-notes/hero-notes.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for people who find things out: a table of scattered notes that sorts itself into findings, and scatters again when asked.
// <us-hero-notes>: set `heading`, `subheading`, `primary`, `secondary`, `notes`, `findings`, `sort`, `scatter` as properties, listen for "action" (the event's detail).
import { createHeroNotes, type FieldNote, type Finding } from '@uispace/core/blocks/hero-notes'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeroNotesElement extends HTMLElement {

  #controller = createHeroNotes({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    secondary: undefined,
    notes: [] as FieldNote[],
    findings: [] as Finding[],
    sort: undefined,
    scatter: undefined,
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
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

  #notes: FieldNote[] = [] as FieldNote[]
  get notes(): FieldNote[] { return this.#notes }
  set notes(value: FieldNote[]) {
    this.#notes = value
    this.#controller.setNotes(value)
  }

  #findings: Finding[] = [] as Finding[]
  get findings(): Finding[] { return this.#findings }
  set findings(value: Finding[]) {
    this.#findings = value
    this.#controller.setFindings(value)
  }

  #sort?: string
  get sort(): string | undefined { return this.#sort }
  set sort(value: string | undefined) {
    this.#sort = value
    this.#controller.setSort(value)
  }

  #scatter?: string
  get scatter(): string | undefined { return this.#scatter }
  set scatter(value: string | undefined) {
    this.#scatter = value
    this.#controller.setScatter(value)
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
    n0.setAttribute('data-slot', "hero-notes")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-notes-layout")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "hero-notes-copy")
    const n3 = document.createElement('h1')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createComment('if')
    const n5show = toggle(n5, () => {
      const n6 = document.createElement('p')
      n6.setAttribute('data-slot', "hero-notes-subheading")
      const n7 = document.createTextNode('')
      n6.append(n7)
      return { nodes: [n6], update: () => {
        n7.data = text(state.subheading)
      } }
    }, undefined)
    n2.append(n5)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "hero-notes-actions")
    const n9 = document.createElement('button')
    n9.setAttribute('type', "button")
    n9.setAttribute('data-slot', "button")
    n9.setAttribute('data-variant', "solid")
    n9.setAttribute('data-size', "lg")
    n9.addEventListener('click', () => controller.act('primary'))
    const n10 = document.createTextNode('')
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createComment('if')
    const n11show = toggle(n11, () => {
      const n12 = document.createElement('button')
      n12.setAttribute('type', "button")
      n12.setAttribute('data-slot', "button")
      n12.setAttribute('data-variant', "ghost")
      n12.setAttribute('data-size', "lg")
      n12.addEventListener('click', () => controller.act('secondary'))
      const n13 = document.createTextNode('')
      n12.append(n13)
      return { nodes: [n12], update: () => {
        n13.data = text(state.secondary)
      } }
    }, undefined)
    n8.append(n11)
    n2.append(n8)
    n1.append(n2)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "hero-notes-stage")
    const n15 = document.createElement('div')
    n15.setAttribute('data-slot', "hero-notes-table")
    const n16 = document.createComment('each')
    const n16list = keyed(n16, (f: any) => f.id, (f: any) => {
      const n17 = document.createElement('h2')
      n17.setAttribute('data-slot', "hero-notes-finding")
      const n18 = document.createTextNode('')
      n17.append(n18)
      const update = (next: any) => {
        f = next
        n17.style.setProperty('--i', text(f.i))
        n18.data = text(f.title)
      }
      update(f)
      return { node: n17, update }
    })
    n15.append(n16)
    const n19 = document.createElement('ul')
    const n20 = document.createComment('each')
    const n20list = keyed(n20, (n: any) => n.id, (n: any) => {
      const n21 = document.createElement('li')
      n21.setAttribute('data-slot', "hero-notes-note")
      const n22 = document.createElement('p')
      const n23 = document.createTextNode('')
      n22.append(n23)
      n21.append(n22)
      const n24 = document.createComment('if')
      const n24show = toggle(n24, () => {
        const n25 = document.createElement('small')
        const n26 = document.createTextNode('')
        n25.append(n26)
        return { nodes: [n25], update: () => {
          n26.data = text(n.who)
        } }
      }, undefined)
      n21.append(n24)
      const update = (next: any) => {
        n = next
        n21.style.setProperty('--g', text(n.g))
        n21.style.setProperty('--i', text(n.i))
        n21.style.setProperty('--x', text(n.x))
        n21.style.setProperty('--y', text(n.y))
        n21.style.setProperty('--turn', text(n.turn))
        n23.data = text(n.text)
        n24show(Boolean(n.who))
      }
      update(n)
      return { node: n21, update }
    })
    n19.append(n20)
    n15.append(n19)
    n14.append(n15)
    const n27 = document.createElement('button')
    n27.setAttribute('type', "button")
    n27.setAttribute('data-slot', "button")
    n27.setAttribute('data-variant', "outline")
    n27.addEventListener('click', () => controller.toggle())
    const n28 = document.createTextNode('')
    n27.append(n28)
    n14.append(n27)
    n1.append(n14)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.heading)
      n5show(Boolean(state.subheading))
      n10.data = text(state.primary)
      n11show(Boolean(state.secondary))
      attr(n15, 'data-sorted', state.sorted ? '' : undefined)
      n15.style.setProperty('--cols', text(state.cols))
      n15.style.setProperty('--rows', text(state.rows))
      n16list(state.findings)
      n20list(state.notes)
      attr(n27, 'aria-pressed', state.sorted ? 'true' : 'false')
      n28.data = text(state.button)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-notes', controller: controller, agent: {'actions':{'toggle':'Sort the notes into findings, or scatter them again.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroNotes(tag = 'us-hero-notes') {
  if (!customElements.get(tag)) customElements.define(tag, HeroNotesElement)
}
