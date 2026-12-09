// Generated from registry/member-list/member-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Team members with roles: press a role to cycle it and the badge flips to the new one; remove someone and undo it for a few seconds.
// <uv-member-list>: set `members` as properties, listen for "rolechange", "remove" (the event's detail).
import { createMemberList, type Member } from '@uiverse/core/member-list'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class MemberListElement extends HTMLElement {

  #given?: Node[]
  #controller = createMemberList({
    members: [] as Member[],
    onRoleChange: (detail) => this.dispatchEvent(new CustomEvent('rolechange', { detail })),
    onRemove: (detail) => this.dispatchEvent(new CustomEvent('remove', { detail })),
  })
  #unsubscribe?: () => void

  #members: Member[] = [] as Member[]
  get members(): Member[] { return this.#members }
  set members(value: Member[]) {
    this.#members = value
    this.#controller.setMembers(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "member-list")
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
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "member-list-who")
      const n12 = document.createElement('b')
      const n13 = document.createTextNode('')
      n12.append(n13)
      const n14 = document.createComment('if')
      const n14show = toggle(n14, () => {
        const n15 = document.createElement('small')
        const n16 = document.createTextNode(" (you)")
        n15.append(n16)
        return { nodes: [n15], update: () => {
        } }
      }, undefined)
      n12.append(n14)
      n11.append(n12)
      const n17 = document.createElement('small')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n11.append(n17)
      n8.append(n11)
      const n19 = document.createComment('if')
      const n19show = toggle(n19, () => {
        const n20 = document.createElement('button')
        n20.setAttribute('type', "button")
        n20.setAttribute('data-slot', "member-list-role")
        n20.addEventListener('click', () => controller.cycle(m.id))
        const n21 = document.createElement('span')
        const n22 = document.createTextNode('')
        n21.append(n22)
        n20.append(n21)
        return { nodes: [n20], update: () => {
          attr(n20, 'data-role', m.role)
          attr(n20, 'aria-label', 'Role for ' + m.name + ': ' + m.roleLabel + '. Change')
          n22.data = text(m.roleLabel)
        } }
      }, () => {
        const n23 = document.createElement('span')
        n23.setAttribute('data-slot', "member-list-badge")
        const n24 = document.createTextNode('')
        n23.append(n24)
        return { nodes: [n23], update: () => {
          attr(n23, 'data-role', m.role)
          n24.data = text(m.role)
        } }
      })
      n8.append(n19)
      const n25 = document.createComment('if')
      const n25show = toggle(n25, () => {
        const n26 = document.createElement('button')
        n26.setAttribute('type', "button")
        n26.setAttribute('data-slot', "member-list-remove")
        n26.addEventListener('click', () => controller.remove(m.id))
        const n27 = document.createTextNode("Remove")
        n26.append(n27)
        return { nodes: [n26], update: () => {
          attr(n26, 'aria-label', 'Remove ' + m.name)
        } }
      }, () => {
        const n28 = document.createElement('span')
        return { nodes: [n28], update: () => {
        } }
      })
      n8.append(n25)
      const update = (next: any) => {
        m = next
        attr(n8, 'data-removing', m.removing ? '' : undefined)
        n8.style.setProperty('--i', text(m.i))
        n9.style.setProperty('--hue', text(m.hue))
        n10.data = text(m.initials)
        n13.data = text(m.name)
        n14show(Boolean(m.you))
        n18.data = text(m.email)
        n19show(Boolean(m.editable))
        n25show(Boolean(m.editable))
      }
      update(m)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const n29 = document.createComment('if')
    const n29show = toggle(n29, () => {
      const n30 = document.createElement('div')
      n30.setAttribute('data-slot', "member-list-undo")
      n30.setAttribute('role', "status")
      const n31 = document.createElement('span')
      const n32 = document.createTextNode('')
      n31.append(n32)
      const n33 = document.createTextNode(" removed")
      n31.append(n33)
      n30.append(n31)
      const n34 = document.createElement('button')
      n34.setAttribute('type', "button")
      n34.addEventListener('click', () => controller.undo())
      const n35 = document.createTextNode("Undo")
      n34.append(n35)
      n30.append(n34)
      return { nodes: [n30], update: () => {
        n32.data = text(state.undoName)
      } }
    }, undefined)
    n0.append(n29)
    const update = () => {
      state = controller.getState()
      n5.data = text(state.count)
      n7list(state.members)
      n29show(Boolean(state.undo))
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

export function defineMemberList(tag = 'uv-member-list') {
  if (!customElements.get(tag)) customElements.define(tag, MemberListElement)
}
