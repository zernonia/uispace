// Generated from registry/settings-profile/settings-profile.spec.mjs: edit the spec, then run `pnpm generate`.
// A profile form: any edit brings up a bar from the bottom with Reset and Save, saving flashes a tick, and the avatar’s colour comes from swatches.
// <us-settings-profile>: set `profile`, `hues` as properties, listen for "save" (the event's detail).
import { createSettingsProfile, type Profile } from '@uispace/core/blocks/settings-profile'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class SettingsProfileElement extends HTMLElement {

  #controller = createSettingsProfile({
    profile: undefined as unknown as Profile,
    hues: undefined,
    onSave: (detail) => this.dispatchEvent(new CustomEvent('save', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #profile: Profile = undefined as unknown as Profile
  get profile(): Profile { return this.#profile }
  set profile(value: Profile) {
    this.#profile = value
    this.#controller.setProfile(value)
  }

  #hues?: number[]
  get hues(): number[] | undefined { return this.#hues }
  set hues(value: number[] | undefined) {
    this.#hues = value
    this.#controller.setHues(value)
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
    n0.setAttribute('data-slot', "settings-profile")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('form')
    n1.setAttribute('data-slot', "settings-profile-card")
    const n2 = document.createElement('header')
    const n3 = document.createElement('h2')
    const n4 = document.createTextNode("Profile")
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('p')
    const n6 = document.createTextNode("How others see you across the workspace.")
    n5.append(n6)
    n2.append(n5)
    n1.append(n2)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "settings-profile-avatar")
    const n8 = document.createElement('span')
    n8.setAttribute('data-slot', "settings-profile-face")
    n8.setAttribute('aria-hidden', "true")
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('img')
      n10.setAttribute('data-slot', "settings-profile-image")
      n10.setAttribute('alt', "")
      n10.setAttribute('draggable', "false")
      n10.setAttribute('decoding', "async")
      return { nodes: [n10], update: () => {
        attr(n10, 'src', state.avatar)
      } }
    }, undefined)
    n8.append(n9)
    const n11 = document.createTextNode('')
    n8.append(n11)
    n7.append(n8)
    const n12 = document.createElement('div')
    const n13 = document.createElement('b')
    const n14 = document.createTextNode('')
    n13.append(n14)
    n12.append(n13)
    const n15 = document.createElement('ui-radio-group')
    n15.setAttribute('data-part', "settings-profile-hues")
    n15.setAttribute('data-variant', "swatches")
    n15.setAttribute('aria-label', "Avatar colour")
    n15.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.hue($value) })
    const n16 = document.createComment('each')
    const n16list = keyed(n16, (h: any) => h.id, (h: any) => {
      const n17 = document.createElement('ui-radio')
      const update = (next: any) => {
        h = next
        attr(n17, 'aria-label', h.label)
        n17.style.setProperty('--hue', text(h.h))
        if ('value' in n17) { const n17$value = h.id; queueMicrotask(() => { if ((n17 as any).value !== n17$value) (n17 as any).value = n17$value }) } else attr(n17, 'value', h.id)
      }
      update(h)
      return { node: n17, update }
    })
    n15.append(n16)
    n12.append(n15)
    n7.append(n12)
    n1.append(n7)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "settings-profile-fields")
    const n19 = document.createElement('label')
    n19.setAttribute('data-slot', "settings-profile-field")
    const n20 = document.createElement('span')
    const n21 = document.createTextNode("Name")
    n20.append(n21)
    n19.append(n20)
    const n22 = document.createElement('input')
    n22.setAttribute('name', "name")
    n22.setAttribute('autocomplete', "name")
    n19.append(n22)
    n18.append(n19)
    const n23 = document.createElement('label')
    n23.setAttribute('data-slot', "settings-profile-field")
    const n24 = document.createElement('span')
    const n25 = document.createTextNode("Username")
    n24.append(n25)
    n23.append(n24)
    const n26 = document.createElement('span')
    n26.setAttribute('data-slot', "settings-profile-at")
    const n27 = document.createElement('i')
    const n28 = document.createTextNode("@")
    n27.append(n28)
    n26.append(n27)
    const n29 = document.createElement('input')
    n29.setAttribute('name', "username")
    n29.setAttribute('autocomplete', "username")
    n26.append(n29)
    n23.append(n26)
    n18.append(n23)
    const n30 = document.createElement('label')
    n30.setAttribute('data-slot', "settings-profile-field")
    const n31 = document.createElement('span')
    const n32 = document.createTextNode("Email")
    n31.append(n32)
    n30.append(n31)
    const n33 = document.createElement('input')
    n33.setAttribute('name', "email")
    n33.setAttribute('type', "email")
    n33.setAttribute('autocomplete', "email")
    n30.append(n33)
    n18.append(n30)
    const n34 = document.createElement('label')
    n34.setAttribute('data-slot', "settings-profile-field")
    n34.setAttribute('data-wide', "")
    const n35 = document.createElement('span')
    const n36 = document.createTextNode("Bio")
    n35.append(n36)
    n34.append(n35)
    const n37 = document.createElement('textarea')
    n37.setAttribute('name', "bio")
    n34.append(n37)
    n18.append(n34)
    n1.append(n18)
    const n38 = document.createElement('div')
    n38.setAttribute('data-slot', "settings-profile-bar")
    n38.setAttribute('role', "region")
    n38.setAttribute('aria-label', "Unsaved changes")
    const n39 = document.createElement('span')
    const n40 = document.createTextNode("You have unsaved changes")
    n39.append(n40)
    n38.append(n39)
    const n41 = document.createElement('button')
    n41.setAttribute('type', "button")
    n41.setAttribute('data-slot', "button")
    n41.setAttribute('data-variant', "ghost")
    n41.setAttribute('data-size', "sm")
    n41.addEventListener('click', () => controller.reset())
    const n42 = document.createTextNode("Reset")
    n41.append(n42)
    n38.append(n41)
    const n43 = document.createElement('button')
    n43.setAttribute('type', "button")
    n43.setAttribute('data-slot', "button")
    n43.setAttribute('data-variant', "solid")
    n43.setAttribute('data-size', "sm")
    n43.addEventListener('click', () => controller.save())
    const n44 = document.createTextNode("Save")
    n43.append(n44)
    n38.append(n43)
    n1.append(n38)
    const n45 = document.createComment('if')
    const n45show = toggle(n45, () => {
      const n46 = document.createElement('p')
      n46.setAttribute('data-slot', "settings-profile-saved")
      n46.setAttribute('role', "status")
      const n47 = document.createElement('i')
      n47.setAttribute('aria-hidden', "true")
      n46.append(n47)
      const n48 = document.createTextNode("Profile saved")
      n46.append(n48)
      return { nodes: [n46], update: () => {
      } }
    }, undefined)
    n1.append(n45)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'data-dirty', state.dirty ? '' : undefined)
      n8.style.setProperty('--hue', text(state.hue))
      n9show(Boolean(state.avatar))
      n11.data = text(state.initials)
      n14.data = text(state.shown)
      n16list(state.hues)
      if ('value' in n15) { const n15$value = state.huePick; queueMicrotask(() => { if ((n15 as any).value !== n15$value) (n15 as any).value = n15$value }) } else attr(n15, 'value', state.huePick)
      n45show(Boolean(state.saved))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-profile', controller: controller, agent: {'actions':{'hue':'Set the avatar colour: pass a hue, 0 to 360.','reset':'Put the form back as it was.','save':'Save the profile.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSettingsProfile(tag = 'us-settings-profile') {
  if (!customElements.get(tag)) customElements.define(tag, SettingsProfileElement)
}
