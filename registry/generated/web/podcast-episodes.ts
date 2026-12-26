// Generated from registry/podcast-episodes/podcast-episodes.spec.mjs: edit the spec, then run `pnpm generate`.
// A podcast’s episodes: the latest leads large, and playing one lights an equaliser on its cover while its progress bar runs.
// <us-podcast-episodes>: set `show`, `heading`, `episodes` as properties, listen for "play" (the event's detail).
import { createPodcastEpisodes, type Episode } from '@uispace/core/blocks/podcast-episodes'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class PodcastEpisodesElement extends HTMLElement {

  #controller = createPodcastEpisodes({
    show: undefined as unknown as string,
    heading: undefined,
    episodes: [] as Episode[],
    onPlay: (detail) => this.dispatchEvent(new CustomEvent('play', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "podcast-episodes")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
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
      const n9 = document.createComment('if')
      const n9show = toggle(n9, () => {
        const n10 = document.createElement('img')
        n10.setAttribute('data-slot', "podcast-episodes-image")
        n10.setAttribute('alt', "")
        n10.setAttribute('draggable', "false")
        n10.setAttribute('decoding', "async")
        return { nodes: [n10], update: () => {
          attr(n10, 'src', e.image)
        } }
      }, undefined)
      n8.append(n9)
      const n11 = document.createElement('b')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n8.append(n11)
      const n13 = document.createElement('span')
      n13.setAttribute('data-slot', "podcast-episodes-eq")
      n13.setAttribute('aria-hidden', "true")
      const n14 = document.createElement('i')
      n13.append(n14)
      const n15 = document.createElement('i')
      n13.append(n15)
      const n16 = document.createElement('i')
      n13.append(n16)
      const n17 = document.createElement('i')
      n13.append(n17)
      n8.append(n13)
      n7.append(n8)
      const n18 = document.createElement('div')
      n18.setAttribute('data-slot', "podcast-episodes-body")
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      const n21 = document.createTextNode(" · ")
      n19.append(n21)
      const n22 = document.createTextNode('')
      n19.append(n22)
      n18.append(n19)
      const n23 = document.createElement('h3')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n18.append(n23)
      const n25 = document.createElement('p')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n18.append(n25)
      const n27 = document.createElement('div')
      n27.setAttribute('data-slot', "podcast-episodes-bar")
      const n28 = document.createElement('button')
      n28.setAttribute('type', "button")
      n28.setAttribute('data-slot', "podcast-episodes-play")
      n28.addEventListener('click', () => controller.toggle(e.id))
      const n29 = document.createElement('i')
      n29.setAttribute('aria-hidden', "true")
      n28.append(n29)
      n27.append(n28)
      const n30 = document.createElement('span')
      n30.setAttribute('data-slot', "podcast-episodes-progress")
      n27.append(n30)
      const n31 = document.createElement('small')
      const n32 = document.createTextNode('')
      n31.append(n32)
      n27.append(n31)
      n18.append(n27)
      n7.append(n18)
      const update = (next: any) => {
        e = next
        attr(n7, 'data-playing', e.on ? '' : undefined)
        n7.style.setProperty('--hue', text(e.hue))
        n9show(Boolean(e.image))
        n12.data = text(e.number)
        n20.data = text(e.no)
        n22.data = text(e.date)
        n24.data = text(e.title)
        n26.data = text(e.text)
        attr(n28, 'aria-pressed', e.on ? 'true' : 'false')
        attr(n28, 'aria-label', e.label)
        n30.style.setProperty('--pct', text(e.pct))
        n32.data = text(e.time)
      }
      update(e)
      return { node: n7, update }
    })
    n0.append(n6)
    const n33 = document.createElement('ol')
    n33.setAttribute('data-slot', "podcast-episodes-list")
    const n34 = document.createComment('each')
    const n34list = keyed(n34, (e: any) => e.id, (e: any) => {
      const n35 = document.createElement('li')
      const n36 = document.createElement('div')
      n36.setAttribute('data-slot', "podcast-episodes-thumb")
      const n37 = document.createComment('if')
      const n37show = toggle(n37, () => {
        const n38 = document.createElement('img')
        n38.setAttribute('data-slot', "podcast-episodes-image")
        n38.setAttribute('alt', "")
        n38.setAttribute('draggable', "false")
        n38.setAttribute('decoding', "async")
        return { nodes: [n38], update: () => {
          attr(n38, 'src', e.image)
        } }
      }, undefined)
      n36.append(n37)
      const n39 = document.createElement('b')
      const n40 = document.createTextNode('')
      n39.append(n40)
      n36.append(n39)
      const n41 = document.createElement('span')
      n41.setAttribute('data-slot', "podcast-episodes-eq")
      n41.setAttribute('aria-hidden', "true")
      const n42 = document.createElement('i')
      n41.append(n42)
      const n43 = document.createElement('i')
      n41.append(n43)
      const n44 = document.createElement('i')
      n41.append(n44)
      const n45 = document.createElement('i')
      n41.append(n45)
      n36.append(n41)
      n35.append(n36)
      const n46 = document.createElement('div')
      n46.setAttribute('data-slot', "podcast-episodes-row")
      const n47 = document.createElement('b')
      const n48 = document.createTextNode('')
      n47.append(n48)
      n46.append(n47)
      const n49 = document.createElement('small')
      const n50 = document.createTextNode('')
      n49.append(n50)
      const n51 = document.createTextNode(" · ")
      n49.append(n51)
      const n52 = document.createTextNode('')
      n49.append(n52)
      n46.append(n49)
      const n53 = document.createElement('span')
      n53.setAttribute('data-slot', "podcast-episodes-progress")
      n46.append(n53)
      n35.append(n46)
      const n54 = document.createElement('button')
      n54.setAttribute('type', "button")
      n54.setAttribute('data-slot', "podcast-episodes-play")
      n54.addEventListener('click', () => controller.toggle(e.id))
      const n55 = document.createElement('i')
      n55.setAttribute('aria-hidden', "true")
      n54.append(n55)
      n35.append(n54)
      const update = (next: any) => {
        e = next
        attr(n35, 'data-playing', e.on ? '' : undefined)
        n35.style.setProperty('--hue', text(e.hue))
        n35.style.setProperty('--i', text(e.i))
        n37show(Boolean(e.image))
        n40.data = text(e.number)
        n48.data = text(e.title)
        n50.data = text(e.date)
        n52.data = text(e.time)
        n53.style.setProperty('--pct', text(e.pct))
        attr(n54, 'aria-pressed', e.on ? 'true' : 'false')
        attr(n54, 'aria-label', e.label)
      }
      update(e)
      return { node: n35, update }
    })
    n33.append(n34)
    n0.append(n33)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.show)
      n5.data = text(state.heading)
      n6list(state.lead)
      n34list(state.rest)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'podcast-episodes', controller: controller, agent: {'actions':{'toggle':'Play or pause an episode: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePodcastEpisodes(tag = 'us-podcast-episodes') {
  if (!customElements.get(tag)) customElements.define(tag, PodcastEpisodesElement)
}
