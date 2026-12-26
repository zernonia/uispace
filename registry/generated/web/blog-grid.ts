// Generated from registry/blog-grid/blog-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// Blog posts in a grid with category chips: choosing one lets the other posts go and the rest settle in.
// <us-blog-grid>: set `title`, `subtitle`, `posts`, `all` as properties, listen for "open" (the event's detail).
import { createBlogGrid, type Post } from '@uispace/core/blocks/blog-grid'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class BlogGridElement extends HTMLElement {

  #controller = createBlogGrid({
    title: undefined as unknown as string,
    subtitle: undefined,
    posts: [] as Post[],
    all: undefined,
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #posts: Post[] = [] as Post[]
  get posts(): Post[] { return this.#posts }
  set posts(value: Post[]) {
    this.#posts = value
    this.#controller.setPosts(value)
  }

  #all?: string
  get all(): string | undefined { return this.#all }
  set all(value: string | undefined) {
    this.#all = value
    this.#controller.setAll(value)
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
    n0.setAttribute('data-slot', "blog-grid")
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
    n6.setAttribute('data-slot', "blog-grid-chips")
    n6.setAttribute('role', "group")
    n6.setAttribute('aria-label', "Categories")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (c: any) => c.id, (c: any) => {
      const n8 = document.createElement('button')
      n8.setAttribute('type', "button")
      n8.setAttribute('data-slot', "blog-grid-chip")
      n8.addEventListener('click', () => controller.filter(c.id))
      const n9 = document.createTextNode('')
      n8.append(n9)
      const update = (next: any) => {
        c = next
        attr(n8, 'aria-pressed', c.on ? 'true' : 'false')
        n9.data = text(c.label)
      }
      update(c)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const n10 = document.createElement('ul')
    n10.setAttribute('data-slot', "blog-grid-list")
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (p: any) => p.id, (p: any) => {
      const n12 = document.createElement('li')
      n12.setAttribute('data-slot', "blog-grid-card")
      const n13 = document.createElement('div')
      n13.setAttribute('data-slot', "blog-grid-cover")
      n13.setAttribute('aria-hidden', "true")
      const n14 = document.createComment('if')
      const n14show = toggle(n14, () => {
        const n15 = document.createElement('img')
        n15.setAttribute('data-slot', "blog-grid-image")
        n15.setAttribute('alt', "")
        n15.setAttribute('draggable', "false")
        n15.setAttribute('decoding', "async")
        return { nodes: [n15], update: () => {
          attr(n15, 'src', p.image)
        } }
      }, undefined)
      n13.append(n14)
      const n16 = document.createElement('span')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n13.append(n16)
      n12.append(n13)
      const n18 = document.createElement('div')
      n18.setAttribute('data-slot', "blog-grid-body")
      const n19 = document.createElement('p')
      n19.setAttribute('data-slot', "blog-grid-meta")
      const n20 = document.createTextNode('')
      n19.append(n20)
      const n21 = document.createTextNode(" · ")
      n19.append(n21)
      const n22 = document.createTextNode('')
      n19.append(n22)
      n18.append(n19)
      const n23 = document.createElement('h3')
      const n24 = document.createElement('button')
      n24.setAttribute('type', "button")
      n24.setAttribute('data-slot', "blog-grid-link")
      n24.addEventListener('click', () => controller.open(p.id))
      const n25 = document.createTextNode('')
      n24.append(n25)
      n23.append(n24)
      n18.append(n23)
      const n26 = document.createElement('p')
      n26.setAttribute('data-slot', "blog-grid-excerpt")
      const n27 = document.createTextNode('')
      n26.append(n27)
      n18.append(n26)
      const n28 = document.createElement('p')
      n28.setAttribute('data-slot', "blog-grid-author")
      const n29 = document.createTextNode("By ")
      n28.append(n29)
      const n30 = document.createTextNode('')
      n28.append(n30)
      n18.append(n28)
      n12.append(n18)
      const update = (next: any) => {
        p = next
        n12.style.setProperty('--i', text(p.index))
        n12.style.setProperty('--hue', text(p.hue))
        n14show(Boolean(p.image))
        n17.data = text(p.category)
        n20.data = text(p.when)
        n22.data = text(p.read)
        n25.data = text(p.title)
        n27.data = text(p.excerpt)
        n30.data = text(p.author)
      }
      update(p)
      return { node: n12, update }
    })
    n10.append(n11)
    n0.append(n10)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n7list(state.chips)
      n11list(state.cards)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'blog-grid', controller: controller, agent: {'actions':{'filter':'Show one category: pass its name as on the chip.','open':'Open a post: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineBlogGrid(tag = 'us-blog-grid') {
  if (!customElements.get(tag)) customElements.define(tag, BlogGridElement)
}
