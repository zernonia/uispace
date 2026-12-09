// Generated from registry/inbox-split/inbox-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A mail client in two panes: stars pop, archiving folds a message away, and on a narrow screen the message slides over the list.
// <uv-inbox-split>: set `mails` as properties, listen for "archive", "reply" (the event's detail).
import { createInboxSplit, type Mail } from '@uiverse/core/blocks/inbox-split'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class InboxSplitElement extends HTMLElement {

  #given?: Node[]
  #controller = createInboxSplit({
    mails: [] as Mail[],
    onArchive: (detail) => this.dispatchEvent(new CustomEvent('archive', { detail })),
    onReply: (detail) => this.dispatchEvent(new CustomEvent('reply', { detail })),
  })
  #unsubscribe?: () => void

  #mails: Mail[] = [] as Mail[]
  get mails(): Mail[] { return this.#mails }
  set mails(value: Mail[]) {
    this.#mails = value
    this.#controller.setMails(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "inbox-split")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "inbox-split-app")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "inbox-split-list")
    const n3 = document.createElement('header')
    const n4 = document.createElement('h2')
    const n5 = document.createTextNode("Inbox")
    n4.append(n5)
    n3.append(n4)
    const n6 = document.createElement('small')
    const n7 = document.createTextNode('')
    n6.append(n7)
    const n8 = document.createTextNode(" unread")
    n6.append(n8)
    n3.append(n6)
    n2.append(n3)
    const n9 = document.createElement('ul')
    const n10 = document.createComment('each')
    const n10list = keyed(n10, (m: any) => m.id, (m: any) => {
      const n11 = document.createElement('li')
      n11.setAttribute('data-slot', "inbox-split-item")
      const n12 = document.createElement('button')
      n12.setAttribute('type', "button")
      n12.setAttribute('data-slot', "inbox-split-open")
      n12.addEventListener('click', () => controller.open(m.id))
      const n13 = document.createElement('span')
      n13.setAttribute('data-slot', "inbox-split-avatar")
      n13.setAttribute('aria-hidden', "true")
      const n14 = document.createTextNode('')
      n13.append(n14)
      n12.append(n13)
      const n15 = document.createElement('span')
      n15.setAttribute('data-slot', "inbox-split-text")
      const n16 = document.createElement('span')
      const n17 = document.createElement('b')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n16.append(n19)
      n15.append(n16)
      const n21 = document.createElement('span')
      n21.setAttribute('data-slot', "inbox-split-subject")
      const n22 = document.createTextNode('')
      n21.append(n22)
      n15.append(n21)
      const n23 = document.createElement('small')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n15.append(n23)
      n12.append(n15)
      n11.append(n12)
      const n25 = document.createElement('button')
      n25.setAttribute('type', "button")
      n25.setAttribute('data-slot', "inbox-split-star")
      n25.addEventListener('click', () => controller.star(m.id))
      n11.append(n25)
      const update = (next: any) => {
        m = next
        attr(n11, 'data-on', m.on ? '' : undefined)
        attr(n11, 'data-unread', m.unread ? '' : undefined)
        n11.style.setProperty('--i', text(m.i))
        n11.style.setProperty('--hue', text(m.hue))
        attr(n12, 'aria-current', m.on ? 'true' : undefined)
        n14.data = text(m.initials)
        n18.data = text(m.from)
        n20.data = text(m.time)
        n22.data = text(m.subject)
        n24.data = text(m.preview)
        attr(n25, 'aria-pressed', m.starred ? 'true' : 'false')
        attr(n25, 'aria-label', m.starLabel)
      }
      update(m)
      return { node: n11, update }
    })
    n9.append(n10)
    n2.append(n9)
    const n26 = document.createComment('if')
    const n26show = toggle(n26, () => {
      const n27 = document.createElement('p')
      n27.setAttribute('data-slot', "inbox-split-zero")
      const n28 = document.createTextNode("Inbox zero. Nice.")
      n27.append(n28)
      return { nodes: [n27], update: () => {
      } }
    }, undefined)
    n2.append(n26)
    n1.append(n2)
    const n29 = document.createElement('div')
    n29.setAttribute('data-slot', "inbox-split-pane")
    n29.setAttribute('aria-live', "polite")
    const n30 = document.createComment('each')
    const n30list = keyed(n30, (o: any) => o.id, (o: any) => {
      const n31 = document.createElement('article')
      n31.setAttribute('data-slot', "inbox-split-message")
      const n32 = document.createElement('div')
      n32.setAttribute('data-slot', "inbox-split-tools")
      const n33 = document.createElement('button')
      n33.setAttribute('type', "button")
      n33.setAttribute('data-slot', "inbox-split-back")
      n33.addEventListener('click', () => controller.back())
      const n34 = document.createTextNode("← Inbox")
      n33.append(n34)
      n32.append(n33)
      const n35 = document.createElement('button')
      n35.setAttribute('type', "button")
      n35.setAttribute('data-slot', "button")
      n35.setAttribute('data-variant', "outline")
      n35.setAttribute('data-size', "sm")
      n35.addEventListener('click', () => controller.archive(o.id))
      const n36 = document.createTextNode("Archive")
      n35.append(n36)
      n32.append(n35)
      const n37 = document.createElement('button')
      n37.setAttribute('type', "button")
      n37.setAttribute('data-slot', "button")
      n37.setAttribute('data-variant', "solid")
      n37.setAttribute('data-size', "sm")
      n37.addEventListener('click', () => controller.reply(o.id))
      const n38 = document.createTextNode("Reply")
      n37.append(n38)
      n32.append(n37)
      n31.append(n32)
      const n39 = document.createElement('h3')
      const n40 = document.createTextNode('')
      n39.append(n40)
      const n41 = document.createComment('if')
      const n41show = toggle(n41, () => {
        const n42 = document.createElement('em')
        const n43 = document.createTextNode('')
        n42.append(n43)
        return { nodes: [n42], update: () => {
          n43.data = text(o.label)
        } }
      }, undefined)
      n39.append(n41)
      n31.append(n39)
      const n44 = document.createElement('p')
      n44.setAttribute('data-slot', "inbox-split-from")
      const n45 = document.createElement('span')
      n45.setAttribute('data-slot', "inbox-split-avatar")
      n45.setAttribute('aria-hidden', "true")
      const n46 = document.createTextNode('')
      n45.append(n46)
      n44.append(n45)
      const n47 = document.createElement('span')
      const n48 = document.createElement('b')
      const n49 = document.createTextNode('')
      n48.append(n49)
      n47.append(n48)
      const n50 = document.createElement('small')
      const n51 = document.createTextNode('')
      n50.append(n51)
      n47.append(n50)
      n44.append(n47)
      const n52 = document.createElement('small')
      const n53 = document.createTextNode('')
      n52.append(n53)
      n44.append(n52)
      n31.append(n44)
      const n54 = document.createElement('div')
      n54.setAttribute('data-slot', "inbox-split-body")
      const n55 = document.createComment('each')
      const n55list = keyed(n55, (t: any) => t.id, (t: any) => {
        const n56 = document.createElement('p')
        const n57 = document.createTextNode('')
        n56.append(n57)
        const update = (next: any) => {
          t = next
          n57.data = text(t.t)
        }
        update(t)
        return { node: n56, update }
      })
      n54.append(n55)
      n31.append(n54)
      const update = (next: any) => {
        o = next
        n31.style.setProperty('--hue', text(o.hue))
        n40.data = text(o.subject)
        n41show(Boolean(o.label))
        n46.data = text(o.initials)
        n49.data = text(o.from)
        n51.data = text(o.email)
        n53.data = text(o.time)
        n55list(o.paragraphs)
      }
      update(o)
      return { node: n31, update }
    })
    n29.append(n30)
    n1.append(n29)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n1, 'data-shown', state.shown ? '' : undefined)
      n7.data = text(state.unread)
      n10list(state.mails)
      n26show(Boolean(state.empty))
      n30list(state.open)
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

export function defineInboxSplit(tag = 'uv-inbox-split') {
  if (!customElements.get(tag)) customElements.define(tag, InboxSplitElement)
}
