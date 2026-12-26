// Generated from registry/hero-game/hero-game.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a game in it: tap numbers until they make ten, fill the ten-frame and earn a star.
// <us-hero-game>: set `heading`, `subheading`, `primary`, `secondary`, `note`, `goal`, `rounds`, `cheers`, `prompt`, `over` as properties, listen for "action", "win" (the event's detail).
import { createHeroGame } from '@uispace/core/blocks/hero-game'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeroGameElement extends HTMLElement {

  #controller = createHeroGame({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    secondary: undefined,
    note: undefined,
    goal: undefined,
    rounds: [] as number[][],
    cheers: undefined,
    prompt: undefined,
    over: undefined,
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
    onWin: (detail) => this.dispatchEvent(new CustomEvent('win', { detail })),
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

  #goal?: number
  get goal(): number | undefined { return this.#goal }
  set goal(value: number | undefined) {
    this.#goal = value
    this.#controller.setGoal(value)
  }

  #rounds: number[][] = [] as number[][]
  get rounds(): number[][] { return this.#rounds }
  set rounds(value: number[][]) {
    this.#rounds = value
    this.#controller.setRounds(value)
  }

  #cheers?: string[]
  get cheers(): string[] | undefined { return this.#cheers }
  set cheers(value: string[] | undefined) {
    this.#cheers = value
    this.#controller.setCheers(value)
  }

  #prompt?: string
  get prompt(): string | undefined { return this.#prompt }
  set prompt(value: string | undefined) {
    this.#prompt = value
    this.#controller.setPrompt(value)
  }

  #over?: string
  get over(): string | undefined { return this.#over }
  set over(value: string | undefined) {
    this.#over = value
    this.#controller.setOver(value)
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
    n0.setAttribute('data-slot', "hero-game")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-game-layout")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "hero-game-copy")
    const n3 = document.createElement('h1')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createComment('if')
    const n5show = toggle(n5, () => {
      const n6 = document.createElement('p')
      n6.setAttribute('data-slot', "hero-game-subheading")
      const n7 = document.createTextNode('')
      n6.append(n7)
      return { nodes: [n6], update: () => {
        n7.data = text(state.subheading)
      } }
    }, undefined)
    n2.append(n5)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "hero-game-actions")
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
      n15.setAttribute('data-slot', "hero-game-note")
      const n16 = document.createTextNode('')
      n15.append(n16)
      return { nodes: [n15], update: () => {
        n16.data = text(state.note)
      } }
    }, undefined)
    n2.append(n14)
    n1.append(n2)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "hero-game-board")
    const n18 = document.createElement('header')
    const n19 = document.createElement('h2')
    const n20 = document.createTextNode('')
    n19.append(n20)
    n18.append(n19)
    const n21 = document.createElement('p')
    n21.setAttribute('data-slot', "hero-game-stars")
    const n22 = document.createElement('i')
    n22.setAttribute('aria-hidden', "true")
    const n23 = document.createTextNode("★")
    n22.append(n23)
    n21.append(n22)
    const n24 = document.createTextNode('')
    n21.append(n24)
    n18.append(n21)
    n17.append(n18)
    const n25 = document.createElement('div')
    n25.setAttribute('data-slot', "hero-game-frame")
    n25.setAttribute('aria-hidden', "true")
    const n26 = document.createComment('each')
    const n26list = keyed(n26, (c: any) => c.id, (c: any) => {
      const n27 = document.createElement('span')
      const update = (next: any) => {
        c = next
        attr(n27, 'data-c', c.c)
        attr(n27, 'data-on', c.on ? '' : undefined)
      }
      update(c)
      return { node: n27, update }
    })
    n25.append(n26)
    n17.append(n25)
    const n28 = document.createElement('div')
    n28.setAttribute('data-slot', "hero-game-numbers")
    n28.setAttribute('role', "group")
    const n29 = document.createComment('each')
    const n29list = keyed(n29, (n: any) => n.id, (n: any) => {
      const n30 = document.createElement('button')
      n30.setAttribute('type', "button")
      n30.addEventListener('click', () => controller.tap(n.i))
      const n31 = document.createTextNode('')
      n30.append(n31)
      const update = (next: any) => {
        n = next
        attr(n30, 'data-c', n.c)
        attr(n30, 'aria-pressed', n.on ? 'true' : 'false')
        n30.style.setProperty('--i', text(n.i))
        n31.data = text(n.n)
      }
      update(n)
      return { node: n30, update }
    })
    n28.append(n29)
    n17.append(n28)
    const n32 = document.createElement('p')
    n32.setAttribute('data-slot', "hero-game-message")
    n32.setAttribute('role', "status")
    const n33 = document.createTextNode('')
    n32.append(n33)
    n17.append(n32)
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
      attr(n17, 'data-won', state.won ? '' : undefined)
      n20.data = text(state.prompt)
      n24.data = text(state.starsLabel)
      n26list(state.cells)
      attr(n28, 'aria-label', state.prompt)
      n29list(state.numbers)
      n33.data = text(state.message)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-game', controller: controller, agent: {'actions':{'tap':'Put a number in or take it out: pass its position, from 0.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroGame(tag = 'us-hero-game') {
  if (!customElements.get(tag)) customElements.define(tag, HeroGameElement)
}
