// Generated from registry/hero-issue/hero-issue.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for something printed: an issue that opens, its pages turned with buttons or pulled over by the edge.
// <us-hero-issue>: set `heading`, `subheading`, `primary`, `secondary`, `note`, `masthead`, `issue`, `pages` as properties, listen for "action", "turn" (the event's detail).
import { createHeroIssue, type IssuePage } from '@uispace/core/blocks/hero-issue'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeroIssueElement extends HTMLElement {

  #controller = createHeroIssue({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    secondary: undefined,
    note: undefined,
    masthead: undefined as unknown as string,
    issue: undefined,
    pages: [] as IssuePage[],
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
    onTurn: (detail) => this.dispatchEvent(new CustomEvent('turn', { detail })),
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

  #masthead: string = undefined as unknown as string
  get masthead(): string { return this.#masthead }
  set masthead(value: string) {
    this.#masthead = value
    this.#controller.setMasthead(value)
  }

  #issue?: string
  get issue(): string | undefined { return this.#issue }
  set issue(value: string | undefined) {
    this.#issue = value
    this.#controller.setIssue(value)
  }

  #pages: IssuePage[] = [] as IssuePage[]
  get pages(): IssuePage[] { return this.#pages }
  set pages(value: IssuePage[]) {
    this.#pages = value
    this.#controller.setPages(value)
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
    n0.setAttribute('data-slot', "hero-issue")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-issue-layout")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "hero-issue-copy")
    const n3 = document.createElement('h1')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createComment('if')
    const n5show = toggle(n5, () => {
      const n6 = document.createElement('p')
      n6.setAttribute('data-slot', "hero-issue-subheading")
      const n7 = document.createTextNode('')
      n6.append(n7)
      return { nodes: [n6], update: () => {
        n7.data = text(state.subheading)
      } }
    }, undefined)
    n2.append(n5)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "hero-issue-actions")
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
    const n14 = document.createComment('if')
    const n14show = toggle(n14, () => {
      const n15 = document.createElement('p')
      n15.setAttribute('data-slot', "hero-issue-note")
      const n16 = document.createTextNode('')
      n15.append(n16)
      return { nodes: [n15], update: () => {
        n16.data = text(state.note)
      } }
    }, undefined)
    n2.append(n14)
    n1.append(n2)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "hero-issue-stage")
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "hero-issue-book")
    n18.setAttribute('role', "group")
    const n19 = document.createComment('each')
    const n19list = keyed(n19, (l: any) => l.id, (l: any) => {
      const n20 = document.createElement('div')
      n20.setAttribute('data-slot', "hero-issue-leaf")
      const n21 = document.createElement('div')
      n21.setAttribute('data-slot', "hero-issue-page")
      n21.setAttribute('data-side', "front")
      const n22 = document.createComment('if')
      const n22show = toggle(n22, () => {
        const n23 = document.createElement('img')
        n23.setAttribute('draggable', "false")
        n23.setAttribute('decoding', "async")
        return { nodes: [n23], update: () => {
          attr(n23, 'src', l.front.image)
          attr(n23, 'alt', l.front.alt)
        } }
      }, undefined)
      n21.append(n22)
      const n24 = document.createComment('if')
      const n24show = toggle(n24, () => {
        const n25 = document.createElement('p')
        n25.setAttribute('data-slot', "hero-issue-masthead")
        const n26 = document.createTextNode('')
        n25.append(n26)
        return { nodes: [n25], update: () => {
          n26.data = text(state.masthead)
        } }
      }, undefined)
      n21.append(n24)
      const n27 = document.createElement('div')
      const n28 = document.createComment('if')
      const n28show = toggle(n28, () => {
        const n29 = document.createElement('small')
        const n30 = document.createTextNode('')
        n29.append(n30)
        return { nodes: [n29], update: () => {
          n30.data = text(l.front.kicker)
        } }
      }, undefined)
      n27.append(n28)
      const n31 = document.createComment('if')
      const n31show = toggle(n31, () => {
        const n32 = document.createElement('b')
        const n33 = document.createTextNode('')
        n32.append(n33)
        return { nodes: [n32], update: () => {
          n33.data = text(l.front.title)
        } }
      }, undefined)
      n27.append(n31)
      const n34 = document.createComment('if')
      const n34show = toggle(n34, () => {
        const n35 = document.createElement('p')
        const n36 = document.createTextNode('')
        n35.append(n36)
        return { nodes: [n35], update: () => {
          n36.data = text(l.front.text)
        } }
      }, undefined)
      n27.append(n34)
      n21.append(n27)
      n20.append(n21)
      const n37 = document.createElement('div')
      n37.setAttribute('data-slot', "hero-issue-page")
      n37.setAttribute('data-side', "back")
      const n38 = document.createComment('if')
      const n38show = toggle(n38, () => {
        const n39 = document.createElement('img')
        n39.setAttribute('draggable', "false")
        n39.setAttribute('decoding', "async")
        return { nodes: [n39], update: () => {
          attr(n39, 'src', l.back.image)
          attr(n39, 'alt', l.back.alt)
        } }
      }, undefined)
      n37.append(n38)
      const n40 = document.createComment('if')
      const n40show = toggle(n40, () => {
        const n41 = document.createElement('p')
        n41.setAttribute('data-slot', "hero-issue-masthead")
        const n42 = document.createTextNode('')
        n41.append(n42)
        return { nodes: [n41], update: () => {
          n42.data = text(state.masthead)
        } }
      }, undefined)
      n37.append(n40)
      const n43 = document.createElement('div')
      const n44 = document.createComment('if')
      const n44show = toggle(n44, () => {
        const n45 = document.createElement('small')
        const n46 = document.createTextNode('')
        n45.append(n46)
        return { nodes: [n45], update: () => {
          n46.data = text(l.back.kicker)
        } }
      }, undefined)
      n43.append(n44)
      const n47 = document.createComment('if')
      const n47show = toggle(n47, () => {
        const n48 = document.createElement('b')
        const n49 = document.createTextNode('')
        n48.append(n49)
        return { nodes: [n48], update: () => {
          n49.data = text(l.back.title)
        } }
      }, undefined)
      n43.append(n47)
      const n50 = document.createComment('if')
      const n50show = toggle(n50, () => {
        const n51 = document.createElement('p')
        const n52 = document.createTextNode('')
        n51.append(n52)
        return { nodes: [n51], update: () => {
          n52.data = text(l.back.text)
        } }
      }, undefined)
      n43.append(n50)
      n37.append(n43)
      n20.append(n37)
      const update = (next: any) => {
        l = next
        attr(n20, 'data-near', l.near ? '' : undefined)
        n20.style.setProperty('--z', text(l.z))
        attr(n21, 'data-kind', l.front.kind)
        n22show(Boolean(l.front.image))
        n24show(Boolean(l.front.kind === 'cover'))
        n28show(Boolean(l.front.kicker))
        n31show(Boolean(l.front.title))
        n34show(Boolean(l.front.text))
        attr(n37, 'data-kind', l.back.kind)
        n38show(Boolean(l.back.image))
        n40show(Boolean(l.back.kind === 'cover'))
        n44show(Boolean(l.back.kicker))
        n47show(Boolean(l.back.title))
        n50show(Boolean(l.back.text))
      }
      update(l)
      return { node: n20, update }
    })
    n18.append(n19)
    n17.append(n18)
    const n53 = document.createElement('div')
    n53.setAttribute('data-slot', "hero-issue-controls")
    const n54 = document.createElement('button')
    n54.setAttribute('type', "button")
    n54.setAttribute('data-slot', "button")
    n54.setAttribute('data-variant', "outline")
    n54.setAttribute('data-size', "sm")
    n54.addEventListener('click', () => controller.prev())
    const n55 = document.createTextNode("Back")
    n54.append(n55)
    n53.append(n54)
    const n56 = document.createElement('span')
    n56.setAttribute('role', "status")
    const n57 = document.createTextNode('')
    n56.append(n57)
    n53.append(n56)
    const n58 = document.createElement('button')
    n58.setAttribute('type', "button")
    n58.setAttribute('data-slot', "button")
    n58.setAttribute('data-variant', "outline")
    n58.setAttribute('data-size', "sm")
    n58.addEventListener('click', () => controller.next())
    const n59 = document.createTextNode("Turn the page")
    n58.append(n59)
    n53.append(n58)
    n17.append(n53)
    n1.append(n17)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.heading)
      n5show(Boolean(state.subheading))
      n10.data = text(state.primary)
      n11show(Boolean(state.secondary))
      n14show(Boolean(state.note))
      attr(n18, 'aria-label', state.issue || state.masthead)
      attr(n18, 'data-side', state.side)
      n19list(state.leaves)
      n54.toggleAttribute('disabled', Boolean(state.first))
      n57.data = text(state.where)
      n58.toggleAttribute('disabled', Boolean(state.last))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-issue', controller: controller, agent: {'actions':{'next':'Turn to the next pages.','prev':'Turn back.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroIssue(tag = 'us-hero-issue') {
  if (!customElements.get(tag)) customElements.define(tag, HeroIssueElement)
}
