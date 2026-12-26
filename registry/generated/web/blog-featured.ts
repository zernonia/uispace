// Generated from registry/blog-featured/blog-featured.spec.mjs: edit the spec, then run `pnpm generate`.
// A blog front page: one post featured large beside the next few; choosing a side post brings it to the front with a cross-fade.
// <us-blog-featured>: set `heading`, `subheading`, `posts` as properties, listen for "open" (the event's detail).
import { createBlogFeatured, type FeaturedPost } from '@uispace/core/blocks/blog-featured'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class BlogFeaturedElement extends HTMLElement {

  #controller = createBlogFeatured({
    heading: undefined as unknown as string,
    subheading: undefined,
    posts: [] as FeaturedPost[],
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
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

  #posts: FeaturedPost[] = [] as FeaturedPost[]
  get posts(): FeaturedPost[] { return this.#posts }
  set posts(value: FeaturedPost[]) {
    this.#posts = value
    this.#controller.setPosts(value)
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
    n0.setAttribute('data-slot', "blog-featured")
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
    n6.setAttribute('data-slot', "blog-featured-grid")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (p: any) => p.id, (p: any) => {
      const n8 = document.createElement('article')
      n8.setAttribute('data-slot', "blog-featured-lead")
      const n9 = document.createElement('div')
      n9.setAttribute('data-slot', "blog-featured-cover")
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createComment('if')
      const n10show = toggle(n10, () => {
        const n11 = document.createElement('img')
        n11.setAttribute('data-slot', "blog-featured-image")
        n11.setAttribute('alt', "")
        n11.setAttribute('draggable', "false")
        n11.setAttribute('decoding', "async")
        return { nodes: [n11], update: () => {
          attr(n11, 'src', p.image)
        } }
      }, undefined)
      n9.append(n10)
      const n12 = document.createElement('i')
      n9.append(n12)
      const n13 = document.createElement('i')
      n9.append(n13)
      const n14 = document.createElement('span')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n9.append(n14)
      n8.append(n9)
      const n16 = document.createElement('p')
      n16.setAttribute('data-slot', "blog-featured-meta")
      const n17 = document.createTextNode('')
      n16.append(n17)
      const n18 = document.createTextNode(" · ")
      n16.append(n18)
      const n19 = document.createTextNode('')
      n16.append(n19)
      const n20 = document.createTextNode(" · ")
      n16.append(n20)
      const n21 = document.createTextNode('')
      n16.append(n21)
      n8.append(n16)
      const n22 = document.createElement('h3')
      const n23 = document.createElement('button')
      n23.setAttribute('type', "button")
      n23.setAttribute('data-slot', "blog-featured-link")
      n23.addEventListener('click', () => controller.open(p.id))
      const n24 = document.createTextNode('')
      n23.append(n24)
      n22.append(n23)
      n8.append(n22)
      const n25 = document.createElement('p')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n8.append(n25)
      const n27 = document.createElement('p')
      n27.setAttribute('data-slot', "blog-featured-author")
      const n28 = document.createElement('span')
      n28.setAttribute('aria-hidden', "true")
      const n29 = document.createComment('if')
      const n29show = toggle(n29, () => {
        const n30 = document.createElement('img')
        n30.setAttribute('data-slot', "blog-featured-avatar")
        n30.setAttribute('alt', "")
        n30.setAttribute('draggable', "false")
        n30.setAttribute('decoding', "async")
        return { nodes: [n30], update: () => {
          attr(n30, 'src', p.avatar)
        } }
      }, undefined)
      n28.append(n29)
      const n31 = document.createTextNode('')
      n28.append(n31)
      n27.append(n28)
      const n32 = document.createTextNode('')
      n27.append(n32)
      n8.append(n27)
      const update = (next: any) => {
        p = next
        n8.style.setProperty('--hue', text(p.hue))
        n10show(Boolean(p.image))
        n15.data = text(p.category)
        n17.data = text(p.category)
        n19.data = text(p.date)
        n21.data = text(p.read)
        n24.data = text(p.title)
        n26.data = text(p.excerpt)
        n29show(Boolean(p.avatar))
        n31.data = text(p.initials)
        n32.data = text(p.author)
      }
      update(p)
      return { node: n8, update }
    })
    n6.append(n7)
    const n33 = document.createElement('ul')
    n33.setAttribute('data-slot', "blog-featured-side")
    const n34 = document.createComment('each')
    const n34list = keyed(n34, (p: any) => p.id, (p: any) => {
      const n35 = document.createElement('li')
      const n36 = document.createElement('button')
      n36.setAttribute('type', "button")
      n36.setAttribute('data-slot', "blog-featured-item")
      n36.addEventListener('click', () => controller.feature(p.id))
      const n37 = document.createElement('span')
      n37.setAttribute('data-slot', "blog-featured-thumb")
      n37.setAttribute('aria-hidden', "true")
      const n38 = document.createComment('if')
      const n38show = toggle(n38, () => {
        const n39 = document.createElement('img')
        n39.setAttribute('data-slot', "blog-featured-image")
        n39.setAttribute('alt', "")
        n39.setAttribute('draggable', "false")
        n39.setAttribute('decoding', "async")
        return { nodes: [n39], update: () => {
          attr(n39, 'src', p.image)
        } }
      }, undefined)
      n37.append(n38)
      n36.append(n37)
      const n40 = document.createElement('span')
      const n41 = document.createElement('small')
      const n42 = document.createTextNode('')
      n41.append(n42)
      const n43 = document.createTextNode(" · ")
      n41.append(n43)
      const n44 = document.createTextNode('')
      n41.append(n44)
      n40.append(n41)
      const n45 = document.createElement('b')
      const n46 = document.createTextNode('')
      n45.append(n46)
      n40.append(n45)
      n36.append(n40)
      n35.append(n36)
      const update = (next: any) => {
        p = next
        n35.style.setProperty('--hue', text(p.hue))
        n35.style.setProperty('--i', text(p.i))
        n38show(Boolean(p.image))
        n42.data = text(p.category)
        n44.data = text(p.read)
        n46.data = text(p.title)
      }
      update(p)
      return { node: n35, update }
    })
    n33.append(n34)
    n6.append(n33)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5.data = text(state.subheading)
      n7list(state.lead)
      n34list(state.side)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'blog-featured', controller: controller, agent: {'actions':{'feature':'Bring a side post to the front: pass its id.','open':'Open a post: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineBlogFeatured(tag = 'us-blog-featured') {
  if (!customElements.get(tag)) customElements.define(tag, BlogFeaturedElement)
}
