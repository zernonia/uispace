// Generated from registry/podcast-episodes/podcast-episodes.spec.mjs: edit the spec, then run `pnpm generate`.
// A podcast’s episodes: the latest leads large, and playing one lights an equaliser on its cover while its progress bar runs.
// <uv-podcast-episodes>: set `show`, `heading`, `episodes` as properties, listen for "play" (the event's detail).
import { createPodcastEpisodes, type Episode } from '@uiverse/core/blocks/podcast-episodes'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class PodcastEpisodesElement extends HTMLElement {

  #given?: Node[]
  #controller = createPodcastEpisodes({
    show: undefined as unknown as string,
    heading: undefined,
    episodes: [] as Episode[],
    onPlay: (detail) => this.dispatchEvent(new CustomEvent('play', { detail })),
  })
  #unsubscribe?: () => void

  #show: string = undefined as unknown as string
  get show(): string { return this.#show }
  set show(value: string) {
    this.#show = value
    this.#controller.setShow(value)
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #episodes: Episode[] = [] as Episode[]
  get episodes(): Episode[] { return this.#episodes }
  set episodes(value: Episode[]) {
    this.#episodes = value
    this.#controller.setEpisodes(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "podcast-episodes")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "podcast-episodes-head")
    const n2 = document.createElement('p')
    n2.setAttribute('data-slot', "block-eyebrow")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('h2')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (e: any) => e.id, (e: any) => {
      const n7 = document.createElement('article')
      n7.setAttribute('data-slot', "podcast-episodes-lead")
      const n8 = document.createElement('div')
      n8.setAttribute('data-slot', "podcast-episodes-cover")
      const n9 = document.createElement('b')
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "podcast-episodes-eq")
      n11.setAttribute('aria-hidden', "true")
      const n12 = document.createElement('i')
      n11.append(n12)
      const n13 = document.createElement('i')
      n11.append(n13)
      const n14 = document.createElement('i')
      n11.append(n14)
      const n15 = document.createElement('i')
      n11.append(n15)
      n8.append(n11)
      n7.append(n8)
      const n16 = document.createElement('div')
      n16.setAttribute('data-slot', "podcast-episodes-body")
      const n17 = document.createElement('small')
      const n18 = document.createTextNode('')
      n17.append(n18)
      const n19 = document.createTextNode(" · ")
      n17.append(n19)
      const n20 = document.createTextNode('')
      n17.append(n20)
      n16.append(n17)
      const n21 = document.createElement('h3')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n16.append(n21)
      const n23 = document.createElement('p')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n16.append(n23)
      const n25 = document.createElement('div')
      n25.setAttribute('data-slot', "podcast-episodes-bar")
      const n26 = document.createElement('button')
      n26.setAttribute('type', "button")
      n26.setAttribute('data-slot', "podcast-episodes-play")
      n26.addEventListener('click', () => controller.toggle(e.id))
      const n27 = document.createElement('i')
      n27.setAttribute('aria-hidden', "true")
      n26.append(n27)
      n25.append(n26)
      const n28 = document.createElement('span')
      n28.setAttribute('data-slot', "podcast-episodes-progress")
      n25.append(n28)
      const n29 = document.createElement('small')
      const n30 = document.createTextNode('')
      n29.append(n30)
      n25.append(n29)
      n16.append(n25)
      n7.append(n16)
      const update = (next: any) => {
        e = next
        attr(n7, 'data-playing', e.on ? '' : undefined)
        n7.style.setProperty('--hue', text(e.hue))
        n10.data = text(e.number)
        n18.data = text(e.no)
        n20.data = text(e.date)
        n22.data = text(e.title)
        n24.data = text(e.text)
        attr(n26, 'aria-pressed', e.on ? 'true' : 'false')
        attr(n26, 'aria-label', e.label)
        n28.style.setProperty('--pct', text(e.pct))
        n30.data = text(e.time)
      }
      update(e)
      return { node: n7, update }
    })
    n0.append(n6)
    const n31 = document.createElement('ol')
    n31.setAttribute('data-slot', "podcast-episodes-list")
    const n32 = document.createComment('each')
    const n32list = keyed(n32, (e: any) => e.id, (e: any) => {
      const n33 = document.createElement('li')
      const n34 = document.createElement('div')
      n34.setAttribute('data-slot', "podcast-episodes-thumb")
      const n35 = document.createElement('b')
      const n36 = document.createTextNode('')
      n35.append(n36)
      n34.append(n35)
      const n37 = document.createElement('span')
      n37.setAttribute('data-slot', "podcast-episodes-eq")
      n37.setAttribute('aria-hidden', "true")
      const n38 = document.createElement('i')
      n37.append(n38)
      const n39 = document.createElement('i')
      n37.append(n39)
      const n40 = document.createElement('i')
      n37.append(n40)
      const n41 = document.createElement('i')
      n37.append(n41)
      n34.append(n37)
      n33.append(n34)
      const n42 = document.createElement('div')
      n42.setAttribute('data-slot', "podcast-episodes-row")
      const n43 = document.createElement('b')
      const n44 = document.createTextNode('')
      n43.append(n44)
      n42.append(n43)
      const n45 = document.createElement('small')
      const n46 = document.createTextNode('')
      n45.append(n46)
      const n47 = document.createTextNode(" · ")
      n45.append(n47)
      const n48 = document.createTextNode('')
      n45.append(n48)
      n42.append(n45)
      const n49 = document.createElement('span')
      n49.setAttribute('data-slot', "podcast-episodes-progress")
      n42.append(n49)
      n33.append(n42)
      const n50 = document.createElement('button')
      n50.setAttribute('type', "button")
      n50.setAttribute('data-slot', "podcast-episodes-play")
      n50.addEventListener('click', () => controller.toggle(e.id))
      const n51 = document.createElement('i')
      n51.setAttribute('aria-hidden', "true")
      n50.append(n51)
      n33.append(n50)
      const update = (next: any) => {
        e = next
        attr(n33, 'data-playing', e.on ? '' : undefined)
        n33.style.setProperty('--hue', text(e.hue))
        n33.style.setProperty('--i', text(e.i))
        n36.data = text(e.number)
        n44.data = text(e.title)
        n46.data = text(e.date)
        n48.data = text(e.time)
        n49.style.setProperty('--pct', text(e.pct))
        attr(n50, 'aria-pressed', e.on ? 'true' : 'false')
        attr(n50, 'aria-label', e.label)
      }
      update(e)
      return { node: n33, update }
    })
    n31.append(n32)
    n0.append(n31)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      n3.data = text(state.show)
      n5.data = text(state.heading)
      n6list(state.lead)
      n32list(state.rest)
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

export function definePodcastEpisodes(tag = 'uv-podcast-episodes') {
  if (!customElements.get(tag)) customElements.define(tag, PodcastEpisodesElement)
}
