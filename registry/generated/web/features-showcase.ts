// Generated from registry/features-showcase/features-showcase.spec.mjs: edit the spec, then run `pnpm generate`.
// Features beside the product: pick one and the app’s screen for it slides in. It moves on by itself, a bar filling under the current feature, and pauses while you look.
// <us-features-showcase>: set `eyebrow`, `title`, `subtitle`, `items`, `interval` as properties, listen for  (the event's detail).
import { createFeaturesShowcase, type ShowcaseItem } from '@uispace/core/blocks/features-showcase'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FeaturesShowcaseElement extends HTMLElement {

  #controller = createFeaturesShowcase({
    eyebrow: undefined,
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as ShowcaseItem[],
    interval: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #eyebrow?: string
  get eyebrow(): string | undefined { return this.#eyebrow }
  set eyebrow(value: string | undefined) {
    this.#eyebrow = value
    this.#controller.setEyebrow(value)
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #items: ShowcaseItem[] = [] as ShowcaseItem[]
  get items(): ShowcaseItem[] { return this.#items }
  set items(value: ShowcaseItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #interval?: number
  get interval(): number | undefined { return this.#interval }
  set interval(value: number | undefined) {
    this.#interval = value
    this.#controller.setInterval(value)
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
    n0.setAttribute('data-slot', "features-showcase")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "features-showcase-head")
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('p')
      n3.setAttribute('data-slot', "block-eyebrow")
      const n4 = document.createTextNode('')
      n3.append(n4)
      return { nodes: [n3], update: () => {
        n4.data = text(state.eyebrow)
      } }
    }, undefined)
    n1.append(n2)
    const n5 = document.createElement('h2')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n1.append(n5)
    const n7 = document.createComment('if')
    const n7show = toggle(n7, () => {
      const n8 = document.createElement('p')
      const n9 = document.createTextNode('')
      n8.append(n9)
      return { nodes: [n8], update: () => {
        n9.data = text(state.subtitle)
      } }
    }, undefined)
    n1.append(n7)
    n0.append(n1)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "features-showcase-layout")
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "features-showcase-list")
    n11.setAttribute('role', "tablist")
    n11.setAttribute('aria-label', "Features")
    n11.setAttribute('aria-orientation', "vertical")
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (t: any) => t.id, (t: any) => {
      const n13 = document.createElement('button')
      n13.setAttribute('type', "button")
      n13.setAttribute('role', "tab")
      n13.setAttribute('data-slot', "features-showcase-tab")
      n13.addEventListener('click', () => controller.select(t.id))
      const n14 = document.createElement('strong')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n13.append(n14)
      const n16 = document.createElement('span')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n13.append(n16)
      const n18 = document.createElement('i')
      n18.setAttribute('data-slot', "features-showcase-progress")
      n18.setAttribute('aria-hidden', "true")
      n13.append(n18)
      const update = (next: any) => {
        t = next
        attr(n13, 'data-id', t.id)
        attr(n13, 'aria-selected', t.active ? 'true' : 'false')
        attr(n13, 'tabindex', t.active ? 0 : -1)
        n15.data = text(t.title)
        n17.data = text(t.text)
      }
      update(t)
      return { node: n13, update }
    })
    n11.append(n12)
    n10.append(n11)
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "features-showcase-stage")
    n19.setAttribute('role', "tabpanel")
    n19.setAttribute('aria-label', "Preview")
    const n20 = document.createComment('each')
    const n20list = keyed(n20, (sc: any) => sc.id, (sc: any) => {
      const n21 = document.createElement('div')
      n21.setAttribute('data-slot', "features-showcase-screen")
      const n22 = document.createElement('div')
      n22.setAttribute('data-slot', "app-window")
      n22.setAttribute('aria-hidden', "true")
      const n23 = document.createElement('div')
      n23.setAttribute('data-slot', "app-chrome")
      const n24 = document.createElement('i')
      n23.append(n24)
      const n25 = document.createElement('i')
      n23.append(n25)
      const n26 = document.createElement('i')
      n23.append(n26)
      const n27 = document.createComment('if')
      const n27show = toggle(n27, () => {
        const n28 = document.createElement('span')
        n28.setAttribute('data-slot', "app-url")
        const n29 = document.createTextNode('')
        n28.append(n29)
        return { nodes: [n28], update: () => {
          n29.data = text(sc.app.url)
        } }
      }, undefined)
      n23.append(n27)
      n22.append(n23)
      const n30 = document.createElement('div')
      n30.setAttribute('data-slot', "app-body")
      const n31 = document.createElement('div')
      n31.setAttribute('data-slot', "app-side")
      const n32 = document.createElement('div')
      n32.setAttribute('data-slot', "app-brand")
      const n33 = document.createElement('b')
      const n34 = document.createTextNode('')
      n33.append(n34)
      n32.append(n33)
      const n35 = document.createElement('span')
      const n36 = document.createTextNode('')
      n35.append(n36)
      n32.append(n35)
      n31.append(n32)
      const n37 = document.createComment('each')
      const n37list = keyed(n37, (nv: any) => nv.id, (nv: any) => {
        const n38 = document.createElement('span')
        n38.setAttribute('data-slot', "app-nav")
        const n39 = document.createTextNode('')
        n38.append(n39)
        const update = (next: any) => {
          nv = next
          attr(n38, 'data-active', nv.active ? '' : undefined)
          n39.data = text(nv.label)
        }
        update(nv)
        return { node: n38, update }
      })
      n31.append(n37)
      n30.append(n31)
      const n40 = document.createElement('div')
      n40.setAttribute('data-slot', "app-main")
      const n41 = document.createElement('div')
      n41.setAttribute('data-slot', "app-head")
      const n42 = document.createElement('strong')
      const n43 = document.createTextNode('')
      n42.append(n43)
      n41.append(n42)
      const n44 = document.createComment('if')
      const n44show = toggle(n44, () => {
        const n45 = document.createElement('span')
        n45.setAttribute('data-slot', "app-action")
        const n46 = document.createTextNode('')
        n45.append(n46)
        return { nodes: [n45], update: () => {
          n46.data = text(sc.app.action)
        } }
      }, undefined)
      n41.append(n44)
      n40.append(n41)
      const n47 = document.createComment('if')
      const n47show = toggle(n47, () => {
        const n48 = document.createElement('div')
        n48.setAttribute('data-slot', "app-stats")
        const n49 = document.createComment('each')
        const n49list = keyed(n49, (st: any) => st.id, (st: any) => {
          const n50 = document.createElement('div')
          n50.setAttribute('data-slot', "app-stat")
          const n51 = document.createElement('small')
          const n52 = document.createTextNode('')
          n51.append(n52)
          n50.append(n51)
          const n53 = document.createElement('b')
          const n54 = document.createTextNode('')
          n53.append(n54)
          n50.append(n53)
          const n55 = document.createComment('if')
          const n55show = toggle(n55, () => {
            const n56 = document.createElement('em')
            const n57 = document.createTextNode('')
            n56.append(n57)
            return { nodes: [n56], update: () => {
              n57.data = text(st.delta)
            } }
          }, undefined)
          n50.append(n55)
          const update = (next: any) => {
            st = next
            n50.style.setProperty('--i', text(st.index))
            n52.data = text(st.label)
            n54.data = text(st.value)
            n55show(Boolean(st.delta))
          }
          update(st)
          return { node: n50, update }
        })
        n48.append(n49)
        return { nodes: [n48], update: () => {
          n49list(sc.app.stats)
        } }
      }, undefined)
      n40.append(n47)
      const n58 = document.createElement('div')
      n58.setAttribute('data-slot', "app-table")
      const n59 = document.createElement('div')
      n59.setAttribute('data-slot', "app-row")
      n59.setAttribute('data-head', "")
      const n60 = document.createComment('each')
      const n60list = keyed(n60, (co: any) => co.id, (co: any) => {
        const n61 = document.createElement('span')
        const n62 = document.createTextNode('')
        n61.append(n62)
        const update = (next: any) => {
          co = next
          n62.data = text(co.label)
        }
        update(co)
        return { node: n61, update }
      })
      n59.append(n60)
      n58.append(n59)
      const n63 = document.createComment('each')
      const n63list = keyed(n63, (rw: any) => rw.id, (rw: any) => {
        const n64 = document.createElement('div')
        n64.setAttribute('data-slot', "app-row")
        const n65 = document.createElement('span')
        n65.setAttribute('data-slot', "app-lead")
        const n66 = document.createElement('i')
        const n67 = document.createTextNode('')
        n66.append(n67)
        n65.append(n66)
        const n68 = document.createTextNode('')
        n65.append(n68)
        n64.append(n65)
        const n69 = document.createComment('each')
        const n69list = keyed(n69, (ce: any) => ce.id, (ce: any) => {
          const n70 = document.createElement('span')
          const n71 = document.createTextNode('')
          n70.append(n71)
          const update = (next: any) => {
            ce = next
            n71.data = text(ce.text)
          }
          update(ce)
          return { node: n70, update }
        })
        n64.append(n69)
        const n72 = document.createComment('if')
        const n72show = toggle(n72, () => {
          const n73 = document.createElement('span')
          const n74 = document.createElement('em')
          n74.setAttribute('data-slot', "app-status")
          const n75 = document.createTextNode('')
          n74.append(n75)
          n73.append(n74)
          return { nodes: [n73], update: () => {
            attr(n74, 'data-tone', rw.tone)
            n75.data = text(rw.status)
          } }
        }, undefined)
        n64.append(n72)
        const update = (next: any) => {
          rw = next
          n64.style.setProperty('--i', text(rw.index))
          n67.data = text(rw.avatar)
          n68.data = text(rw.lead)
          n69list(rw.cells)
          n72show(Boolean(rw.status))
        }
        update(rw)
        return { node: n64, update }
      })
      n58.append(n63)
      n40.append(n58)
      n30.append(n40)
      n22.append(n30)
      n21.append(n22)
      const update = (next: any) => {
        sc = next
        attr(n21, 'data-side', sc.side)
        n27show(Boolean(sc.app.url))
        n34.data = text(sc.app.mark)
        n36.data = text(sc.app.name)
        n37list(sc.app.nav)
        n43.data = text(sc.app.heading)
        n44show(Boolean(sc.app.action))
        n47show(Boolean(sc.app.hasStats))
        n60list(sc.app.columns)
        n63list(sc.app.rows)
      }
      update(sc)
      return { node: n21, update }
    })
    n19.append(n20)
    n10.append(n19)
    n0.append(n10)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'data-paused', state.paused ? '' : undefined)
      attr(n0, 'data-auto', state.auto ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--duration', text(state.duration))
      n2show(Boolean(state.eyebrow))
      n6.data = text(state.title)
      n7show(Boolean(state.subtitle))
      n12list(state.tabs)
      n20list(state.screens)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-showcase', controller: controller, agent: {'actions':{'select':'Show one feature: pass its id. This stops the rotation.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFeaturesShowcase(tag = 'us-features-showcase') {
  if (!customElements.get(tag)) customElements.define(tag, FeaturesShowcaseElement)
}
