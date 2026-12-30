// Generated from registry/member-list/member-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Team members with roles: press a role to cycle it and the badge flips to the new one; remove someone and undo it for a few seconds.
// <us-member-list>: set `members` as properties, listen for "rolechange", "remove" (the event's detail).
import { createMemberList, type Member } from '@uispace/core/member-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class MemberListElement extends HTMLElement {

  #controller = createMemberList({
    members: [] as Member[],
    onRoleChange: (detail) => this.dispatchEvent(new CustomEvent('rolechange', { detail })),
    onRemove: (detail) => this.dispatchEvent(new CustomEvent('remove', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #members: Member[] = [] as Member[]
  get members(): Member[] { return this.#members }
  set members(value: Member[]) {
    this.#members = value
    this.#controller.setMembers(value)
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
    n0.setAttribute('data-slot', "member-list")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "member-list-head")
    const n2 = document.createElement('h3')
    const n3 = document.createTextNode("Members")
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('small')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('ul')
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (m: any) => m.id, (m: any) => {
      const n8 = document.createElement('li')
      n8.setAttribute('data-slot', "member-list-member")
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "member-list-avatar")
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createComment('if')
      const n10show = toggle(n10, () => {
        const n11 = document.createElement('img')
        n11.setAttribute('data-slot', "member-list-photo")
        n11.setAttribute('alt', "")
        n11.setAttribute('draggable', "false")
        n11.setAttribute('decoding', "async")
        return { nodes: [n11], update: () => {
          attr(n11, 'src', m.avatar)
        } }
      }, undefined)
      n9.append(n10)
      const n12 = document.createTextNode('')
      n9.append(n12)
      n8.append(n9)
      const n13 = document.createElement('span')
      n13.setAttribute('data-slot', "member-list-who")
      const n14 = document.createElement('b')
      const n15 = document.createTextNode('')
      n14.append(n15)
      const n16 = document.createComment('if')
      const n16show = toggle(n16, () => {
        const n17 = document.createElement('small')
        const n18 = document.createTextNode(" (you)")
        n17.append(n18)
        return { nodes: [n17], update: () => {
        } }
      }, undefined)
      n14.append(n16)
      n13.append(n14)
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n13.append(n19)
      n8.append(n13)
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('button')
        n22.setAttribute('type', "button")
        n22.setAttribute('data-slot', "member-list-role")
        n22.setAttribute('data-agent-confirm', "Change this person’s role.")
        n22.addEventListener('click', () => controller.cycle(m.id))
        const n23 = document.createElement('span')
        const n24 = document.createTextNode('')
        n23.append(n24)
        n22.append(n23)
        return { nodes: [n22], update: () => {
          attr(n22, 'data-role', m.role)
          attr(n22, 'aria-label', 'Role for ' + m.name + ': ' + m.roleLabel + '. Change')
          n24.data = text(m.roleLabel)
        } }
      }, () => {
        const n25 = document.createElement('span')
        n25.setAttribute('data-slot', "member-list-badge")
        const n26 = document.createTextNode('')
        n25.append(n26)
        return { nodes: [n25], update: () => {
          attr(n25, 'data-role', m.role)
          n26.data = text(m.role)
        } }
      })
      n8.append(n21)
      const n27 = document.createComment('if')
      const n27show = toggle(n27, () => {
        const n28 = document.createElement('button')
        n28.setAttribute('type', "button")
        n28.setAttribute('data-slot', "member-list-remove")
        n28.setAttribute('data-agent-confirm', "Remove this person from the team.")
        n28.addEventListener('click', () => controller.remove(m.id))
        const n29 = document.createTextNode("Remove")
        n28.append(n29)
        return { nodes: [n28], update: () => {
          attr(n28, 'aria-label', 'Remove ' + m.name)
        } }
      }, () => {
        const n30 = document.createElement('span')
        return { nodes: [n30], update: () => {
        } }
      })
      n8.append(n27)
      const update = (next: any) => {
        m = next
        attr(n8, 'data-removing', m.removing ? '' : undefined)
        n8.style.setProperty('--i', text(m.i))
        n9.style.setProperty('--hue', text(m.hue))
        n10show(Boolean(m.avatar))
        n12.data = text(m.initials)
        n15.data = text(m.name)
        n16show(Boolean(m.you))
        n20.data = text(m.email)
        n21show(Boolean(m.editable))
        n27show(Boolean(m.editable))
      }
      update(m)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const n31 = document.createComment('if')
    const n31show = toggle(n31, () => {
      const n32 = document.createElement('div')
      n32.setAttribute('data-slot', "member-list-undo")
      n32.setAttribute('role', "status")
      const n33 = document.createElement('span')
      const n34 = document.createTextNode('')
      n33.append(n34)
      const n35 = document.createTextNode(" removed")
      n33.append(n35)
      n32.append(n33)
      const n36 = document.createElement('button')
      n36.setAttribute('type', "button")
      n36.addEventListener('click', () => controller.undo())
      const n37 = document.createTextNode("Undo")
      n36.append(n37)
      n32.append(n36)
      return { nodes: [n32], update: () => {
        n34.data = text(state.undoName)
      } }
    }, undefined)
    n0.append(n31)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n5.data = text(state.count)
      n7list(state.members)
      n31show(Boolean(state.undo))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'member-list', controller: controller, agent: {'actions':{'setRole':'Give a member (by id) a role, by its name.','remove':'Remove a member by id. It can be undone for a few seconds.','undo':'Bring back the member just removed.'},'confirm':{'setRole':'Change this person’s role.','remove':'Remove this person from the team.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineMemberList(tag = 'us-member-list') {
  if (!customElements.get(tag)) customElements.define(tag, MemberListElement)
}
