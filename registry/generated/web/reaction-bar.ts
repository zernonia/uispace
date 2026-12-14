// Generated from registry/reaction-bar/reaction-bar.spec.mjs: edit the spec, then run `pnpm generate`.
// Emoji reactions: pills with counts that pop when you add yours, and a picker that springs open to add a new one.
// <us-reaction-bar>: set `reactions`, `palette` as properties, listen for "react" (the event's detail).
import { createReactionBar, type Reaction } from '@uispace/core/reaction-bar'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class ReactionBarElement extends HTMLElement {

  #given?: Node[]
  #controller = createReactionBar({
    reactions: [] as Reaction[],
    palette: undefined,
    onReact: (detail) => this.dispatchEvent(new CustomEvent('react', { detail })),
  })
  #unsubscribe?: () => void

  #reactions: Reaction[] = [] as Reaction[]
  get reactions(): Reaction[] { return this.#reactions }
  set reactions(value: Reaction[]) {
    this.#reactions = value
    this.#controller.setReactions(value)
  }

  #palette?: { emoji: string; label: string }[]
  get palette(): { emoji: string; label: string }[] | undefined { return this.#palette }
  set palette(value: { emoji: string; label: string }[] | undefined) {
    this.#palette = value
    this.#controller.setPalette(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "reaction-bar")
    n0.setAttribute('role', "group")
    n0.setAttribute('aria-label', "Reactions")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (r: any) => r.emoji, (r: any) => {
      const n2 = document.createElement('button')
      n2.setAttribute('type', "button")
      n2.setAttribute('data-slot', "reaction-bar-pill")
      n2.addEventListener('click', () => controller.toggle(r.emoji))
      const n3 = document.createElement('span')
      n3.setAttribute('aria-hidden', "true")
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('b')
      n5.setAttribute('aria-hidden', "true")
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      const update = (next: any) => {
        r = next
        attr(n2, 'aria-pressed', r.on ? 'true' : 'false')
        attr(n2, 'aria-label', r.aria)
        attr(n2, 'data-bump', r.bump ? '' : undefined)
        n4.data = text(r.emoji)
        n6.data = text(r.count)
      }
      update(r)
      return { node: n2, update }
    })
    n0.append(n1)
    const n7 = document.createElement('span')
    n7.setAttribute('data-slot', "reaction-bar-add")
    const n8 = document.createElement('button')
    n8.setAttribute('type', "button")
    n8.setAttribute('data-slot', "reaction-bar-more")
    n8.setAttribute('aria-label', "Add a reaction")
    n8.addEventListener('click', () => controller.picker())
    const n9 = document.createTextNode("+")
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "reaction-bar-picker")
      n11.setAttribute('role', "group")
      n11.setAttribute('aria-label', "Pick a reaction")
      const n12 = document.createComment('each')
      const n12list = keyed(n12, (x: any) => x.emoji, (x: any) => {
        const n13 = document.createElement('button')
        n13.setAttribute('type', "button")
        n13.addEventListener('click', () => controller.pick(x.emoji, x.label))
        const n14 = document.createTextNode('')
        n13.append(n14)
        const update = (next: any) => {
          x = next
          attr(n13, 'aria-label', x.label)
          n13.style.setProperty('--i', text(x.i))
          n14.data = text(x.emoji)
        }
        update(x)
        return { node: n13, update }
      })
      n11.append(n12)
      return { nodes: [n11], update: () => {
        n12list(state.palette)
      } }
    }, undefined)
    n7.append(n10)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      n1list(state.pills)
      attr(n8, 'aria-expanded', state.open ? 'true' : 'false')
      n10show(Boolean(state.open))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'reaction-bar', controller: controller, agent: {'actions':{'toggle':'Add your reaction, or take it back: pass the emoji.','pick':'Add a new reaction: pass the emoji and its name.','picker':'Open the emoji picker, or close it.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineReactionBar(tag = 'us-reaction-bar') {
  if (!customElements.get(tag)) customElements.define(tag, ReactionBarElement)
}
