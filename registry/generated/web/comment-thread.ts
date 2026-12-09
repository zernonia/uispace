// Generated from registry/comment-thread/comment-thread.spec.mjs: edit the spec, then run `pnpm generate`.
// A comment thread with avatars, likes that pop and count up, and replies that unfold under their comment.
// <uv-comment-thread>: set `comments` as properties, listen for "like" (the event's detail).
import { createCommentThread, type ThreadComment } from '@uiverse/core/comment-thread'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class CommentThreadElement extends HTMLElement {

  #given?: Node[]
  #controller = createCommentThread({
    comments: [] as ThreadComment[],
    onLike: (detail) => this.dispatchEvent(new CustomEvent('like', { detail })),
  })
  #unsubscribe?: () => void

  #comments: ThreadComment[] = [] as ThreadComment[]
  get comments(): ThreadComment[] { return this.#comments }
  set comments(value: ThreadComment[]) {
    this.#comments = value
    this.#controller.setComments(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('ul')
    n0.setAttribute('data-slot', "comment-thread")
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
      const n5 = document.createTextNode('')
      n4.append(n5)
      n3.append(n4)
      const n6 = document.createElement('div')
      n6.setAttribute('data-slot', "comment-thread-body")
      const n7 = document.createElement('p')
      n7.setAttribute('data-slot', "comment-thread-meta")
      const n8 = document.createElement('b')
      const n9 = document.createTextNode('')
      n8.append(n9)
      n7.append(n8)
      const n10 = document.createElement('time')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n7.append(n10)
      n6.append(n7)
      const n12 = document.createElement('p')
      n12.setAttribute('data-slot', "comment-thread-text")
      const n13 = document.createTextNode('')
      n12.append(n13)
      n6.append(n12)
      const n14 = document.createElement('div')
      n14.setAttribute('data-slot', "comment-thread-actions")
      const n15 = document.createElement('button')
      n15.setAttribute('type', "button")
      n15.setAttribute('data-slot', "comment-thread-like")
      n15.addEventListener('click', () => controller.like(c.id))
      const n16 = document.createElement('span')
      n16.setAttribute('aria-hidden', "true")
      const n17 = document.createTextNode("♥")
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createTextNode('')
      n15.append(n18)
      n14.append(n15)
      const n19 = document.createComment('if')
      const n19show = toggle(n19, () => {
        const n20 = document.createElement('button')
        n20.setAttribute('type', "button")
        n20.setAttribute('data-slot', "comment-thread-toggle")
        n20.addEventListener('click', () => controller.toggle(c.id))
        const n21 = document.createTextNode('')
        n20.append(n21)
        return { nodes: [n20], update: () => {
          attr(n20, 'aria-expanded', c.open ? 'true' : 'false')
          n21.data = text(c.toggleLabel)
        } }
      }, undefined)
      n14.append(n19)
      n6.append(n14)
      n3.append(n6)
      n2.append(n3)
      const n22 = document.createComment('if')
      const n22show = toggle(n22, () => {
        const n23 = document.createElement('ul')
        n23.setAttribute('data-slot', "comment-thread-replies")
        const n24 = document.createComment('each')
        const n24list = keyed(n24, (r: any) => r.id, (r: any) => {
          const n25 = document.createElement('li')
          n25.setAttribute('data-slot', "comment-thread-item")
          const n26 = document.createElement('article')
          n26.setAttribute('data-slot', "comment-thread-comment")
          const n27 = document.createElement('span')
          n27.setAttribute('data-slot', "comment-thread-avatar")
          n27.setAttribute('aria-hidden', "true")
          const n28 = document.createTextNode('')
          n27.append(n28)
          n26.append(n27)
          const n29 = document.createElement('div')
          n29.setAttribute('data-slot', "comment-thread-body")
          const n30 = document.createElement('p')
          n30.setAttribute('data-slot', "comment-thread-meta")
          const n31 = document.createElement('b')
          const n32 = document.createTextNode('')
          n31.append(n32)
          n30.append(n31)
          const n33 = document.createElement('time')
          const n34 = document.createTextNode('')
          n33.append(n34)
          n30.append(n33)
          n29.append(n30)
          const n35 = document.createElement('p')
          n35.setAttribute('data-slot', "comment-thread-text")
          const n36 = document.createTextNode('')
          n35.append(n36)
          n29.append(n35)
          const n37 = document.createElement('div')
          n37.setAttribute('data-slot', "comment-thread-actions")
          const n38 = document.createElement('button')
          n38.setAttribute('type', "button")
          n38.setAttribute('data-slot', "comment-thread-like")
          n38.addEventListener('click', () => controller.like(r.id))
          const n39 = document.createElement('span')
          n39.setAttribute('aria-hidden', "true")
          const n40 = document.createTextNode("♥")
          n39.append(n40)
          n38.append(n39)
          const n41 = document.createTextNode('')
          n38.append(n41)
          n37.append(n38)
          n29.append(n37)
          n26.append(n29)
          n25.append(n26)
          const update = (next: any) => {
            r = next
            n25.style.setProperty('--i', text(r.i))
            n27.style.setProperty('--hue', text(r.hue))
            n28.data = text(r.initials)
            n32.data = text(r.author)
            n34.data = text(r.time)
            n36.data = text(r.text)
            attr(n38, 'aria-pressed', r.liked ? 'true' : 'false')
            n41.data = text(r.likes)
          }
          update(r)
          return { node: n25, update }
        })
        n23.append(n24)
        return { nodes: [n23], update: () => {
          n24list(c.replies)
        } }
      }, undefined)
      n2.append(n22)
      const update = (next: any) => {
        c = next
        n2.style.setProperty('--i', text(c.i))
        n4.style.setProperty('--hue', text(c.hue))
        n5.data = text(c.initials)
        n9.data = text(c.author)
        n11.data = text(c.time)
        n13.data = text(c.text)
        attr(n15, 'aria-pressed', c.liked ? 'true' : 'false')
        n18.data = text(c.likes)
        n19show(Boolean(c.hasReplies))
        n22show(Boolean(c.open))
      }
      update(c)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      n1list(state.comments)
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

export function defineCommentThread(tag = 'uv-comment-thread') {
  if (!customElements.get(tag)) customElements.define(tag, CommentThreadElement)
}
