// Generated from registry/blog-featured/blog-featured.spec.mjs: edit the spec, then run `pnpm generate`.
// A blog front page: one post featured large beside the next few; choosing a side post brings it to the front with a cross-fade.
// <uv-blog-featured>: set `heading`, `subheading`, `posts` as properties, listen for "open" (the event's detail).
import { createBlogFeatured, type FeaturedPost } from '@uiverse/core/blocks/blog-featured'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class BlogFeaturedElement extends HTMLElement {

  #given?: Node[]
  #controller = createBlogFeatured({
    heading: undefined as unknown as string,
    subheading: undefined,
    posts: [] as FeaturedPost[],
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
  })
  #unsubscribe?: () => void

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

  #posts: FeaturedPost[] = [] as FeaturedPost[]
  get posts(): FeaturedPost[] { return this.#posts }
  set posts(value: FeaturedPost[]) {
    this.#posts = value
    this.#controller.setPosts(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "blog-featured")
    n0.setAttribute('data-block', "")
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
    n6.setAttribute('data-slot', "blog-featured-grid")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (p: any) => p.id, (p: any) => {
      const n8 = document.createElement('article')
      n8.setAttribute('data-slot', "blog-featured-lead")
      const n9 = document.createElement('div')
      n9.setAttribute('data-slot', "blog-featured-cover")
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createElement('i')
      n9.append(n10)
      const n11 = document.createElement('i')
      n9.append(n11)
      const n12 = document.createElement('span')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n9.append(n12)
      n8.append(n9)
      const n14 = document.createElement('p')
      n14.setAttribute('data-slot', "blog-featured-meta")
      const n15 = document.createTextNode('')
      n14.append(n15)
      const n16 = document.createTextNode(" · ")
      n14.append(n16)
      const n17 = document.createTextNode('')
      n14.append(n17)
      const n18 = document.createTextNode(" · ")
      n14.append(n18)
      const n19 = document.createTextNode('')
      n14.append(n19)
      n8.append(n14)
      const n20 = document.createElement('h3')
      const n21 = document.createElement('button')
      n21.setAttribute('type', "button")
      n21.setAttribute('data-slot', "blog-featured-link")
      n21.addEventListener('click', () => controller.open(p.id))
      const n22 = document.createTextNode('')
      n21.append(n22)
      n20.append(n21)
      n8.append(n20)
      const n23 = document.createElement('p')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n8.append(n23)
      const n25 = document.createElement('p')
      n25.setAttribute('data-slot', "blog-featured-author")
      const n26 = document.createElement('span')
      n26.setAttribute('aria-hidden', "true")
      const n27 = document.createTextNode('')
      n26.append(n27)
      n25.append(n26)
      const n28 = document.createTextNode('')
      n25.append(n28)
      n8.append(n25)
      const update = (next: any) => {
        p = next
        n8.style.setProperty('--hue', text(p.hue))
        n13.data = text(p.category)
        n15.data = text(p.category)
        n17.data = text(p.date)
        n19.data = text(p.read)
        n22.data = text(p.title)
        n24.data = text(p.excerpt)
        n27.data = text(p.initials)
        n28.data = text(p.author)
      }
      update(p)
      return { node: n8, update }
    })
    n6.append(n7)
    const n29 = document.createElement('ul')
    n29.setAttribute('data-slot', "blog-featured-side")
    const n30 = document.createComment('each')
    const n30list = keyed(n30, (p: any) => p.id, (p: any) => {
      const n31 = document.createElement('li')
      const n32 = document.createElement('button')
      n32.setAttribute('type', "button")
      n32.setAttribute('data-slot', "blog-featured-item")
      n32.addEventListener('click', () => controller.feature(p.id))
      const n33 = document.createElement('span')
      n33.setAttribute('data-slot', "blog-featured-thumb")
      n33.setAttribute('aria-hidden', "true")
      n32.append(n33)
      const n34 = document.createElement('span')
      const n35 = document.createElement('small')
      const n36 = document.createTextNode('')
      n35.append(n36)
      const n37 = document.createTextNode(" · ")
      n35.append(n37)
      const n38 = document.createTextNode('')
      n35.append(n38)
      n34.append(n35)
      const n39 = document.createElement('b')
      const n40 = document.createTextNode('')
      n39.append(n40)
      n34.append(n39)
      n32.append(n34)
      n31.append(n32)
      const update = (next: any) => {
        p = next
        n31.style.setProperty('--hue', text(p.hue))
        n31.style.setProperty('--i', text(p.i))
        n36.data = text(p.category)
        n38.data = text(p.read)
        n40.data = text(p.title)
      }
      update(p)
      return { node: n31, update }
    })
    n29.append(n30)
    n6.append(n29)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      n3.data = text(state.heading)
      n5.data = text(state.subheading)
      n7list(state.lead)
      n30list(state.side)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineBlogFeatured(tag = 'uv-blog-featured') {
  if (!customElements.get(tag)) customElements.define(tag, BlogFeaturedElement)
}
