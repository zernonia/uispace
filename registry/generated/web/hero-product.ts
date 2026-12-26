// Generated from registry/hero-product/hero-product.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with the product in it: a tight headline with one phrase underlined by hand, then a window of the real app that rises and un-tilts as it scrolls in, its rows arriving one by one.
// <us-hero-product>: set `badge`, `title`, `highlight`, `subtitle`, `primary`, `secondary`, `note`, `app` as properties, listen for "action" (the event's detail).
import { createHeroProduct, type AppScreen } from '@uispace/core/blocks/hero-product'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeroProductElement extends HTMLElement {

  #controller = createHeroProduct({
    badge: undefined,
    title: undefined as unknown as string,
    highlight: undefined,
    subtitle: undefined,
    primary: undefined,
    secondary: undefined,
    note: undefined,
    app: undefined as unknown as AppScreen,
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #badge?: string
  get badge(): string | undefined { return this.#badge }
  set badge(value: string | undefined) {
    this.#badge = value
    this.#controller.setBadge(value)
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #highlight?: string
  get highlight(): string | undefined { return this.#highlight }
  set highlight(value: string | undefined) {
    this.#highlight = value
    this.#controller.setHighlight(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #primary?: string
  get primary(): string | undefined { return this.#primary }
  set primary(value: string | undefined) {
    this.#primary = value
    this.#controller.setPrimary(value)
  }

  #secondary?: string
  get secondary(): string | undefined { return this.#secondary }
  set secondary(value: string | undefined) {
    this.#secondary = value
    this.#controller.setSecondary(value)
  }

  #note?: string
  get note(): string | undefined { return this.#note }
  set note(value: string | undefined) {
    this.#note = value
    this.#controller.setNote(value)
  }

  #app: AppScreen = undefined as unknown as AppScreen
  get app(): AppScreen { return this.#app }
  set app(value: AppScreen) {
    this.#app = value
    this.#controller.setApp(value)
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
    n0.setAttribute('data-slot', "hero-product")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-product-copy")
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "hero-product-badge")
      const n4 = document.createTextNode('')
      n3.append(n4)
      return { nodes: [n3], update: () => {
        n4.data = text(state.badge)
      } }
    }, undefined)
    n1.append(n2)
    const n5 = document.createElement('h1')
    n5.setAttribute('data-slot', "hero-product-title")
    const n6 = document.createTextNode('')
    n5.append(n6)
    const n7 = document.createComment('if')
    const n7show = toggle(n7, () => {
      const n8 = document.createElement('mark')
      n8.setAttribute('data-slot', "hero-product-mark")
      const n9 = document.createTextNode('')
      n8.append(n9)
      const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n10.setAttribute('viewBox', "0 0 300 20")
      n10.setAttribute('preserveAspectRatio', "none")
      n10.setAttribute('aria-hidden', "true")
      const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n11.setAttribute('d', "M4 14 C 60 5, 140 4, 296 9 M 30 17 C 110 11, 200 11, 270 14")
      n11.setAttribute('pathLength', "1")
      n10.append(n11)
      n8.append(n10)
      return { nodes: [n8], update: () => {
        n9.data = text(state.mark)
      } }
    }, undefined)
    n5.append(n7)
    const n12 = document.createTextNode('')
    n5.append(n12)
    n1.append(n5)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('p')
      n14.setAttribute('data-slot', "hero-product-subtitle")
      const n15 = document.createTextNode('')
      n14.append(n15)
      return { nodes: [n14], update: () => {
        n15.data = text(state.subtitle)
      } }
    }, undefined)
    n1.append(n13)
    const n16 = document.createElement('div')
    n16.setAttribute('data-slot', "hero-product-actions")
    const n17 = document.createElement('button')
    n17.setAttribute('type', "button")
    n17.setAttribute('data-slot', "button")
    n17.setAttribute('data-variant', "solid")
    n17.setAttribute('data-size', "lg")
    n17.addEventListener('click', () => controller.act('primary'))
    const n18 = document.createTextNode('')
    n17.append(n18)
    n16.append(n17)
    const n19 = document.createComment('if')
    const n19show = toggle(n19, () => {
      const n20 = document.createElement('button')
      n20.setAttribute('type', "button")
      n20.setAttribute('data-slot', "button")
      n20.setAttribute('data-variant', "outline")
      n20.setAttribute('data-size', "lg")
      n20.addEventListener('click', () => controller.act('secondary'))
      const n21 = document.createTextNode('')
      n20.append(n21)
      return { nodes: [n20], update: () => {
        n21.data = text(state.secondary)
      } }
    }, undefined)
    n16.append(n19)
    n1.append(n16)
    const n22 = document.createComment('if')
    const n22show = toggle(n22, () => {
      const n23 = document.createElement('p')
      n23.setAttribute('data-slot', "hero-product-note")
      const n24 = document.createTextNode('')
      n23.append(n24)
      return { nodes: [n23], update: () => {
        n24.data = text(state.note)
      } }
    }, undefined)
    n1.append(n22)
    n0.append(n1)
    const n25 = document.createElement('div')
    n25.setAttribute('data-slot', "hero-product-stage")
    const n26 = document.createElement('div')
    n26.setAttribute('data-slot', "app-window")
    n26.setAttribute('aria-hidden', "true")
    const n27 = document.createElement('div')
    n27.setAttribute('data-slot', "app-chrome")
    const n28 = document.createElement('i')
    n27.append(n28)
    const n29 = document.createElement('i')
    n27.append(n29)
    const n30 = document.createElement('i')
    n27.append(n30)
    const n31 = document.createComment('if')
    const n31show = toggle(n31, () => {
      const n32 = document.createElement('span')
      n32.setAttribute('data-slot', "app-url")
      const n33 = document.createTextNode('')
      n32.append(n33)
      return { nodes: [n32], update: () => {
        n33.data = text(state.app.url)
      } }
    }, undefined)
    n27.append(n31)
    n26.append(n27)
    const n34 = document.createElement('div')
    n34.setAttribute('data-slot', "app-body")
    const n35 = document.createElement('div')
    n35.setAttribute('data-slot', "app-side")
    const n36 = document.createElement('div')
    n36.setAttribute('data-slot', "app-brand")
    const n37 = document.createElement('b')
    const n38 = document.createTextNode('')
    n37.append(n38)
    n36.append(n37)
    const n39 = document.createElement('span')
    const n40 = document.createTextNode('')
    n39.append(n40)
    n36.append(n39)
    n35.append(n36)
    const n41 = document.createComment('each')
    const n41list = keyed(n41, (nv: any) => nv.id, (nv: any) => {
      const n42 = document.createElement('span')
      n42.setAttribute('data-slot', "app-nav")
      const n43 = document.createTextNode('')
      n42.append(n43)
      const update = (next: any) => {
        nv = next
        attr(n42, 'data-active', nv.active ? '' : undefined)
        n43.data = text(nv.label)
      }
      update(nv)
      return { node: n42, update }
    })
    n35.append(n41)
    n34.append(n35)
    const n44 = document.createElement('div')
    n44.setAttribute('data-slot', "app-main")
    const n45 = document.createElement('div')
    n45.setAttribute('data-slot', "app-head")
    const n46 = document.createElement('strong')
    const n47 = document.createTextNode('')
    n46.append(n47)
    n45.append(n46)
    const n48 = document.createComment('if')
    const n48show = toggle(n48, () => {
      const n49 = document.createElement('span')
      n49.setAttribute('data-slot', "app-action")
      const n50 = document.createTextNode('')
      n49.append(n50)
      return { nodes: [n49], update: () => {
        n50.data = text(state.app.action)
      } }
    }, undefined)
    n45.append(n48)
    n44.append(n45)
    const n51 = document.createComment('if')
    const n51show = toggle(n51, () => {
      const n52 = document.createElement('div')
      n52.setAttribute('data-slot', "app-stats")
      const n53 = document.createComment('each')
      const n53list = keyed(n53, (st: any) => st.id, (st: any) => {
        const n54 = document.createElement('div')
        n54.setAttribute('data-slot', "app-stat")
        const n55 = document.createElement('small')
        const n56 = document.createTextNode('')
        n55.append(n56)
        n54.append(n55)
        const n57 = document.createElement('b')
        const n58 = document.createTextNode('')
        n57.append(n58)
        n54.append(n57)
        const n59 = document.createComment('if')
        const n59show = toggle(n59, () => {
          const n60 = document.createElement('em')
          const n61 = document.createTextNode('')
          n60.append(n61)
          return { nodes: [n60], update: () => {
            n61.data = text(st.delta)
          } }
        }, undefined)
        n54.append(n59)
        const update = (next: any) => {
          st = next
          n54.style.setProperty('--i', text(st.index))
          n56.data = text(st.label)
          n58.data = text(st.value)
          n59show(Boolean(st.delta))
        }
        update(st)
        return { node: n54, update }
      })
      n52.append(n53)
      return { nodes: [n52], update: () => {
        n53list(state.app.stats)
      } }
    }, undefined)
    n44.append(n51)
    const n62 = document.createElement('div')
    n62.setAttribute('data-slot', "app-table")
    const n63 = document.createElement('div')
    n63.setAttribute('data-slot', "app-row")
    n63.setAttribute('data-head', "")
    const n64 = document.createComment('each')
    const n64list = keyed(n64, (co: any) => co.id, (co: any) => {
      const n65 = document.createElement('span')
      const n66 = document.createTextNode('')
      n65.append(n66)
      const update = (next: any) => {
        co = next
        n66.data = text(co.label)
      }
      update(co)
      return { node: n65, update }
    })
    n63.append(n64)
    n62.append(n63)
    const n67 = document.createComment('each')
    const n67list = keyed(n67, (rw: any) => rw.id, (rw: any) => {
      const n68 = document.createElement('div')
      n68.setAttribute('data-slot', "app-row")
      const n69 = document.createElement('span')
      n69.setAttribute('data-slot', "app-lead")
      const n70 = document.createElement('i')
      const n71 = document.createTextNode('')
      n70.append(n71)
      n69.append(n70)
      const n72 = document.createTextNode('')
      n69.append(n72)
      n68.append(n69)
      const n73 = document.createComment('each')
      const n73list = keyed(n73, (ce: any) => ce.id, (ce: any) => {
        const n74 = document.createElement('span')
        const n75 = document.createTextNode('')
        n74.append(n75)
        const update = (next: any) => {
          ce = next
          n75.data = text(ce.text)
        }
        update(ce)
        return { node: n74, update }
      })
      n68.append(n73)
      const n76 = document.createComment('if')
      const n76show = toggle(n76, () => {
        const n77 = document.createElement('span')
        const n78 = document.createElement('em')
        n78.setAttribute('data-slot', "app-status")
        const n79 = document.createTextNode('')
        n78.append(n79)
        n77.append(n78)
        return { nodes: [n77], update: () => {
          attr(n78, 'data-tone', rw.tone)
          n79.data = text(rw.status)
        } }
      }, undefined)
      n68.append(n76)
      const update = (next: any) => {
        rw = next
        n68.style.setProperty('--i', text(rw.index))
        n71.data = text(rw.avatar)
        n72.data = text(rw.lead)
        n73list(rw.cells)
        n76show(Boolean(rw.status))
      }
      update(rw)
      return { node: n68, update }
    })
    n62.append(n67)
    n44.append(n62)
    n34.append(n44)
    n26.append(n34)
    n25.append(n26)
    n0.append(n25)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2show(Boolean(state.badge))
      n6.data = text(state.before)
      n7show(Boolean(state.mark))
      n12.data = text(state.after)
      n13show(Boolean(state.subtitle))
      n18.data = text(state.primary)
      n19show(Boolean(state.secondary))
      n22show(Boolean(state.note))
      n31show(Boolean(state.app.url))
      n38.data = text(state.app.mark)
      n40.data = text(state.app.name)
      n41list(state.app.nav)
      n47.data = text(state.app.heading)
      n48show(Boolean(state.app.action))
      n51show(Boolean(state.app.hasStats))
      n64list(state.app.columns)
      n67list(state.app.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-product', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroProduct(tag = 'us-hero-product') {
  if (!customElements.get(tag)) customElements.define(tag, HeroProductElement)
}
