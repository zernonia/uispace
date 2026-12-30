// Generated from registry/invite-form/invite-form.spec.mjs: edit the spec, then run `pnpm generate`.
// Invite teammates: addresses become chips as you type (bad ones turn red and shake), pick a role, send, and the invites slide into the pending list.
// <us-invite-form>: set `roles`, `domain` as properties, listen for "invite" (the event's detail).
import { createInviteForm } from '@uispace/core/invite-form'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class InviteFormElement extends HTMLElement {

  #controller = createInviteForm({
    roles: undefined,
    domain: undefined,
    onInvite: (detail) => this.dispatchEvent(new CustomEvent('invite', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #roles?: ('admin' | 'member' | 'viewer')[]
  get roles(): ('admin' | 'member' | 'viewer')[] | undefined { return this.#roles }
  set roles(value: ('admin' | 'member' | 'viewer')[] | undefined) {
    this.#roles = value
    this.#controller.setRoles(value)
  }

  #domain?: string
  get domain(): string | undefined { return this.#domain }
  set domain(value: string | undefined) {
    this.#domain = value
    this.#controller.setDomain(value)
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
    n0.setAttribute('data-slot', "invite-form")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('h3')
    const n2 = document.createTextNode("Invite your team")
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "invite-form-box")
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (c: any) => c.id, (c: any) => {
      const n5 = document.createElement('span')
      n5.setAttribute('data-slot', "invite-form-chip")
      const n6 = document.createTextNode('')
      n5.append(n6)
      const n7 = document.createElement('button')
      n7.setAttribute('type', "button")
      n7.addEventListener('click', () => controller.remove(c.email))
      const n8 = document.createTextNode("×")
      n7.append(n8)
      n5.append(n7)
      const update = (next: any) => {
        c = next
        attr(n5, 'data-bad', c.bad ? '' : undefined)
        n6.data = text(c.email)
        attr(n7, 'aria-label', 'Remove ' + c.email)
      }
      update(c)
      return { node: n5, update }
    })
    n3.append(n4)
    const n9 = document.createElement('input')
    n9.setAttribute('type', "email")
    n9.setAttribute('data-slot', "invite-form-input")
    n9.setAttribute('aria-label', "Email addresses")
    n9.setAttribute('multiple', "")
    n3.append(n9)
    n0.append(n3)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "invite-form-row")
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "invite-form-roles")
    n11.setAttribute('role', "group")
    n11.setAttribute('aria-label', "Role")
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (r: any) => r.id, (r: any) => {
      const n13 = document.createElement('button')
      n13.setAttribute('type', "button")
      n13.addEventListener('click', () => controller.setRoleTo(r.id))
      const n14 = document.createTextNode('')
      n13.append(n14)
      const update = (next: any) => {
        r = next
        attr(n13, 'aria-pressed', r.on ? 'true' : 'false')
        n14.data = text(r.label)
      }
      update(r)
      return { node: n13, update }
    })
    n11.append(n12)
    n10.append(n11)
    const n15 = document.createElement('button')
    n15.setAttribute('type', "button")
    n15.setAttribute('data-slot', "button")
    n15.setAttribute('data-variant', "solid")
    n15.setAttribute('data-agent-confirm', "Send the invitations.")
    n15.addEventListener('click', () => controller.send())
    const n16 = document.createTextNode('')
    n15.append(n16)
    n10.append(n15)
    n0.append(n10)
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('ul')
      n18.setAttribute('data-slot', "invite-form-sent")
      const n19 = document.createComment('each')
      const n19list = keyed(n19, (s: any) => s.id, (s: any) => {
        const n20 = document.createElement('li')
        const n21 = document.createElement('span')
        const n22 = document.createTextNode('')
        n21.append(n22)
        n20.append(n21)
        const n23 = document.createElement('small')
        const n24 = document.createTextNode('')
        n23.append(n24)
        const n25 = document.createTextNode(" · pending")
        n23.append(n25)
        n20.append(n23)
        const update = (next: any) => {
          s = next
          n20.style.setProperty('--i', text(s.i))
          n22.data = text(s.email)
          n24.data = text(s.role)
        }
        update(s)
        return { node: n20, update }
      })
      n18.append(n19)
      return { nodes: [n18], update: () => {
        n19list(state.sent)
      } }
    }, undefined)
    n0.append(n17)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n3, 'data-bad', state.bad ? '' : undefined)
      n4list(state.chips)
      attr(n9, 'placeholder', state.placeholder)
      n12list(state.roles)
      n15.toggleAttribute('disabled', Boolean(!state.canSend))
      n16.data = text(state.sendLabel)
      n17show(Boolean(state.anySent))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'invite-form', controller: controller, agent: {'actions':{'add':'Add an email address (or several, separated by commas) to the invitations.','remove':'Take an email address off the list.','setRoleTo':'The role the invited people get, by its name.','send':'Send the invitations.'},'confirm':{'send':'Send the invitations.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineInviteForm(tag = 'us-invite-form') {
  if (!customElements.get(tag)) customElements.define(tag, InviteFormElement)
}
