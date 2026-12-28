// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Who is signed in: the root’s `user`, with a menu.
// <us-sidebar-account>: a part of <us-sidebar-root>, which it shares the controller with.
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/menu'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarAccountElement extends HTMLElement {
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<SidebarRootElement>('us-sidebar-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    let state = controller.getState()
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "sidebar-picker")
    const n1 = document.createElement('ui-menu')
    n1.addEventListener('action', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.act($value, 'account') })
    const n2 = document.createElement('ui-menu-trigger')
    const n2w = document.createElement('button')
    n2.append(n2w)
    n2w.setAttribute('data-part', "sidebar-switch")
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "sidebar-face")
    n3.setAttribute('data-round', "")
    n3.setAttribute('aria-hidden', "true")
    const n4 = document.createComment('if')
    const n4show = toggle(n4, () => {
      const n5 = document.createElement('img')
      n5.setAttribute('alt', "")
      return { nodes: [n5], update: () => {
        attr(n5, 'src', state.userImage)
      } }
    }, () => {
      const n6 = document.createTextNode('')
      return { nodes: [n6], update: () => {
        n6.data = text(state.userName.slice(0, 1))
      } }
    })
    n3.append(n4)
    n2w.append(n3)
    const n7 = document.createElement('span')
    n7.setAttribute('data-slot', "sidebar-who")
    const n8 = document.createElement('b')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('small')
      const n12 = document.createTextNode('')
      n11.append(n12)
      return { nodes: [n11], update: () => {
        n12.data = text(state.userDetail)
      } }
    }, undefined)
    n7.append(n10)
    n2w.append(n7)
    const n13 = document.createElement('span')
    n13.setAttribute('data-slot', "sidebar-updown")
    n13.setAttribute('aria-hidden', "true")
    n2w.append(n13)
    n1.append(n2)
    const n14 = document.createElement('ui-menu-content')
    n14.setAttribute('data-part', "sidebar-menu")
    n14.setAttribute('aria-label', "Account")
    n14.setAttribute('data-us', "")
    n14.setAttribute('side', "top")
    n14.setAttribute('align', "start")
    const n15 = document.createComment('each')
    const n15list = keyed(n15, (m: any) => m.id, (m: any) => {
      const n16 = document.createElement('ui-menu-item')
      n16.setAttribute('data-part', "sidebar-choice")
      const n17 = document.createComment('if')
      const n17show = toggle(n17, () => {
        const n18 = document.createElement('span')
        n18.setAttribute('data-slot', "sidebar-face")
        n18.setAttribute('aria-hidden', "true")
        const n19 = document.createComment('if')
        const n19show = toggle(n19, () => {
          const n20 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n20.setAttribute('viewBox', "0 0 24 24")
          n20.setAttribute('aria-hidden', "true")
          const n21 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n20.append(n21)
          return { nodes: [n20], update: () => {
            attr(n21, 'd', controller.icon((m.icon ?? '')).path)
          } }
        }, () => {
          const n22 = document.createComment('if')
          const n22show = toggle(n22, () => {
            const n23 = document.createElement('img')
            n23.setAttribute('alt', "")
            return { nodes: [n23], update: () => {
              attr(n23, 'src', controller.icon((m.icon ?? '')).src)
            } }
          }, () => {
            const n24 = document.createTextNode('')
            return { nodes: [n24], update: () => {
              n24.data = text(controller.icon((m.icon ?? '')).text)
            } }
          })
          return { nodes: [n22], update: () => {
            n22show(Boolean(controller.icon((m.icon ?? '')).src))
          } }
        })
        n18.append(n19)
        return { nodes: [n18], update: () => {
          attr(n18, 'data-tint', (m.tint ?? '') ? '' : undefined)
          n18.style.setProperty('--sidebar-tint', text((m.tint ?? '') || 'transparent'))
          n19show(Boolean(controller.icon((m.icon ?? '')).path))
        } }
      }, undefined)
      n16.append(n17)
      const n25 = document.createElement('span')
      n25.setAttribute('data-slot', "sidebar-who")
      const n26 = document.createElement('b')
      const n27 = document.createTextNode('')
      n26.append(n27)
      n25.append(n26)
      const n28 = document.createComment('if')
      const n28show = toggle(n28, () => {
        const n29 = document.createElement('small')
        const n30 = document.createTextNode('')
        n29.append(n30)
        return { nodes: [n29], update: () => {
          n30.data = text((m.detail ?? ''))
        } }
      }, undefined)
      n25.append(n28)
      n16.append(n25)
      const update = (next: any) => {
        m = next
        n17show(Boolean(m.icon))
        n27.data = text(m.label)
        n28show(Boolean((m.detail ?? '')))
        if ('value' in n16) { const n16$value = m.id; queueMicrotask(() => { if ((n16 as any).value !== n16$value) (n16 as any).value = n16$value }) } else attr(n16, 'value', m.id)
      }
      update(m)
      return { node: n16, update }
    })
    n14.append(n15)
    n1.append(n14)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n2w, 'data-tip', state.userName)
      n4show(Boolean(state.userImage))
      n9.data = text(state.userName)
      n10show(Boolean(state.userDetail))
      n15list(state.userMenu)
    }
    // Placed first, so a part that is only a condition (shown while open) has a parent to draw into.
    this.replaceChildren(n0)
    update()
    this.#unsubscribe = controller.subscribe(update)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
  }
}

export function defineSidebarAccount(tag = 'us-sidebar-account') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarAccountElement)
}
