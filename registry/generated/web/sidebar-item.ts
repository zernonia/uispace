// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page: `value` names it, `href` makes it a link, `icon` shows when collapsed (or fill `mark` with an icon component), `badge` and `hint` sit at the end. Its children are the label.
// <us-sidebar-item>: a part of <us-sidebar-root>, which it shares the controller with; children fill the content.
import { attr, slotted, text, toggle } from '@uispace/web/render'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarItemElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void
  #update?: () => void
  // Set as properties, or as attributes in HTML.
  static observedAttributes = ['value', 'icon', 'badge', 'hint', 'href', 'tint', 'status', 'action']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: string
  get value(): string { return this.#value ?? (this.getAttribute('value') ?? '') as string }
  set value(value: string) {
    this.#value = value
    this.#update?.()
  }

  #icon?: string
  get icon(): string | undefined { return this.#icon ?? (this.getAttribute('icon') ?? undefined) as string }
  set icon(value: string | undefined) {
    this.#icon = value
    this.#update?.()
  }

  #badge?: string
  get badge(): string | undefined { return this.#badge ?? (this.getAttribute('badge') ?? undefined) as string }
  set badge(value: string | undefined) {
    this.#badge = value
    this.#update?.()
  }

  #hint?: string
  get hint(): string | undefined { return this.#hint ?? (this.getAttribute('hint') ?? undefined) as string }
  set hint(value: string | undefined) {
    this.#hint = value
    this.#update?.()
  }

  #href?: string
  get href(): string | undefined { return this.#href ?? (this.getAttribute('href') ?? undefined) as string }
  set href(value: string | undefined) {
    this.#href = value
    this.#update?.()
  }

  #tint?: string
  get tint(): string | undefined { return this.#tint ?? (this.getAttribute('tint') ?? undefined) as string }
  set tint(value: string | undefined) {
    this.#tint = value
    this.#update?.()
  }

  #status?: string
  get status(): string | undefined { return this.#status ?? (this.getAttribute('status') ?? undefined) as string }
  set status(value: string | undefined) {
    this.#status = value
    this.#update?.()
  }

  #action?: string
  get action(): string | undefined { return this.#action ?? (this.getAttribute('action') ?? undefined) as string }
  set action(value: string | undefined) {
    this.#action = value
    this.#update?.()
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<SidebarRootElement>('us-sidebar-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    const n0 = document.createElement('li')
    n0.setAttribute('data-slot', "sidebar-item")
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('a')
      n2.setAttribute('data-slot', "sidebar-link")
      n2.addEventListener('click', () => controller.select(this.value))
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "sidebar-icon")
      n3.setAttribute('aria-hidden', "true")
      const n4 = document.createElement('span')
      n4.style.display = 'contents'
      const n4given = slotted(given, 'mark')
      const n4render = n4given.length ? () => n4given : undefined
      const n4fallback = n4render ? undefined : (() => {
        const n5 = document.createComment('if')
        const n5show = toggle(n5, () => {
          const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n6.setAttribute('viewBox', "0 0 24 24")
          n6.setAttribute('aria-hidden', "true")
          const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n6.append(n7)
          return { nodes: [n6], update: () => {
            attr(n7, 'd', controller.icon((this.icon ?? '')).path)
          } }
        }, () => {
          const n8 = document.createComment('if')
          const n8show = toggle(n8, () => {
            const n9 = document.createElement('img')
            n9.setAttribute('alt', "")
            return { nodes: [n9], update: () => {
              attr(n9, 'src', controller.icon((this.icon ?? '')).src)
            } }
          }, () => {
            const n10 = document.createTextNode('')
            return { nodes: [n10], update: () => {
              n10.data = text(controller.icon((this.icon ?? '')).text)
            } }
          })
          return { nodes: [n8], update: () => {
            n8show(Boolean(controller.icon((this.icon ?? '')).src))
          } }
        })
        n4.append(n5)
        return () => {
          n5show(Boolean(controller.icon((this.icon ?? '')).path))
        }
      })()
      if (n4render) n4.append(...[n4render()].flat())
      n3.append(n4)
      const n11 = document.createComment('if')
      const n11show = toggle(n11, () => {
        const n12 = document.createElement('i')
        n12.setAttribute('data-slot', "sidebar-status")
        return { nodes: [n12], update: () => {
          attr(n12, 'data-status', (this.status ?? ''))
        } }
      }, undefined)
      n3.append(n11)
      n2.append(n3)
      const n13 = document.createElement('span')
      n13.setAttribute('data-slot', "sidebar-text")
      const n14 = document.createElement('span')
      n14.style.display = 'contents'
      const n14given = slotted(given, 'default')
      const n14render = n14given.length ? () => n14given : undefined
      if (!n14render) (() => {

        n14.append()
        return () => {
        }
      })()
      if (n14render) n14.append(...[n14render()].flat())
      n13.append(n14)
      n2.append(n13)
      const n15 = document.createComment('if')
      const n15show = toggle(n15, () => {
        const n16 = document.createElement('span')
        n16.setAttribute('data-slot', "sidebar-hint")
        const n17 = document.createTextNode('')
        n16.append(n17)
        return { nodes: [n16], update: () => {
          n17.data = text((this.hint ?? ''))
        } }
      }, undefined)
      n2.append(n15)
      const n18 = document.createComment('if')
      const n18show = toggle(n18, () => {
        const n19 = document.createElement('span')
        n19.setAttribute('data-slot', "sidebar-badge")
        const n20 = document.createTextNode('')
        n19.append(n20)
        return { nodes: [n19], update: () => {
          n20.data = text((this.badge ?? ''))
        } }
      }, undefined)
      n2.append(n18)
      return { nodes: [n2], update: () => {
        attr(n2, 'href', this.href)
        attr(n2, 'aria-current', state.value === this.value ? 'page' : undefined)
        attr(n2, 'data-active', state.value === this.value ? '' : undefined)
        attr(n3, 'data-tint', (this.tint ?? '') ? '' : undefined)
        n3.style.setProperty('--sidebar-tint', text((this.tint ?? '') || 'transparent'))
        n4fallback?.()
        n11show(Boolean((this.status ?? '')))
        n15show(Boolean((this.hint ?? '')))
        n18show(Boolean((this.badge ?? '')))
      } }
    }, () => {
      const n21 = document.createElement('button')
      n21.setAttribute('type', "button")
      n21.setAttribute('data-slot', "sidebar-link")
      n21.addEventListener('click', () => controller.select(this.value))
      const n22 = document.createElement('span')
      n22.setAttribute('data-slot', "sidebar-icon")
      n22.setAttribute('aria-hidden', "true")
      const n23 = document.createElement('span')
      n23.style.display = 'contents'
      const n23given = slotted(given, 'mark')
      const n23render = n23given.length ? () => n23given : undefined
      const n23fallback = n23render ? undefined : (() => {
        const n24 = document.createComment('if')
        const n24show = toggle(n24, () => {
          const n25 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n25.setAttribute('viewBox', "0 0 24 24")
          n25.setAttribute('aria-hidden', "true")
          const n26 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n25.append(n26)
          return { nodes: [n25], update: () => {
            attr(n26, 'd', controller.icon((this.icon ?? '')).path)
          } }
        }, () => {
          const n27 = document.createComment('if')
          const n27show = toggle(n27, () => {
            const n28 = document.createElement('img')
            n28.setAttribute('alt', "")
            return { nodes: [n28], update: () => {
              attr(n28, 'src', controller.icon((this.icon ?? '')).src)
            } }
          }, () => {
            const n29 = document.createTextNode('')
            return { nodes: [n29], update: () => {
              n29.data = text(controller.icon((this.icon ?? '')).text)
            } }
          })
          return { nodes: [n27], update: () => {
            n27show(Boolean(controller.icon((this.icon ?? '')).src))
          } }
        })
        n23.append(n24)
        return () => {
          n24show(Boolean(controller.icon((this.icon ?? '')).path))
        }
      })()
      if (n23render) n23.append(...[n23render()].flat())
      n22.append(n23)
      const n30 = document.createComment('if')
      const n30show = toggle(n30, () => {
        const n31 = document.createElement('i')
        n31.setAttribute('data-slot', "sidebar-status")
        return { nodes: [n31], update: () => {
          attr(n31, 'data-status', (this.status ?? ''))
        } }
      }, undefined)
      n22.append(n30)
      n21.append(n22)
      const n32 = document.createElement('span')
      n32.setAttribute('data-slot', "sidebar-text")
      const n33 = document.createElement('span')
      n33.style.display = 'contents'
      const n33given = slotted(given, 'default')
      const n33render = n33given.length ? () => n33given : undefined
      if (!n33render) (() => {

        n33.append()
        return () => {
        }
      })()
      if (n33render) n33.append(...[n33render()].flat())
      n32.append(n33)
      n21.append(n32)
      const n34 = document.createComment('if')
      const n34show = toggle(n34, () => {
        const n35 = document.createElement('span')
        n35.setAttribute('data-slot', "sidebar-hint")
        const n36 = document.createTextNode('')
        n35.append(n36)
        return { nodes: [n35], update: () => {
          n36.data = text((this.hint ?? ''))
        } }
      }, undefined)
      n21.append(n34)
      const n37 = document.createComment('if')
      const n37show = toggle(n37, () => {
        const n38 = document.createElement('span')
        n38.setAttribute('data-slot', "sidebar-badge")
        const n39 = document.createTextNode('')
        n38.append(n39)
        return { nodes: [n38], update: () => {
          n39.data = text((this.badge ?? ''))
        } }
      }, undefined)
      n21.append(n37)
      return { nodes: [n21], update: () => {
        attr(n21, 'aria-current', state.value === this.value ? 'page' : undefined)
        attr(n21, 'data-active', state.value === this.value ? '' : undefined)
        attr(n22, 'data-tint', (this.tint ?? '') ? '' : undefined)
        n22.style.setProperty('--sidebar-tint', text((this.tint ?? '') || 'transparent'))
        n23fallback?.()
        n30show(Boolean((this.status ?? '')))
        n34show(Boolean((this.hint ?? '')))
        n37show(Boolean((this.badge ?? '')))
      } }
    })
    n0.append(n1)
    const n40 = document.createComment('if')
    const n40show = toggle(n40, () => {
      const n41 = document.createElement('button')
      n41.setAttribute('type', "button")
      n41.setAttribute('data-slot', "sidebar-action")
      n41.addEventListener('click', () => controller.act(this.value))
      return { nodes: [n41], update: () => {
        attr(n41, 'aria-label', this.action)
      } }
    }, undefined)
    n0.append(n40)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-value', this.value)
      n1show(Boolean(this.href))
      n40show(Boolean(this.action))
    }
    // Placed first, so a part that is only a condition (shown while open) has a parent to draw into.
    this.replaceChildren(n0)
    update()
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
  }
}

export function defineSidebarItem(tag = 'us-sidebar-item') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarItemElement)
}
