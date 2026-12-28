// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// App navigation: groups, sub-menus that unfold or slide in, a pill that glides to the current page. Collapses to icons or hides and peeks back, resizes by its edge, filters as you type.
// <us-sidebar>: set `groups`, `value`, `variant`, `side`, `collapsed`, `collapse`, `submenu`, `resizable`, `width`, `minWidth`, `maxWidth`, `shortcut`, `brand`, `logo`, `search`, `workspaces`, `workspace`, `user`, `collapseBelow`, `phone` as properties, listen for "valuechange", "collapsedchange", "widthchange", "workspacechange", "action" (the event's detail).
import { createSidebar, type SidebarGroup, type SidebarChoice, type SidebarUser, type SidebarVariant } from '@uispace/core/sidebar'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/menu'

export class SidebarElement extends HTMLElement {

  #controller = createSidebar({
    groups: undefined,
    value: undefined,
    variant: undefined,
    side: undefined,
    collapsed: undefined,
    collapse: undefined,
    submenu: undefined,
    resizable: undefined,
    width: undefined,
    minWidth: undefined,
    maxWidth: undefined,
    shortcut: undefined,
    brand: undefined,
    logo: undefined,
    search: undefined,
    workspaces: undefined,
    workspace: undefined,
    user: undefined,
    collapseBelow: undefined,
    phone: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
    onCollapsedChange: (detail) => this.dispatchEvent(new CustomEvent('collapsedchange', { detail })),
    onWidthChange: (detail) => this.dispatchEvent(new CustomEvent('widthchange', { detail })),
    onWorkspaceChange: (detail) => this.dispatchEvent(new CustomEvent('workspacechange', { detail })),
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #groups?: SidebarGroup[]
  get groups(): SidebarGroup[] | undefined { return this.#groups }
  set groups(value: SidebarGroup[] | undefined) {
    this.#groups = value
    this.#controller.setGroups(value)
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #variant?: SidebarVariant
  get variant(): SidebarVariant | undefined { return this.#variant }
  set variant(value: SidebarVariant | undefined) {
    this.#variant = value
    this.#controller.setVariant(value)
  }

  #side?: 'left' | 'right'
  get side(): 'left' | 'right' | undefined { return this.#side }
  set side(value: 'left' | 'right' | undefined) {
    this.#side = value
    this.#controller.setSide(value)
  }

  #collapsed?: boolean
  get collapsed(): boolean | undefined { return this.#collapsed }
  set collapsed(value: boolean | undefined) {
    this.#collapsed = value
    this.#controller.setCollapsed(value)
  }

  #collapse?: 'icons' | 'hidden' | 'none'
  get collapse(): 'icons' | 'hidden' | 'none' | undefined { return this.#collapse }
  set collapse(value: 'icons' | 'hidden' | 'none' | undefined) {
    this.#collapse = value
    this.#controller.setCollapse(value)
  }

  #submenu?: 'unfold' | 'drill'
  get submenu(): 'unfold' | 'drill' | undefined { return this.#submenu }
  set submenu(value: 'unfold' | 'drill' | undefined) {
    this.#submenu = value
    this.#controller.setSubmenu(value)
  }

  #resizable?: boolean
  get resizable(): boolean | undefined { return this.#resizable }
  set resizable(value: boolean | undefined) {
    this.#resizable = value
    this.#controller.setResizable(value)
  }

  #width?: number
  get width(): number | undefined { return this.#width }
  set width(value: number | undefined) {
    this.#width = value
    this.#controller.setWidth(value)
  }

  #minWidth?: number
  get minWidth(): number | undefined { return this.#minWidth }
  set minWidth(value: number | undefined) {
    this.#minWidth = value
    this.#controller.setMinWidth(value)
  }

  #maxWidth?: number
  get maxWidth(): number | undefined { return this.#maxWidth }
  set maxWidth(value: number | undefined) {
    this.#maxWidth = value
    this.#controller.setMaxWidth(value)
  }

  #shortcut?: string
  get shortcut(): string | undefined { return this.#shortcut }
  set shortcut(value: string | undefined) {
    this.#shortcut = value
    this.#controller.setShortcut(value)
  }

  #brand?: string
  get brand(): string | undefined { return this.#brand }
  set brand(value: string | undefined) {
    this.#brand = value
    this.#controller.setBrand(value)
  }

  #logo?: string
  get logo(): string | undefined { return this.#logo }
  set logo(value: string | undefined) {
    this.#logo = value
    this.#controller.setLogo(value)
  }

  #search?: string
  get search(): string | undefined { return this.#search }
  set search(value: string | undefined) {
    this.#search = value
    this.#controller.setSearch(value)
  }

  #workspaces?: SidebarChoice[]
  get workspaces(): SidebarChoice[] | undefined { return this.#workspaces }
  set workspaces(value: SidebarChoice[] | undefined) {
    this.#workspaces = value
    this.#controller.setWorkspaces(value)
  }

  #workspace?: string
  get workspace(): string | undefined { return this.#workspace }
  set workspace(value: string | undefined) {
    this.#workspace = value
    this.#controller.setWorkspace(value)
  }

  #user?: SidebarUser
  get user(): SidebarUser | undefined { return this.#user }
  set user(value: SidebarUser | undefined) {
    this.#user = value
    this.#controller.setUser(value)
  }

  #collapseBelow?: number
  get collapseBelow(): number | undefined { return this.#collapseBelow }
  set collapseBelow(value: number | undefined) {
    this.#collapseBelow = value
    this.#controller.setCollapseBelow(value)
  }

  #phone?: 'bar' | 'drawer'
  get phone(): 'bar' | 'drawer' | undefined { return this.#phone }
  set phone(value: 'bar' | 'drawer' | undefined) {
    this.#phone = value
    this.#controller.setPhone(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('aside')
    n0.setAttribute('data-slot', "sidebar")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "sidebar-head")
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('ui-menu')
      n3.addEventListener('action', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.move($value) })
      const n4 = document.createElement('ui-menu-trigger')
      const n4w = document.createElement('button')
      n4.append(n4w)
      n4w.setAttribute('data-part', "sidebar-switch")
      const n5 = document.createElement('span')
      n5.setAttribute('data-slot', "sidebar-face")
      n5.setAttribute('aria-hidden', "true")
      const n6 = document.createComment('if')
      const n6show = toggle(n6, () => {
        const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n7.setAttribute('viewBox', "0 0 24 24")
        n7.setAttribute('aria-hidden', "true")
        const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n7.append(n8)
        return { nodes: [n7], update: () => {
          attr(n8, 'd', controller.icon(state.placeIcon).path)
        } }
      }, () => {
        const n9 = document.createComment('if')
        const n9show = toggle(n9, () => {
          const n10 = document.createElement('img')
          n10.setAttribute('alt', "")
          return { nodes: [n10], update: () => {
            attr(n10, 'src', controller.icon(state.placeIcon).src)
          } }
        }, () => {
          const n11 = document.createTextNode('')
          return { nodes: [n11], update: () => {
            n11.data = text(controller.icon(state.placeIcon).text)
          } }
        })
        return { nodes: [n9], update: () => {
          n9show(Boolean(controller.icon(state.placeIcon).src))
        } }
      })
      n5.append(n6)
      n4w.append(n5)
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "sidebar-who")
      const n13 = document.createElement('b')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n12.append(n13)
      const n15 = document.createComment('if')
      const n15show = toggle(n15, () => {
        const n16 = document.createElement('small')
        const n17 = document.createTextNode('')
        n16.append(n17)
        return { nodes: [n16], update: () => {
          n17.data = text(state.placeDetail)
        } }
      }, undefined)
      n12.append(n15)
      n4w.append(n12)
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "sidebar-updown")
      n18.setAttribute('aria-hidden', "true")
      n4w.append(n18)
      n3.append(n4)
      const n19 = document.createElement('ui-menu-content')
      n19.setAttribute('data-part', "sidebar-menu")
      n19.setAttribute('aria-label', "Workspaces")
      n19.setAttribute('data-us', "")
      n19.setAttribute('side', "bottom")
      n19.setAttribute('align', "start")
      const n20 = document.createComment('each')
      const n20list = keyed(n20, (w: any) => w.id, (w: any) => {
        const n21 = document.createElement('ui-menu-item')
        n21.setAttribute('data-part', "sidebar-choice")
        const n22 = document.createElement('span')
        n22.setAttribute('data-slot', "sidebar-face")
        n22.setAttribute('aria-hidden', "true")
        const n23 = document.createComment('if')
        const n23show = toggle(n23, () => {
          const n24 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n24.setAttribute('viewBox', "0 0 24 24")
          n24.setAttribute('aria-hidden', "true")
          const n25 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n24.append(n25)
          return { nodes: [n24], update: () => {
            attr(n25, 'd', controller.icon(w.icon ?? w.label.slice(0, 1)).path)
          } }
        }, () => {
          const n26 = document.createComment('if')
          const n26show = toggle(n26, () => {
            const n27 = document.createElement('img')
            n27.setAttribute('alt', "")
            return { nodes: [n27], update: () => {
              attr(n27, 'src', controller.icon(w.icon ?? w.label.slice(0, 1)).src)
            } }
          }, () => {
            const n28 = document.createTextNode('')
            return { nodes: [n28], update: () => {
              n28.data = text(controller.icon(w.icon ?? w.label.slice(0, 1)).text)
            } }
          })
          return { nodes: [n26], update: () => {
            n26show(Boolean(controller.icon(w.icon ?? w.label.slice(0, 1)).src))
          } }
        })
        n22.append(n23)
        n21.append(n22)
        const n29 = document.createElement('span')
        n29.setAttribute('data-slot', "sidebar-who")
        const n30 = document.createElement('b')
        const n31 = document.createTextNode('')
        n30.append(n31)
        n29.append(n30)
        const n32 = document.createComment('if')
        const n32show = toggle(n32, () => {
          const n33 = document.createElement('small')
          const n34 = document.createTextNode('')
          n33.append(n34)
          return { nodes: [n33], update: () => {
            n34.data = text((w.detail ?? ''))
          } }
        }, undefined)
        n29.append(n32)
        n21.append(n29)
        const update = (next: any) => {
          w = next
          attr(n21, 'data-current', w.id === state.workspace ? '' : undefined)
          attr(n21, 'aria-current', w.id === state.workspace ? 'true' : undefined)
          attr(n22, 'data-tint', (w.tint ?? '') ? '' : undefined)
          n22.style.setProperty('--sidebar-tint', text((w.tint ?? '') || 'transparent'))
          n23show(Boolean(controller.icon(w.icon ?? w.label.slice(0, 1)).path))
          n31.data = text(w.label)
          n32show(Boolean((w.detail ?? '')))
          if ('value' in n21) { const n21$value = w.id; queueMicrotask(() => { if ((n21 as any).value !== n21$value) (n21 as any).value = n21$value }) } else attr(n21, 'value', w.id)
        }
        update(w)
        return { node: n21, update }
      })
      n19.append(n20)
      n3.append(n19)
      return { nodes: [n3], update: () => {
        attr(n4w, 'data-tip', state.place)
        attr(n5, 'data-tint', state.placeTint ? '' : undefined)
        n5.style.setProperty('--sidebar-tint', text(state.placeTint || 'transparent'))
        n6show(Boolean(controller.icon(state.placeIcon).path))
        n14.data = text(state.place)
        n15show(Boolean(state.placeDetail))
        n20list(state.workspaces)
      } }
    }, () => {
      const n35 = document.createComment('if')
      const n35show = toggle(n35, () => {
        const n36 = document.createElement('span')
        n36.setAttribute('data-slot', "sidebar-brand")
        const n37 = document.createElement('span')
        n37.setAttribute('data-slot', "sidebar-face")
        n37.setAttribute('aria-hidden', "true")
        const n38 = document.createComment('if')
        const n38show = toggle(n38, () => {
          const n39 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n39.setAttribute('viewBox', "0 0 24 24")
          n39.setAttribute('aria-hidden', "true")
          const n40 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n39.append(n40)
          return { nodes: [n39], update: () => {
            attr(n40, 'd', controller.icon((state.logo || state.brand.slice(0, 1))).path)
          } }
        }, () => {
          const n41 = document.createComment('if')
          const n41show = toggle(n41, () => {
            const n42 = document.createElement('img')
            n42.setAttribute('alt', "")
            return { nodes: [n42], update: () => {
              attr(n42, 'src', controller.icon((state.logo || state.brand.slice(0, 1))).src)
            } }
          }, () => {
            const n43 = document.createTextNode('')
            return { nodes: [n43], update: () => {
              n43.data = text(controller.icon((state.logo || state.brand.slice(0, 1))).text)
            } }
          })
          return { nodes: [n41], update: () => {
            n41show(Boolean(controller.icon((state.logo || state.brand.slice(0, 1))).src))
          } }
        })
        n37.append(n38)
        n36.append(n37)
        const n44 = document.createElement('b')
        const n45 = document.createTextNode('')
        n44.append(n45)
        n36.append(n44)
        return { nodes: [n36], update: () => {
          n38show(Boolean(controller.icon((state.logo || state.brand.slice(0, 1))).path))
          n45.data = text(state.brand)
        } }
      }, undefined)
      return { nodes: [n35], update: () => {
        n35show(Boolean(state.brand))
      } }
    })
    n1.append(n2)
    const n46 = document.createComment('if')
    const n46show = toggle(n46, () => {
      const n47 = document.createElement('button')
      n47.setAttribute('type', "button")
      n47.setAttribute('data-slot', "sidebar-toggle")
      n47.addEventListener('click', () => controller.toggle())
      return { nodes: [n47], update: () => {
        attr(n47, 'aria-label', state.toggleLabel)
        attr(n47, 'data-tip', state.toggleLabel)
        attr(n47, 'aria-expanded', state.expanded ? 'true' : 'false')
      } }
    }, undefined)
    n1.append(n46)
    n0.append(n1)
    const n48 = document.createComment('if')
    const n48show = toggle(n48, () => {
      const n49 = document.createElement('label')
      n49.setAttribute('data-slot', "sidebar-search")
      const n50 = document.createElement('input')
      n50.setAttribute('type', "text")
      n50.setAttribute('autocomplete', "off")
      n49.append(n50)
      return { nodes: [n49], update: () => {
        attr(n49, 'data-tip', state.search)
        attr(n50, 'placeholder', state.search)
        attr(n50, 'aria-label', state.search)
      } }
    }, undefined)
    n0.append(n48)
    const n51 = document.createElement('nav')
    n51.setAttribute('data-slot', "sidebar-nav")
    n51.setAttribute('aria-label', "Main")
    const n52 = document.createElement('span')
    n52.setAttribute('data-slot', "sidebar-pill")
    n52.setAttribute('aria-hidden', "true")
    n51.append(n52)
    const n53 = document.createComment('each')
    const n53list = keyed(n53, (group: any) => group.id, (group: any) => {
      const n54 = document.createElement('div')
      n54.setAttribute('data-slot', "sidebar-group")
      const n55 = document.createComment('if')
      const n55show = toggle(n55, () => {
        const n56 = document.createElement('button')
        n56.setAttribute('type', "button")
        n56.setAttribute('data-slot', "sidebar-label")
        n56.addEventListener('click', () => controller.fold(group.id, group.closed))
        const n57 = document.createTextNode('')
        n56.append(n57)
        const n58 = document.createElement('span')
        n58.setAttribute('data-slot', "sidebar-caret")
        n58.setAttribute('aria-hidden', "true")
        n56.append(n58)
        return { nodes: [n56], update: () => {
          attr(n56, 'aria-expanded', group.closed ? 'false' : 'true')
          n57.data = text(group.label)
        } }
      }, () => {
        const n59 = document.createComment('if')
        const n59show = toggle(n59, () => {
          const n60 = document.createElement('p')
          n60.setAttribute('data-slot', "sidebar-label")
          const n61 = document.createTextNode('')
          n60.append(n61)
          return { nodes: [n60], update: () => {
            n61.data = text(group.label)
          } }
        }, undefined)
        return { nodes: [n59], update: () => {
          n59show(Boolean(group.label))
        } }
      })
      n54.append(n55)
      const n62 = document.createElement('div')
      n62.setAttribute('data-slot', "sidebar-list")
      const n63 = document.createElement('ul')
      const n64 = document.createComment('each')
      const n64list = keyed(n64, (row: any) => row.id, (row: any) => {
        const n65 = document.createElement('li')
        n65.setAttribute('data-slot', "sidebar-item")
        const n66 = document.createComment('if')
        const n66show = toggle(n66, () => {
          const n67 = document.createElement('a')
          n67.setAttribute('data-slot', "sidebar-link")
          n67.addEventListener('click', () => controller.select(row.id))
          const n68 = document.createElement('span')
          n68.setAttribute('data-slot', "sidebar-icon")
          n68.setAttribute('aria-hidden', "true")
          const n69 = document.createComment('if')
          const n69show = toggle(n69, () => {
            const n70 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
            n70.setAttribute('viewBox', "0 0 24 24")
            n70.setAttribute('aria-hidden', "true")
            const n71 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
            n70.append(n71)
            return { nodes: [n70], update: () => {
              attr(n71, 'd', controller.icon(row.icon).path)
            } }
          }, () => {
            const n72 = document.createComment('if')
            const n72show = toggle(n72, () => {
              const n73 = document.createElement('img')
              n73.setAttribute('alt', "")
              return { nodes: [n73], update: () => {
                attr(n73, 'src', controller.icon(row.icon).src)
              } }
            }, () => {
              const n74 = document.createTextNode('')
              return { nodes: [n74], update: () => {
                n74.data = text(controller.icon(row.icon).text)
              } }
            })
            return { nodes: [n72], update: () => {
              n72show(Boolean(controller.icon(row.icon).src))
            } }
          })
          n68.append(n69)
          const n75 = document.createComment('if')
          const n75show = toggle(n75, () => {
            const n76 = document.createElement('i')
            n76.setAttribute('data-slot', "sidebar-status")
            return { nodes: [n76], update: () => {
              attr(n76, 'data-status', row.status)
            } }
          }, undefined)
          n68.append(n75)
          n67.append(n68)
          const n77 = document.createElement('span')
          n77.setAttribute('data-slot', "sidebar-text")
          const n78 = document.createTextNode('')
          n77.append(n78)
          n67.append(n77)
          const n79 = document.createComment('if')
          const n79show = toggle(n79, () => {
            const n80 = document.createElement('span')
            n80.setAttribute('data-slot', "sidebar-hint")
            const n81 = document.createTextNode('')
            n80.append(n81)
            return { nodes: [n80], update: () => {
              n81.data = text(row.hint)
            } }
          }, undefined)
          n67.append(n79)
          const n82 = document.createComment('if')
          const n82show = toggle(n82, () => {
            const n83 = document.createElement('span')
            n83.setAttribute('data-slot', "sidebar-badge")
            const n84 = document.createTextNode('')
            n83.append(n84)
            return { nodes: [n83], update: () => {
              n84.data = text(row.badge)
            } }
          }, undefined)
          n67.append(n82)
          const n85 = document.createComment('if')
          const n85show = toggle(n85, () => {
            const n86 = document.createElement('span')
            n86.setAttribute('data-slot', "sidebar-caret")
            n86.setAttribute('aria-hidden', "true")
            return { nodes: [n86], update: () => {
            } }
          }, undefined)
          n67.append(n85)
          return { nodes: [n67], update: () => {
            attr(n67, 'href', row.href)
            attr(n67, 'aria-current', row.active && !row.hasChildren ? 'page' : undefined)
            attr(n67, 'aria-expanded', row.hasChildren ? (row.open ? 'true' : 'false') : undefined)
            attr(n67, 'data-active', row.active ? '' : undefined)
            attr(n68, 'data-tint', row.tint ? '' : undefined)
            n68.style.setProperty('--sidebar-tint', text(row.tint || 'transparent'))
            n69show(Boolean(controller.icon(row.icon).path))
            n75show(Boolean(row.status))
            n78.data = text(row.label)
            n79show(Boolean(row.hint))
            n82show(Boolean(row.badge))
            n85show(Boolean(row.hasChildren))
          } }
        }, () => {
          const n87 = document.createElement('button')
          n87.setAttribute('type', "button")
          n87.setAttribute('data-slot', "sidebar-link")
          n87.addEventListener('click', () => controller.select(row.id))
          const n88 = document.createElement('span')
          n88.setAttribute('data-slot', "sidebar-icon")
          n88.setAttribute('aria-hidden', "true")
          const n89 = document.createComment('if')
          const n89show = toggle(n89, () => {
            const n90 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
            n90.setAttribute('viewBox', "0 0 24 24")
            n90.setAttribute('aria-hidden', "true")
            const n91 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
            n90.append(n91)
            return { nodes: [n90], update: () => {
              attr(n91, 'd', controller.icon(row.icon).path)
            } }
          }, () => {
            const n92 = document.createComment('if')
            const n92show = toggle(n92, () => {
              const n93 = document.createElement('img')
              n93.setAttribute('alt', "")
              return { nodes: [n93], update: () => {
                attr(n93, 'src', controller.icon(row.icon).src)
              } }
            }, () => {
              const n94 = document.createTextNode('')
              return { nodes: [n94], update: () => {
                n94.data = text(controller.icon(row.icon).text)
              } }
            })
            return { nodes: [n92], update: () => {
              n92show(Boolean(controller.icon(row.icon).src))
            } }
          })
          n88.append(n89)
          const n95 = document.createComment('if')
          const n95show = toggle(n95, () => {
            const n96 = document.createElement('i')
            n96.setAttribute('data-slot', "sidebar-status")
            return { nodes: [n96], update: () => {
              attr(n96, 'data-status', row.status)
            } }
          }, undefined)
          n88.append(n95)
          n87.append(n88)
          const n97 = document.createElement('span')
          n97.setAttribute('data-slot', "sidebar-text")
          const n98 = document.createTextNode('')
          n97.append(n98)
          n87.append(n97)
          const n99 = document.createComment('if')
          const n99show = toggle(n99, () => {
            const n100 = document.createElement('span')
            n100.setAttribute('data-slot', "sidebar-hint")
            const n101 = document.createTextNode('')
            n100.append(n101)
            return { nodes: [n100], update: () => {
              n101.data = text(row.hint)
            } }
          }, undefined)
          n87.append(n99)
          const n102 = document.createComment('if')
          const n102show = toggle(n102, () => {
            const n103 = document.createElement('span')
            n103.setAttribute('data-slot', "sidebar-badge")
            const n104 = document.createTextNode('')
            n103.append(n104)
            return { nodes: [n103], update: () => {
              n104.data = text(row.badge)
            } }
          }, undefined)
          n87.append(n102)
          const n105 = document.createComment('if')
          const n105show = toggle(n105, () => {
            const n106 = document.createElement('span')
            n106.setAttribute('data-slot', "sidebar-caret")
            n106.setAttribute('aria-hidden', "true")
            return { nodes: [n106], update: () => {
            } }
          }, undefined)
          n87.append(n105)
          return { nodes: [n87], update: () => {
            attr(n87, 'aria-current', row.active && !row.hasChildren ? 'page' : undefined)
            attr(n87, 'aria-expanded', row.hasChildren ? (row.open ? 'true' : 'false') : undefined)
            attr(n87, 'data-active', row.active ? '' : undefined)
            attr(n88, 'data-tint', row.tint ? '' : undefined)
            n88.style.setProperty('--sidebar-tint', text(row.tint || 'transparent'))
            n89show(Boolean(controller.icon(row.icon).path))
            n95show(Boolean(row.status))
            n98.data = text(row.label)
            n99show(Boolean(row.hint))
            n102show(Boolean(row.badge))
            n105show(Boolean(row.hasChildren))
          } }
        })
        n65.append(n66)
        const n107 = document.createComment('if')
        const n107show = toggle(n107, () => {
          const n108 = document.createElement('button')
          n108.setAttribute('type', "button")
          n108.setAttribute('data-slot', "sidebar-action")
          n108.addEventListener('click', () => controller.act(row.id))
          return { nodes: [n108], update: () => {
            attr(n108, 'aria-label', row.action + ': ' + row.label)
          } }
        }, undefined)
        n65.append(n107)
        const n109 = document.createComment('if')
        const n109show = toggle(n109, () => {
          const n110 = document.createElement('div')
          n110.setAttribute('data-slot', "sidebar-sub")
          const n111 = document.createElement('button')
          n111.setAttribute('type', "button")
          n111.setAttribute('data-slot', "sidebar-back")
          n111.addEventListener('click', () => controller.expand(row.id))
          const n112 = document.createTextNode('')
          n111.append(n112)
          n110.append(n111)
          const n113 = document.createElement('ul')
          const n114 = document.createComment('each')
          const n114list = keyed(n114, (child: any) => child.id, (child: any) => {
            const n115 = document.createElement('li')
            const n116 = document.createComment('if')
            const n116show = toggle(n116, () => {
              const n117 = document.createElement('a')
              n117.setAttribute('data-slot', "sidebar-sublink")
              n117.addEventListener('click', () => controller.select(child.id))
              const n118 = document.createElement('span')
              n118.setAttribute('data-slot', "sidebar-text")
              const n119 = document.createTextNode('')
              n118.append(n119)
              n117.append(n118)
              const n120 = document.createComment('if')
              const n120show = toggle(n120, () => {
                const n121 = document.createElement('span')
                n121.setAttribute('data-slot', "sidebar-badge")
                const n122 = document.createTextNode('')
                n121.append(n122)
                return { nodes: [n121], update: () => {
                  n122.data = text(child.badge)
                } }
              }, undefined)
              n117.append(n120)
              return { nodes: [n117], update: () => {
                attr(n117, 'href', child.href)
                attr(n117, 'aria-current', child.active ? 'page' : undefined)
                n119.data = text(child.label)
                n120show(Boolean(child.badge))
              } }
            }, () => {
              const n123 = document.createElement('button')
              n123.setAttribute('type', "button")
              n123.setAttribute('data-slot', "sidebar-sublink")
              n123.addEventListener('click', () => controller.select(child.id))
              const n124 = document.createElement('span')
              n124.setAttribute('data-slot', "sidebar-text")
              const n125 = document.createTextNode('')
              n124.append(n125)
              n123.append(n124)
              const n126 = document.createComment('if')
              const n126show = toggle(n126, () => {
                const n127 = document.createElement('span')
                n127.setAttribute('data-slot', "sidebar-badge")
                const n128 = document.createTextNode('')
                n127.append(n128)
                return { nodes: [n127], update: () => {
                  n128.data = text(child.badge)
                } }
              }, undefined)
              n123.append(n126)
              return { nodes: [n123], update: () => {
                attr(n123, 'aria-current', child.active ? 'page' : undefined)
                n125.data = text(child.label)
                n126show(Boolean(child.badge))
              } }
            })
            n115.append(n116)
            const update = (next: any) => {
              child = next
              n116show(Boolean(child.href))
            }
            update(child)
            return { node: n115, update }
          })
          n113.append(n114)
          n110.append(n113)
          return { nodes: [n110], update: () => {
            n110.toggleAttribute('inert', Boolean(!(row.open)))
            n112.data = text(row.label)
            n114list(row.children)
          } }
        }, undefined)
        n65.append(n109)
        const update = (next: any) => {
          row = next
          attr(n65, 'data-value', row.id)
          attr(n65, 'data-open', row.open ? '' : undefined)
          n66show(Boolean(row.href))
          n107show(Boolean(row.action))
          n109show(Boolean(row.hasChildren))
        }
        update(row)
        return { node: n65, update }
      })
      n63.append(n64)
      n62.append(n63)
      n54.append(n62)
      const update = (next: any) => {
        group = next
        attr(n54, 'data-closed', group.closed ? '' : undefined)
        n55show(Boolean(group.collapsible))
        n62.toggleAttribute('inert', Boolean(group.closed))
        n64list(group.rows)
      }
      update(group)
      return { node: n54, update }
    })
    n51.append(n53)
    const n129 = document.createElement('p')
    n129.setAttribute('data-slot', "sidebar-empty")
    n129.setAttribute('role', "status")
    const n130 = document.createTextNode("Nothing found")
    n129.append(n130)
    n51.append(n129)
    n0.append(n51)
    const n131 = document.createComment('if')
    const n131show = toggle(n131, () => {
      const n132 = document.createElement('div')
      n132.setAttribute('data-slot', "sidebar-foot")
      const n133 = document.createElement('ui-menu')
      n133.addEventListener('action', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.act($value, 'account') })
      const n134 = document.createElement('ui-menu-trigger')
      const n134w = document.createElement('button')
      n134.append(n134w)
      n134w.setAttribute('data-part', "sidebar-switch")
      const n135 = document.createElement('span')
      n135.setAttribute('data-slot', "sidebar-face")
      n135.setAttribute('data-round', "")
      n135.setAttribute('aria-hidden', "true")
      const n136 = document.createComment('if')
      const n136show = toggle(n136, () => {
        const n137 = document.createElement('img')
        n137.setAttribute('alt', "")
        return { nodes: [n137], update: () => {
          attr(n137, 'src', state.userImage)
        } }
      }, () => {
        const n138 = document.createTextNode('')
        return { nodes: [n138], update: () => {
          n138.data = text(state.userName.slice(0, 1))
        } }
      })
      n135.append(n136)
      n134w.append(n135)
      const n139 = document.createElement('span')
      n139.setAttribute('data-slot', "sidebar-who")
      const n140 = document.createElement('b')
      const n141 = document.createTextNode('')
      n140.append(n141)
      n139.append(n140)
      const n142 = document.createComment('if')
      const n142show = toggle(n142, () => {
        const n143 = document.createElement('small')
        const n144 = document.createTextNode('')
        n143.append(n144)
        return { nodes: [n143], update: () => {
          n144.data = text(state.userDetail)
        } }
      }, undefined)
      n139.append(n142)
      n134w.append(n139)
      const n145 = document.createElement('span')
      n145.setAttribute('data-slot', "sidebar-updown")
      n145.setAttribute('aria-hidden', "true")
      n134w.append(n145)
      n133.append(n134)
      const n146 = document.createElement('ui-menu-content')
      n146.setAttribute('data-part', "sidebar-menu")
      n146.setAttribute('aria-label', "Account")
      n146.setAttribute('data-us', "")
      n146.setAttribute('side', "top")
      n146.setAttribute('align', "start")
      const n147 = document.createComment('each')
      const n147list = keyed(n147, (m: any) => m.id, (m: any) => {
        const n148 = document.createElement('ui-menu-item')
        n148.setAttribute('data-part', "sidebar-choice")
        const n149 = document.createComment('if')
        const n149show = toggle(n149, () => {
          const n150 = document.createElement('span')
          n150.setAttribute('data-slot', "sidebar-face")
          n150.setAttribute('aria-hidden', "true")
          const n151 = document.createComment('if')
          const n151show = toggle(n151, () => {
            const n152 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
            n152.setAttribute('viewBox', "0 0 24 24")
            n152.setAttribute('aria-hidden', "true")
            const n153 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
            n152.append(n153)
            return { nodes: [n152], update: () => {
              attr(n153, 'd', controller.icon((m.icon ?? '')).path)
            } }
          }, () => {
            const n154 = document.createComment('if')
            const n154show = toggle(n154, () => {
              const n155 = document.createElement('img')
              n155.setAttribute('alt', "")
              return { nodes: [n155], update: () => {
                attr(n155, 'src', controller.icon((m.icon ?? '')).src)
              } }
            }, () => {
              const n156 = document.createTextNode('')
              return { nodes: [n156], update: () => {
                n156.data = text(controller.icon((m.icon ?? '')).text)
              } }
            })
            return { nodes: [n154], update: () => {
              n154show(Boolean(controller.icon((m.icon ?? '')).src))
            } }
          })
          n150.append(n151)
          return { nodes: [n150], update: () => {
            attr(n150, 'data-tint', (m.tint ?? '') ? '' : undefined)
            n150.style.setProperty('--sidebar-tint', text((m.tint ?? '') || 'transparent'))
            n151show(Boolean(controller.icon((m.icon ?? '')).path))
          } }
        }, undefined)
        n148.append(n149)
        const n157 = document.createElement('span')
        n157.setAttribute('data-slot', "sidebar-who")
        const n158 = document.createElement('b')
        const n159 = document.createTextNode('')
        n158.append(n159)
        n157.append(n158)
        const n160 = document.createComment('if')
        const n160show = toggle(n160, () => {
          const n161 = document.createElement('small')
          const n162 = document.createTextNode('')
          n161.append(n162)
          return { nodes: [n161], update: () => {
            n162.data = text((m.detail ?? ''))
          } }
        }, undefined)
        n157.append(n160)
        n148.append(n157)
        const update = (next: any) => {
          m = next
          n149show(Boolean(m.icon))
          n159.data = text(m.label)
          n160show(Boolean((m.detail ?? '')))
          if ('value' in n148) { const n148$value = m.id; queueMicrotask(() => { if ((n148 as any).value !== n148$value) (n148 as any).value = n148$value }) } else attr(n148, 'value', m.id)
        }
        update(m)
        return { node: n148, update }
      })
      n146.append(n147)
      n133.append(n146)
      n132.append(n133)
      return { nodes: [n132], update: () => {
        attr(n134w, 'data-tip', state.userName)
        n136show(Boolean(state.userImage))
        n141.data = text(state.userName)
        n142show(Boolean(state.userDetail))
        n147list(state.userMenu)
      } }
    }, undefined)
    n0.append(n131)
    const n163 = document.createComment('if')
    const n163show = toggle(n163, () => {
      const n164 = document.createElement('div')
      n164.setAttribute('data-slot', "sidebar-rail")
      n164.setAttribute('role', "separator")
      n164.setAttribute('tabindex', "0")
      n164.setAttribute('aria-orientation', "vertical")
      n164.setAttribute('aria-label', "Sidebar width")
      return { nodes: [n164], update: () => {
        attr(n164, 'aria-valuenow', state.width)
        attr(n164, 'aria-valuemin', state.minWidth)
        attr(n164, 'aria-valuemax', state.maxWidth)
      } }
    }, undefined)
    n0.append(n163)
    const n165 = document.createElement('span')
    n165.setAttribute('data-slot', "sidebar-tip")
    n165.setAttribute('aria-hidden', "true")
    n0.append(n165)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-variant', state.variant)
      attr(n0, 'data-side', state.side)
      attr(n0, 'data-submenu', state.submenu)
      attr(n0, 'data-collapsed', state.collapsed ? '' : undefined)
      attr(n0, 'data-hidden', state.hidden)
      attr(n0, 'data-narrow', state.narrow)
      attr(n0, 'data-drawer', state.drawer)
      attr(n0, 'class', (this.className || undefined))
      n2show(Boolean(state.workspaces.length))
      n46show(Boolean(state.canToggle))
      n48show(Boolean(state.search))
      n53list(state.groups)
      n131show(Boolean(state.userName))
      n163show(Boolean(state.resizable))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar, or bring it back.','filter':'Show only the items whose name holds these words; pass an empty string for all.','move':'Switch to another workspace: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSidebar(tag = 'us-sidebar') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarElement)
}
