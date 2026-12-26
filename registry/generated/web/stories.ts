// Generated from registry/stories/stories.spec.mjs: edit the spec, then run `pnpm generate`.
// Pictures that move on by themselves, with a bar for each: tap a side to step, hold to stop the clock, swipe down to put them away.
// <us-stories>: set `items`, `index`, `seconds`, `author`, `avatar`, `time` as properties, listen for "change", "close", "end" (the event's detail).
import { createStories, type Story } from '@uispace/core/stories'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class StoriesElement extends HTMLElement {

  #controller = createStories({
    items: [] as Story[],
    index: undefined,
    seconds: undefined,
    author: undefined,
    avatar: undefined,
    time: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
    onClose: (detail) => this.dispatchEvent(new CustomEvent('close', { detail })),
    onEnd: (detail) => this.dispatchEvent(new CustomEvent('end', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: Story[] = [] as Story[]
  get items(): Story[] { return this.#items }
  set items(value: Story[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #index?: number
  get index(): number | undefined { return this.#index }
  set index(value: number | undefined) {
    this.#index = value
    this.#controller.setIndex(value)
  }

  #seconds?: number
  get seconds(): number | undefined { return this.#seconds }
  set seconds(value: number | undefined) {
    this.#seconds = value
    this.#controller.setSeconds(value)
  }

  #author?: string
  get author(): string | undefined { return this.#author }
  set author(value: string | undefined) {
    this.#author = value
    this.#controller.setAuthor(value)
  }

  #avatar?: string
  get avatar(): string | undefined { return this.#avatar }
  set avatar(value: string | undefined) {
    this.#avatar = value
    this.#controller.setAvatar(value)
  }

  #time?: string
  get time(): string | undefined { return this.#time }
  set time(value: string | undefined) {
    this.#time = value
    this.#controller.setTime(value)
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
    n0.setAttribute('data-slot', "stories")
    n0.setAttribute('tabindex', "0")
    n0.setAttribute('role', "group")
    n0.setAttribute('aria-roledescription', "carousel")
    n0.setAttribute('aria-label', "Stories")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "stories-stage")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (x: any) => x.id, (x: any) => {
      const n3 = document.createElement('figure')
      n3.setAttribute('data-slot', "stories-item")
      const n4 = document.createComment('if')
      const n4show = toggle(n4, () => {
        const n5 = document.createElement('img')
        n5.setAttribute('draggable', "false")
        n5.setAttribute('decoding', "async")
        return { nodes: [n5], update: () => {
          attr(n5, 'src', x.image)
          attr(n5, 'alt', x.alt)
        } }
      }, undefined)
      n3.append(n4)
      const update = (next: any) => {
        x = next
        attr(n3, 'data-on', x.on ? '' : undefined)
        attr(n3, 'aria-hidden', x.on ? undefined : 'true')
        n4show(Boolean(x.near))
      }
      update(x)
      return { node: n3, update }
    })
    n1.append(n2)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "stories-bars")
    n6.setAttribute('aria-hidden', "true")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (b: any) => b.id, (b: any) => {
      const n8 = document.createElement('span')
      const n9 = document.createElement('i')
      n8.append(n9)
      const update = (next: any) => {
        b = next
        attr(n8, 'data-state', b.on ? 'on' : b.seen ? 'seen' : 'next')
      }
      update(b)
      return { node: n8, update }
    })
    n6.append(n7)
    n1.append(n6)
    const n10 = document.createElement('header')
    n10.setAttribute('data-slot', "stories-head")
    const n11 = document.createComment('if')
    const n11show = toggle(n11, () => {
      const n12 = document.createElement('img')
      n12.setAttribute('alt', "")
      n12.setAttribute('width', "32")
      n12.setAttribute('height', "32")
      n12.setAttribute('decoding', "async")
      return { nodes: [n12], update: () => {
        attr(n12, 'src', state.avatar)
      } }
    }, undefined)
    n10.append(n11)
    const n13 = document.createElement('span')
    const n14 = document.createElement('b')
    const n15 = document.createTextNode('')
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('small')
    const n17 = document.createTextNode('')
    n16.append(n17)
    n13.append(n16)
    n10.append(n13)
    const n18 = document.createElement('button')
    n18.setAttribute('type', "button")
    n18.setAttribute('data-slot', "stories-pause")
    n18.addEventListener('click', () => controller.pause())
    n10.append(n18)
    const n19 = document.createElement('button')
    n19.setAttribute('type', "button")
    n19.setAttribute('data-slot', "stories-close")
    n19.setAttribute('aria-label', "Close")
    n19.addEventListener('click', () => controller.close())
    n10.append(n19)
    n1.append(n10)
    const n20 = document.createElement('div')
    n20.setAttribute('data-slot', "stories-words")
    n20.setAttribute('aria-live', "polite")
    const n21 = document.createElement('span')
    n21.setAttribute('data-slot', "sr-only")
    const n22 = document.createTextNode('')
    n21.append(n22)
    n20.append(n21)
    const n23 = document.createComment('if')
    const n23show = toggle(n23, () => {
      const n24 = document.createElement('b')
      const n25 = document.createTextNode('')
      n24.append(n25)
      return { nodes: [n24], update: () => {
        n25.data = text(state.title)
      } }
    }, undefined)
    n20.append(n23)
    const n26 = document.createComment('if')
    const n26show = toggle(n26, () => {
      const n27 = document.createElement('p')
      const n28 = document.createTextNode('')
      n27.append(n28)
      return { nodes: [n27], update: () => {
        n28.data = text(state.text)
      } }
    }, undefined)
    n20.append(n26)
    n1.append(n20)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-paused', state.paused ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2list(state.items)
      n7list(state.items)
      n11show(Boolean(state.avatar))
      n15.data = text(state.author)
      n17.data = text(state.time)
      attr(n18, 'aria-label', state.paused ? 'Play' : 'Pause')
      n22.data = text(state.label)
      n23show(Boolean(state.title))
      n26show(Boolean(state.text))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'stories', controller: controller, agent: {'actions':{'go':'Show a story: pass its index.','pause':'Pause, or play on.','close':'Put the stories away.'}} })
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

export function defineStories(tag = 'us-stories') {
  if (!customElements.get(tag)) customElements.define(tag, StoriesElement)
}
