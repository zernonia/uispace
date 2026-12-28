// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The workspace picker: the current one of the root’s `workspaces`, and a menu of them all.
// <us-sidebar-switcher>: a part of <us-sidebar-root>, which it shares the controller with.
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/menu'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarSwitcherElement extends HTMLElement {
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
    n1.addEventListener('action', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.move($value) })
    const n2 = document.createElement('ui-menu-trigger')
    const n2w = document.createElement('button')
    n2.append(n2w)
    n2w.setAttribute('data-part', "sidebar-switch")
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "sidebar-face")
    n3.setAttribute('aria-hidden', "true")
    const n4 = document.createComment('if')
    const n4show = toggle(n4, () => {
      const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n5.setAttribute('viewBox', "0 0 24 24")
      n5.setAttribute('aria-hidden', "true")
      const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n5.append(n6)
      return { nodes: [n5], update: () => {
        attr(n6, 'd', controller.icon(state.placeIcon).path)
      } }
    }, () => {
      const n7 = document.createComment('if')
      const n7show = toggle(n7, () => {
        const n8 = document.createElement('img')
        n8.setAttribute('alt', "")
        return { nodes: [n8], update: () => {
          attr(n8, 'src', controller.icon(state.placeIcon).src)
        } }
      }, () => {
        const n9 = document.createTextNode('')
        return { nodes: [n9], update: () => {
          n9.data = text(controller.icon(state.placeIcon).text)
        } }
      })
      return { nodes: [n7], update: () => {
        n7show(Boolean(controller.icon(state.placeIcon).src))
      } }
    })
    n3.append(n4)
    n2w.append(n3)
    const n10 = document.createElement('span')
    n10.setAttribute('data-slot', "sidebar-who")
    const n11 = document.createElement('b')
    const n12 = document.createTextNode('')
    n11.append(n12)
    n10.append(n11)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('small')
      const n15 = document.createTextNode('')
      n14.append(n15)
      return { nodes: [n14], update: () => {
        n15.data = text(state.placeDetail)
      } }
    }, undefined)
    n10.append(n13)
    n2w.append(n10)
    const n16 = document.createElement('span')
    n16.setAttribute('data-slot', "sidebar-updown")
    n16.setAttribute('aria-hidden', "true")
    n2w.append(n16)
    n1.append(n2)
    const n17 = document.createElement('ui-menu-content')
    n17.setAttribute('data-part', "sidebar-menu")
    n17.setAttribute('aria-label', "Workspaces")
    n17.setAttribute('data-us', "")
    n17.setAttribute('side', "bottom")
    n17.setAttribute('align', "start")
    const n18 = document.createComment('each')
    const n18list = keyed(n18, (w: any) => w.id, (w: any) => {
      const n19 = document.createElement('ui-menu-item')
      n19.setAttribute('data-part', "sidebar-choice")
      const n20 = document.createElement('span')
      n20.setAttribute('data-slot', "sidebar-face")
      n20.setAttribute('aria-hidden', "true")
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n22.setAttribute('viewBox', "0 0 24 24")
        n22.setAttribute('aria-hidden', "true")
        const n23 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n22.append(n23)
        return { nodes: [n22], update: () => {
          attr(n23, 'd', controller.icon(w.icon ?? w.label.slice(0, 1)).path)
        } }
      }, () => {
        const n24 = document.createComment('if')
        const n24show = toggle(n24, () => {
          const n25 = document.createElement('img')
          n25.setAttribute('alt', "")
          return { nodes: [n25], update: () => {
            attr(n25, 'src', controller.icon(w.icon ?? w.label.slice(0, 1)).src)
          } }
        }, () => {
          const n26 = document.createTextNode('')
          return { nodes: [n26], update: () => {
            n26.data = text(controller.icon(w.icon ?? w.label.slice(0, 1)).text)
          } }
        })
        return { nodes: [n24], update: () => {
          n24show(Boolean(controller.icon(w.icon ?? w.label.slice(0, 1)).src))
        } }
      })
      n20.append(n21)
      n19.append(n20)
      const n27 = document.createElement('span')
      n27.setAttribute('data-slot', "sidebar-who")
      const n28 = document.createElement('b')
      const n29 = document.createTextNode('')
      n28.append(n29)
      n27.append(n28)
      const n30 = document.createComment('if')
      const n30show = toggle(n30, () => {
        const n31 = document.createElement('small')
        const n32 = document.createTextNode('')
        n31.append(n32)
        return { nodes: [n31], update: () => {
          n32.data = text((w.detail ?? ''))
        } }
      }, undefined)
      n27.append(n30)
      n19.append(n27)
      const update = (next: any) => {
        w = next
        attr(n19, 'data-current', w.id === state.workspace ? '' : undefined)
        attr(n19, 'aria-current', w.id === state.workspace ? 'true' : undefined)
        attr(n20, 'data-tint', (w.tint ?? '') ? '' : undefined)
        n20.style.setProperty('--sidebar-tint', text((w.tint ?? '') || 'transparent'))
        n21show(Boolean(controller.icon(w.icon ?? w.label.slice(0, 1)).path))
        n29.data = text(w.label)
        n30show(Boolean((w.detail ?? '')))
        if ('value' in n19) { const n19$value = w.id; queueMicrotask(() => { if ((n19 as any).value !== n19$value) (n19 as any).value = n19$value }) } else attr(n19, 'value', w.id)
      }
      update(w)
      return { node: n19, update }
    })
    n17.append(n18)
    n1.append(n17)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n2w, 'data-tip', state.place)
      attr(n3, 'data-tint', state.placeTint ? '' : undefined)
      n3.style.setProperty('--sidebar-tint', text(state.placeTint || 'transparent'))
      n4show(Boolean(controller.icon(state.placeIcon).path))
      n12.data = text(state.place)
      n13show(Boolean(state.placeDetail))
      n18list(state.workspaces)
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

export function defineSidebarSwitcher(tag = 'us-sidebar-switcher') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarSwitcherElement)
}
