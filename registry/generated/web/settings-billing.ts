// Generated from registry/settings-billing/settings-billing.spec.mjs: edit the spec, then run `pnpm generate`.
// Billing settings: the current plan with a switcher whose highlight slides across the plans, the card on file, and invoices to download.
// <us-settings-billing>: set `plans`, `plan`, `card`, `invoices`, `renews`, `currency` as properties, listen for "changeplan", "download" (the event's detail).
import { createSettingsBilling, type BillingPlan, type Invoice } from '@uispace/core/blocks/settings-billing'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class SettingsBillingElement extends HTMLElement {

  #controller = createSettingsBilling({
    plans: [] as BillingPlan[],
    plan: undefined as unknown as string,
    card: undefined,
    invoices: [] as Invoice[],
    renews: undefined,
    currency: undefined,
    onChangePlan: (detail) => this.dispatchEvent(new CustomEvent('changeplan', { detail })),
    onDownload: (detail) => this.dispatchEvent(new CustomEvent('download', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #plans: BillingPlan[] = [] as BillingPlan[]
  get plans(): BillingPlan[] { return this.#plans }
  set plans(value: BillingPlan[]) {
    this.#plans = value
    this.#controller.setPlans(value)
  }

  #plan: string = undefined as unknown as string
  get plan(): string { return this.#plan }
  set plan(value: string) {
    this.#plan = value
    this.#controller.setPlan(value)
  }

  #card?: { brand: string; last4: string; expires: string }
  get card(): { brand: string; last4: string; expires: string } | undefined { return this.#card }
  set card(value: { brand: string; last4: string; expires: string } | undefined) {
    this.#card = value
    this.#controller.setCard(value)
  }

  #invoices: Invoice[] = [] as Invoice[]
  get invoices(): Invoice[] { return this.#invoices }
  set invoices(value: Invoice[]) {
    this.#invoices = value
    this.#controller.setInvoices(value)
  }

  #renews?: string
  get renews(): string | undefined { return this.#renews }
  set renews(value: string | undefined) {
    this.#renews = value
    this.#controller.setRenews(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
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
    n0.setAttribute('data-slot', "settings-billing")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "settings-billing-grid")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "settings-billing-plan")
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "settings-billing-current")
    const n4 = document.createElement('span')
    const n5 = document.createElement('small')
    const n6 = document.createTextNode("Current plan")
    n5.append(n6)
    n4.append(n5)
    const n7 = document.createElement('b')
    const n8 = document.createTextNode('')
    n7.append(n8)
    n4.append(n7)
    const n9 = document.createElement('small')
    const n10 = document.createTextNode('')
    n9.append(n10)
    const n11 = document.createTextNode(" per month")
    n9.append(n11)
    const n12 = document.createComment('if')
    const n12show = toggle(n12, () => {
      const n13 = document.createElement('span')
      const n14 = document.createTextNode(" · renews ")
      n13.append(n14)
      const n15 = document.createTextNode('')
      n13.append(n15)
      return { nodes: [n13], update: () => {
        n15.data = text(state.renews)
      } }
    }, undefined)
    n9.append(n12)
    n4.append(n9)
    n3.append(n4)
    const n16 = document.createElement('button')
    n16.setAttribute('type', "button")
    n16.setAttribute('data-slot', "button")
    n16.setAttribute('data-variant', "outline")
    n16.setAttribute('data-size', "sm")
    n16.addEventListener('click', () => controller.change())
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('span')
      const n19 = document.createTextNode("Cancel")
      n18.append(n19)
      return { nodes: [n18], update: () => {
      } }
    }, () => {
      const n20 = document.createElement('span')
      const n21 = document.createTextNode("Change plan")
      n20.append(n21)
      return { nodes: [n20], update: () => {
      } }
    })
    n16.append(n17)
    n3.append(n16)
    n2.append(n3)
    const n22 = document.createComment('if')
    const n22show = toggle(n22, () => {
      const n23 = document.createElement('div')
      n23.setAttribute('data-slot', "settings-billing-choose")
      const n24 = document.createElement('ui-radio-group')
      n24.setAttribute('data-part', "settings-billing-plans")
      n24.setAttribute('data-variant', "tiles")
      n24.setAttribute('aria-label', "Plan")
      n24.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.pick($value) })
      const n25 = document.createElement('span')
      n25.setAttribute('data-slot', "settings-billing-glow")
      n25.setAttribute('aria-hidden', "true")
      n24.append(n25)
      const n26 = document.createComment('each')
      const n26list = keyed(n26, (x: any) => x.id, (x: any) => {
        const n27 = document.createElement('ui-radio')
        const n28 = document.createElement('b')
        const n29 = document.createTextNode('')
        n28.append(n29)
        n27.append(n28)
        const n30 = document.createElement('span')
        const n31 = document.createTextNode('')
        n30.append(n31)
        const n32 = document.createElement('small')
        const n33 = document.createTextNode("/mo")
        n32.append(n33)
        n30.append(n32)
        n27.append(n30)
        const n34 = document.createElement('small')
        const n35 = document.createTextNode('')
        n34.append(n35)
        n27.append(n34)
        const n36 = document.createComment('if')
        const n36show = toggle(n36, () => {
          const n37 = document.createElement('em')
          const n38 = document.createTextNode("Current")
          n37.append(n38)
          return { nodes: [n37], update: () => {
          } }
        }, undefined)
        n27.append(n36)
        const update = (next: any) => {
          x = next
          n29.data = text(x.name)
          n31.data = text(x.money)
          n35.data = text(x.text)
          n36show(Boolean(x.current))
          if ('value' in n27) { const n27$value = x.id; queueMicrotask(() => { if ((n27 as any).value !== n27$value) (n27 as any).value = n27$value }) } else attr(n27, 'value', x.id)
        }
        update(x)
        return { node: n27, update }
      })
      n24.append(n26)
      n23.append(n24)
      const n39 = document.createElement('button')
      n39.setAttribute('type', "button")
      n39.setAttribute('data-slot', "button")
      n39.setAttribute('data-variant', "solid")
      n39.setAttribute('data-agent-confirm', "Change the subscription to the chosen plan.")
      n39.addEventListener('click', () => controller.confirm())
      const n40 = document.createTextNode("Switch plan")
      n39.append(n40)
      n23.append(n39)
      return { nodes: [n23], update: () => {
        n24.style.setProperty('--at', text(state.at))
        n24.style.setProperty('--n', text(state.count))
        n26list(state.plans)
        if ('value' in n24) { const n24$value = state.planPick; queueMicrotask(() => { if ((n24 as any).value !== n24$value) (n24 as any).value = n24$value }) } else attr(n24, 'value', state.planPick)
        n39.toggleAttribute('disabled', Boolean(state.same))
      } }
    }, undefined)
    n2.append(n22)
    n1.append(n2)
    const n41 = document.createComment('each')
    const n41list = keyed(n41, (c: any) => c.id, (c: any) => {
      const n42 = document.createElement('div')
      n42.setAttribute('data-slot', "settings-billing-card")
      const n43 = document.createElement('small')
      const n44 = document.createTextNode("Payment method")
      n43.append(n44)
      n42.append(n43)
      const n45 = document.createElement('div')
      n45.setAttribute('data-slot', "settings-billing-cc")
      const n46 = document.createElement('i')
      n46.setAttribute('aria-hidden', "true")
      n45.append(n46)
      const n47 = document.createElement('b')
      const n48 = document.createTextNode('')
      n47.append(n48)
      const n49 = document.createTextNode(" ending ")
      n47.append(n49)
      const n50 = document.createTextNode('')
      n47.append(n50)
      n45.append(n47)
      const n51 = document.createElement('small')
      const n52 = document.createTextNode("Expires ")
      n51.append(n52)
      const n53 = document.createTextNode('')
      n51.append(n53)
      n45.append(n51)
      n42.append(n45)
      const update = (next: any) => {
        c = next
        attr(n45, 'data-brand', c.brandId)
        n48.data = text(c.brand)
        n50.data = text(c.last4)
        n53.data = text(c.expires)
      }
      update(c)
      return { node: n42, update }
    })
    n1.append(n41)
    const n54 = document.createElement('div')
    n54.setAttribute('data-slot', "settings-billing-invoices")
    const n55 = document.createElement('h3')
    const n56 = document.createTextNode("Invoices")
    n55.append(n56)
    n54.append(n55)
    const n57 = document.createElement('ul')
    const n58 = document.createComment('each')
    const n58list = keyed(n58, (v: any) => v.id, (v: any) => {
      const n59 = document.createElement('li')
      const n60 = document.createElement('span')
      const n61 = document.createTextNode('')
      n60.append(n61)
      n59.append(n60)
      const n62 = document.createElement('span')
      n62.setAttribute('data-slot', "settings-billing-status")
      const n63 = document.createTextNode('')
      n62.append(n63)
      n59.append(n62)
      const n64 = document.createElement('b')
      const n65 = document.createTextNode('')
      n64.append(n65)
      n59.append(n64)
      const n66 = document.createElement('button')
      n66.setAttribute('type', "button")
      n66.setAttribute('data-slot', "settings-billing-download")
      n66.addEventListener('click', () => controller.download(v.id))
      n59.append(n66)
      const update = (next: any) => {
        v = next
        n59.style.setProperty('--i', text(v.i))
        n61.data = text(v.date)
        attr(n62, 'data-due', v.due ? '' : undefined)
        n63.data = text(v.word)
        n65.data = text(v.money)
        attr(n66, 'aria-label', v.label)
      }
      update(v)
      return { node: n59, update }
    })
    n57.append(n58)
    n54.append(n57)
    n1.append(n54)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n2, 'data-changing', state.changing ? '' : undefined)
      n8.data = text(state.name)
      n10.data = text(state.price)
      n12show(Boolean(state.renews))
      attr(n16, 'aria-expanded', state.changing ? 'true' : 'false')
      n17show(Boolean(state.changing))
      n22show(Boolean(state.changing))
      n41list(state.card)
      n58list(state.invoices)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-billing', controller: controller, agent: {'actions':{'change':'Open the plan switcher.','pick':'Choose a plan in the switcher: pass its id.','confirm':'Change the subscription to the chosen plan.','download':'Download an invoice: pass its id.'},'confirm':{'confirm':'Change the subscription to the chosen plan.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSettingsBilling(tag = 'us-settings-billing') {
  if (!customElements.get(tag)) customElements.define(tag, SettingsBillingElement)
}
