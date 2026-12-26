// Generated from registry/inbox-split/inbox-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A mail client in two panes: stars pop, archiving folds a message away, and on a narrow screen the message slides over the list.
// <us-inbox-split>: set `mails` as properties, listen for "archive", "reply" (the event's detail).
import { createInboxSplit, type Mail } from '@uispace/core/blocks/inbox-split'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class InboxSplitElement extends HTMLElement {

  #controller = createInboxSplit({
    mails: [] as Mail[],
    onArchive: (detail) => this.dispatchEvent(new CustomEvent('archive', { detail })),
    onReply: (detail) => this.dispatchEvent(new CustomEvent('reply', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #mails: Mail[] = [] as Mail[]
  get mails(): Mail[] { return this.#mails }
  set mails(value: Mail[]) {
    this.#mails = value
    this.#controller.setMails(value)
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
    n0.setAttribute('data-slot', "inbox-split")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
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
      const n14 = document.createComment('if')
      const n14show = toggle(n14, () => {
        const n15 = document.createElement('img')
        n15.setAttribute('data-slot', "inbox-split-image")
        n15.setAttribute('alt', "")
        n15.setAttribute('draggable', "false")
        n15.setAttribute('decoding', "async")
        return { nodes: [n15], update: () => {
          attr(n15, 'src', m.avatar)
        } }
      }, undefined)
      n13.append(n14)
      const n16 = document.createTextNode('')
      n13.append(n16)
      n12.append(n13)
      const n17 = document.createElement('span')
      n17.setAttribute('data-slot', "inbox-split-text")
      const n18 = document.createElement('span')
      const n19 = document.createElement('b')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createElement('small')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n18.append(n21)
      n17.append(n18)
      const n23 = document.createElement('span')
      n23.setAttribute('data-slot', "inbox-split-subject")
      const n24 = document.createTextNode('')
      n23.append(n24)
      n17.append(n23)
      const n25 = document.createElement('small')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n17.append(n25)
      n12.append(n17)
      n11.append(n12)
      const n27 = document.createElement('button')
      n27.setAttribute('type', "button")
      n27.setAttribute('data-slot', "inbox-split-star")
      n27.addEventListener('click', () => controller.star(m.id))
      n11.append(n27)
      const update = (next: any) => {
        m = next
        attr(n11, 'data-on', m.on ? '' : undefined)
        attr(n11, 'data-unread', m.unread ? '' : undefined)
        n11.style.setProperty('--i', text(m.i))
        n11.style.setProperty('--hue', text(m.hue))
        attr(n12, 'aria-current', m.on ? 'true' : undefined)
        n14show(Boolean(m.avatar))
        n16.data = text(m.initials)
        n20.data = text(m.from)
        n22.data = text(m.time)
        n24.data = text(m.subject)
        n26.data = text(m.preview)
        attr(n27, 'aria-pressed', m.starred ? 'true' : 'false')
        attr(n27, 'aria-label', m.starLabel)
      }
      update(m)
      return { node: n11, update }
    })
    n9.append(n10)
    n2.append(n9)
    const n28 = document.createComment('if')
    const n28show = toggle(n28, () => {
      const n29 = document.createElement('p')
      n29.setAttribute('data-slot', "inbox-split-zero")
      const n30 = document.createTextNode("Inbox zero. Nice.")
      n29.append(n30)
      return { nodes: [n29], update: () => {
      } }
    }, undefined)
    n2.append(n28)
    n1.append(n2)
    const n31 = document.createElement('div')
    n31.setAttribute('data-slot', "inbox-split-pane")
    n31.setAttribute('aria-live', "polite")
    const n32 = document.createComment('each')
    const n32list = keyed(n32, (o: any) => o.id, (o: any) => {
      const n33 = document.createElement('article')
      n33.setAttribute('data-slot', "inbox-split-message")
      const n34 = document.createElement('div')
      n34.setAttribute('data-slot', "inbox-split-tools")
      const n35 = document.createElement('button')
      n35.setAttribute('type', "button")
      n35.setAttribute('data-slot', "inbox-split-back")
      n35.addEventListener('click', () => controller.back())
      const n36 = document.createTextNode("← Inbox")
      n35.append(n36)
      n34.append(n35)
      const n37 = document.createElement('button')
      n37.setAttribute('type', "button")
      n37.setAttribute('data-slot', "button")
      n37.setAttribute('data-variant', "outline")
      n37.setAttribute('data-size', "sm")
      n37.addEventListener('click', () => controller.archive(o.id))
      const n38 = document.createTextNode("Archive")
      n37.append(n38)
      n34.append(n37)
      const n39 = document.createElement('button')
      n39.setAttribute('type', "button")
      n39.setAttribute('data-slot', "button")
      n39.setAttribute('data-variant', "solid")
      n39.setAttribute('data-size', "sm")
      n39.addEventListener('click', () => controller.reply(o.id))
      const n40 = document.createTextNode("Reply")
      n39.append(n40)
      n34.append(n39)
      n33.append(n34)
      const n41 = document.createElement('h3')
      const n42 = document.createTextNode('')
      n41.append(n42)
      const n43 = document.createComment('if')
      const n43show = toggle(n43, () => {
        const n44 = document.createElement('em')
        const n45 = document.createTextNode('')
        n44.append(n45)
        return { nodes: [n44], update: () => {
          n45.data = text(o.label)
        } }
      }, undefined)
      n41.append(n43)
      n33.append(n41)
      const n46 = document.createElement('p')
      n46.setAttribute('data-slot', "inbox-split-from")
      const n47 = document.createElement('span')
      n47.setAttribute('data-slot', "inbox-split-avatar")
      n47.setAttribute('aria-hidden', "true")
      const n48 = document.createComment('if')
      const n48show = toggle(n48, () => {
        const n49 = document.createElement('img')
        n49.setAttribute('data-slot', "inbox-split-image")
        n49.setAttribute('alt', "")
        n49.setAttribute('draggable', "false")
        n49.setAttribute('decoding', "async")
        return { nodes: [n49], update: () => {
          attr(n49, 'src', o.avatar)
        } }
      }, undefined)
      n47.append(n48)
      const n50 = document.createTextNode('')
      n47.append(n50)
      n46.append(n47)
      const n51 = document.createElement('span')
      const n52 = document.createElement('b')
      const n53 = document.createTextNode('')
      n52.append(n53)
      n51.append(n52)
      const n54 = document.createElement('small')
      const n55 = document.createTextNode('')
      n54.append(n55)
      n51.append(n54)
      n46.append(n51)
      const n56 = document.createElement('small')
      const n57 = document.createTextNode('')
      n56.append(n57)
      n46.append(n56)
      n33.append(n46)
      const n58 = document.createElement('div')
      n58.setAttribute('data-slot', "inbox-split-body")
      const n59 = document.createComment('each')
      const n59list = keyed(n59, (t: any) => t.id, (t: any) => {
        const n60 = document.createElement('p')
        const n61 = document.createTextNode('')
        n60.append(n61)
        const update = (next: any) => {
          t = next
          n61.data = text(t.t)
        }
        update(t)
        return { node: n60, update }
      })
      n58.append(n59)
      n33.append(n58)
      const update = (next: any) => {
        o = next
        n33.style.setProperty('--hue', text(o.hue))
        n42.data = text(o.subject)
        n43show(Boolean(o.label))
        n48show(Boolean(o.avatar))
        n50.data = text(o.initials)
        n53.data = text(o.from)
        n55.data = text(o.email)
        n57.data = text(o.time)
        n59list(o.paragraphs)
      }
      update(o)
      return { node: n33, update }
    })
    n31.append(n32)
    n1.append(n31)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'data-shown', state.shown ? '' : undefined)
      n7.data = text(state.unread)
      n10list(state.mails)
      n28show(Boolean(state.empty))
      n32list(state.open)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'inbox-split', controller: controller, agent: {'actions':{'open':'Open a message: pass its id.','back':'Go back to the list (narrow screens).','star':'Star or unstar a message: pass its id.','archive':'Archive a message: pass its id.','reply':'Start a reply to a message: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineInboxSplit(tag = 'us-inbox-split') {
  if (!customElements.get(tag)) customElements.define(tag, InboxSplitElement)
}
