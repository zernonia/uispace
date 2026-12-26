// Generated from registry/social-post/social-post.spec.mjs: edit the spec, then run `pnpm generate`.
// A social post: author, text and image, reactions, a link to copy, Follow, and the comments under it.
// <us-social-post>: set `heading`, `subheading`, `author`, `avatar`, `byline`, `time`, `text`, `image`, `reactions`, `comments`, `link` as properties, listen for "follow" (the event's detail).
import { createSocialPost, type Reaction, type ThreadComment } from '@uispace/core/blocks/social-post'
import { attr, text, toggle } from '@uispace/web/render'
import { defineReactionBar } from './reaction-bar'
import { defineClipboard } from './clipboard'
import { defineCommentThread } from './comment-thread'

export class SocialPostElement extends HTMLElement {

  #controller = createSocialPost({
    heading: undefined,
    subheading: undefined,
    author: undefined as unknown as string,
    avatar: undefined,
    byline: undefined,
    time: undefined as unknown as string,
    text: undefined as unknown as string,
    image: undefined,
    reactions: [] as Reaction[],
    comments: [] as ThreadComment[],
    link: undefined,
    onFollow: (detail) => this.dispatchEvent(new CustomEvent('follow', { detail })),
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

  #author: string = undefined as unknown as string
  get author(): string { return this.#author }
  set author(value: string) {
    this.#author = value
    this.#controller.setAuthor(value)
  }

  #avatar?: string
  get avatar(): string | undefined { return this.#avatar }
  set avatar(value: string | undefined) {
    this.#avatar = value
    this.#controller.setAvatar(value)
  }

  #byline?: string
  get byline(): string | undefined { return this.#byline }
  set byline(value: string | undefined) {
    this.#byline = value
    this.#controller.setByline(value)
  }

  #time: string = undefined as unknown as string
  get time(): string { return this.#time }
  set time(value: string) {
    this.#time = value
    this.#controller.setTime(value)
  }

  #text: string = undefined as unknown as string
  get text(): string { return this.#text }
  set text(value: string) {
    this.#text = value
    this.#controller.setText(value)
  }

  #image?: string
  get image(): string | undefined { return this.#image }
  set image(value: string | undefined) {
    this.#image = value
    this.#controller.setImage(value)
  }

  #reactions: Reaction[] = [] as Reaction[]
  get reactions(): Reaction[] { return this.#reactions }
  set reactions(value: Reaction[]) {
    this.#reactions = value
    this.#controller.setReactions(value)
  }

  #comments: ThreadComment[] = [] as ThreadComment[]
  get comments(): ThreadComment[] { return this.#comments }
  set comments(value: ThreadComment[]) {
    this.#comments = value
    this.#controller.setComments(value)
  }

  #link?: string
  get link(): string | undefined { return this.#link }
  set link(value: string | undefined) {
    this.#link = value
    this.#controller.setLink(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineReactionBar()
    defineClipboard()
    defineCommentThread()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "social-post")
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
    const n7 = document.createElement('article')
    n7.setAttribute('data-slot', "social-post-card")
    const n8 = document.createElement('header')
    const n9 = document.createElement('span')
    n9.setAttribute('data-slot', "social-post-avatar")
    n9.setAttribute('aria-hidden', "true")
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('img')
      n11.setAttribute('alt', "")
      n11.setAttribute('decoding', "async")
      return { nodes: [n11], update: () => {
        attr(n11, 'src', state.avatar)
      } }
    }, undefined)
    n9.append(n10)
    const n12 = document.createTextNode('')
    n9.append(n12)
    n8.append(n9)
    const n13 = document.createElement('div')
    const n14 = document.createElement('b')
    const n15 = document.createTextNode('')
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('small')
    const n17 = document.createTextNode('')
    n16.append(n17)
    const n18 = document.createTextNode(" · ")
    n16.append(n18)
    const n19 = document.createTextNode('')
    n16.append(n19)
    n13.append(n16)
    n8.append(n13)
    const n20 = document.createElement('button')
    n20.setAttribute('type', "button")
    n20.setAttribute('data-slot', "button")
    n20.setAttribute('data-variant', "outline")
    n20.addEventListener('click', () => controller.follow())
    const n21 = document.createTextNode('')
    n20.append(n21)
    n8.append(n20)
    n7.append(n8)
    const n22 = document.createElement('p')
    n22.setAttribute('data-slot', "social-post-text")
    const n23 = document.createTextNode('')
    n22.append(n23)
    n7.append(n22)
    const n24 = document.createComment('if')
    const n24show = toggle(n24, () => {
      const n25 = document.createElement('img')
      n25.setAttribute('data-slot', "social-post-image")
      n25.setAttribute('alt', "")
      n25.setAttribute('decoding', "async")
      return { nodes: [n25], update: () => {
        attr(n25, 'src', state.image)
      } }
    }, undefined)
    n7.append(n24)
    const n26 = document.createElement('footer')
    const n27 = document.createElement('us-reaction-bar') as any
    n26.append(n27)
    const n28 = document.createElement('us-clipboard') as any
    n26.append(n28)
    n7.append(n26)
    const n29 = document.createElement('p')
    n29.setAttribute('data-slot', "block-note")
    const n30 = document.createTextNode('')
    n29.append(n30)
    n7.append(n29)
    const n31 = document.createElement('us-comment-thread') as any
    n7.append(n31)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n10show(Boolean(state.avatar))
      n12.data = text(state.initials)
      n15.data = text(state.author)
      n17.data = text(state.byline)
      n19.data = text(state.time)
      attr(n20, 'aria-pressed', state.following ? 'true' : 'false')
      n21.data = text(state.followLabel)
      n23.data = text(state.text)
      n24show(Boolean(state.image))
      if (n27.reactions !== (state.reactions)) n27.reactions = state.reactions
      if (n28.value !== (state.link)) n28.value = state.link
      n30.data = text(state.commentsText)
      if (n31.comments !== (state.comments)) n31.comments = state.comments
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'social-post', controller: controller, agent: {'actions':{'follow':'Follow the author, or unfollow.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSocialPost(tag = 'us-social-post') {
  if (!customElements.get(tag)) customElements.define(tag, SocialPostElement)
}
