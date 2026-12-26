// Generated from registry/comment-thread/comment-thread.spec.mjs: edit the spec, then run `pnpm generate`.
// A comment thread with avatars, likes that pop and count up, and replies that unfold under their comment.
// <us-comment-thread>: set `comments` as properties, listen for "like" (the event's detail).
import { createCommentThread, type ThreadComment } from '@uispace/core/comment-thread'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class CommentThreadElement extends HTMLElement {

  #controller = createCommentThread({
    comments: [] as ThreadComment[],
    onLike: (detail) => this.dispatchEvent(new CustomEvent('like', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #comments: ThreadComment[] = [] as ThreadComment[]
  get comments(): ThreadComment[] { return this.#comments }
  set comments(value: ThreadComment[]) {
    this.#comments = value
    this.#controller.setComments(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('ul')
    n0.setAttribute('data-slot', "comment-thread")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (c: any) => c.id, (c: any) => {
      const n2 = document.createElement('li')
      n2.setAttribute('data-slot', "comment-thread-item")
      const n3 = document.createElement('article')
      n3.setAttribute('data-slot', "comment-thread-comment")
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "comment-thread-avatar")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createComment('if')
      const n5show = toggle(n5, () => {
        const n6 = document.createElement('img')
        n6.setAttribute('data-slot', "comment-thread-photo")
        n6.setAttribute('alt', "")
        n6.setAttribute('draggable', "false")
        n6.setAttribute('decoding', "async")
        return { nodes: [n6], update: () => {
          attr(n6, 'src', c.avatar)
        } }
      }, undefined)
      n4.append(n5)
      const n7 = document.createTextNode('')
      n4.append(n7)
      n3.append(n4)
      const n8 = document.createElement('div')
      n8.setAttribute('data-slot', "comment-thread-body")
      const n9 = document.createElement('p')
      n9.setAttribute('data-slot', "comment-thread-meta")
      const n10 = document.createElement('b')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('time')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n9.append(n12)
      n8.append(n9)
      const n14 = document.createElement('p')
      n14.setAttribute('data-slot', "comment-thread-text")
      const n15 = document.createTextNode('')
      n14.append(n15)
      n8.append(n14)
      const n16 = document.createElement('div')
      n16.setAttribute('data-slot', "comment-thread-actions")
      const n17 = document.createElement('button')
      n17.setAttribute('type', "button")
      n17.setAttribute('data-slot', "comment-thread-like")
      n17.addEventListener('click', () => controller.like(c.id))
      const n18 = document.createElement('span')
      n18.setAttribute('aria-hidden', "true")
      const n19 = document.createTextNode("♥")
      n18.append(n19)
      n17.append(n18)
      const n20 = document.createTextNode('')
      n17.append(n20)
      n16.append(n17)
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('button')
        n22.setAttribute('type', "button")
        n22.setAttribute('data-slot', "comment-thread-toggle")
        n22.addEventListener('click', () => controller.toggle(c.id))
        const n23 = document.createTextNode('')
        n22.append(n23)
        return { nodes: [n22], update: () => {
          attr(n22, 'aria-expanded', c.open ? 'true' : 'false')
          n23.data = text(c.toggleLabel)
        } }
      }, undefined)
      n16.append(n21)
      n8.append(n16)
      n3.append(n8)
      n2.append(n3)
      const n24 = document.createComment('if')
      const n24show = toggle(n24, () => {
        const n25 = document.createElement('ul')
        n25.setAttribute('data-slot', "comment-thread-replies")
        const n26 = document.createComment('each')
        const n26list = keyed(n26, (r: any) => r.id, (r: any) => {
          const n27 = document.createElement('li')
          n27.setAttribute('data-slot', "comment-thread-item")
          const n28 = document.createElement('article')
          n28.setAttribute('data-slot', "comment-thread-comment")
          const n29 = document.createElement('span')
          n29.setAttribute('data-slot', "comment-thread-avatar")
          n29.setAttribute('aria-hidden', "true")
          const n30 = document.createComment('if')
          const n30show = toggle(n30, () => {
            const n31 = document.createElement('img')
            n31.setAttribute('data-slot', "comment-thread-photo")
            n31.setAttribute('alt', "")
            n31.setAttribute('draggable', "false")
            n31.setAttribute('decoding', "async")
            return { nodes: [n31], update: () => {
              attr(n31, 'src', r.avatar)
            } }
          }, undefined)
          n29.append(n30)
          const n32 = document.createTextNode('')
          n29.append(n32)
          n28.append(n29)
          const n33 = document.createElement('div')
          n33.setAttribute('data-slot', "comment-thread-body")
          const n34 = document.createElement('p')
          n34.setAttribute('data-slot', "comment-thread-meta")
          const n35 = document.createElement('b')
          const n36 = document.createTextNode('')
          n35.append(n36)
          n34.append(n35)
          const n37 = document.createElement('time')
          const n38 = document.createTextNode('')
          n37.append(n38)
          n34.append(n37)
          n33.append(n34)
          const n39 = document.createElement('p')
          n39.setAttribute('data-slot', "comment-thread-text")
          const n40 = document.createTextNode('')
          n39.append(n40)
          n33.append(n39)
          const n41 = document.createElement('div')
          n41.setAttribute('data-slot', "comment-thread-actions")
          const n42 = document.createElement('button')
          n42.setAttribute('type', "button")
          n42.setAttribute('data-slot', "comment-thread-like")
          n42.addEventListener('click', () => controller.like(r.id))
          const n43 = document.createElement('span')
          n43.setAttribute('aria-hidden', "true")
          const n44 = document.createTextNode("♥")
          n43.append(n44)
          n42.append(n43)
          const n45 = document.createTextNode('')
          n42.append(n45)
          n41.append(n42)
          n33.append(n41)
          n28.append(n33)
          n27.append(n28)
          const update = (next: any) => {
            r = next
            n27.style.setProperty('--i', text(r.i))
            n29.style.setProperty('--hue', text(r.hue))
            n30show(Boolean(r.avatar))
            n32.data = text(r.initials)
            n36.data = text(r.author)
            n38.data = text(r.time)
            n40.data = text(r.text)
            attr(n42, 'aria-pressed', r.liked ? 'true' : 'false')
            n45.data = text(r.likes)
          }
          update(r)
          return { node: n27, update }
        })
        n25.append(n26)
        return { nodes: [n25], update: () => {
          n26list(c.replies)
        } }
      }, undefined)
      n2.append(n24)
      const update = (next: any) => {
        c = next
        n2.style.setProperty('--i', text(c.i))
        n4.style.setProperty('--hue', text(c.hue))
        n5show(Boolean(c.avatar))
        n7.data = text(c.initials)
        n11.data = text(c.author)
        n13.data = text(c.time)
        n15.data = text(c.text)
        attr(n17, 'aria-pressed', c.liked ? 'true' : 'false')
        n20.data = text(c.likes)
        n21show(Boolean(c.hasReplies))
        n24show(Boolean(c.open))
      }
      update(c)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1list(state.comments)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'comment-thread', controller: controller, agent: {'actions':{'toggle':'Unfold or fold the replies under a comment: pass its id.','like':'Like or unlike a comment: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCommentThread(tag = 'us-comment-thread') {
  if (!customElements.get(tag)) customElements.define(tag, CommentThreadElement)
}
