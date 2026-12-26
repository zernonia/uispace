// Generated from registry/podcast-player/podcast-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A podcast player: the episode playing with its art and player, and the episodes to pick from.
// <us-podcast-player>: set `heading`, `subheading`, `show`, `src`, `episodes`, `current` as properties, listen for "pick" (the event's detail).
import { createPodcastPlayer, type PlayerEpisode } from '@uispace/core/blocks/podcast-player'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineAudioPlayer } from './audio-player'

export class PodcastPlayerElement extends HTMLElement {

  #controller = createPodcastPlayer({
    heading: undefined,
    subheading: undefined,
    show: undefined as unknown as string,
    src: undefined as unknown as string,
    episodes: [] as PlayerEpisode[],
    current: undefined,
    onPick: (detail) => this.dispatchEvent(new CustomEvent('pick', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #show: string = undefined as unknown as string
  get show(): string { return this.#show }
  set show(value: string) {
    this.#show = value
    this.#controller.setShow(value)
  }

  #src: string = undefined as unknown as string
  get src(): string { return this.#src }
  set src(value: string) {
    this.#src = value
    this.#controller.setSrc(value)
  }

  #episodes: PlayerEpisode[] = [] as PlayerEpisode[]
  get episodes(): PlayerEpisode[] { return this.#episodes }
  set episodes(value: PlayerEpisode[]) {
    this.#episodes = value
    this.#controller.setEpisodes(value)
  }

  #current?: string
  get current(): string | undefined { return this.#current }
  set current(value: string | undefined) {
    this.#current = value
    this.#controller.setCurrent(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineAudioPlayer()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "podcast-player")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "podcast-player-grid")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "podcast-player-now")
    const n9 = document.createElement('div')
    n9.setAttribute('data-slot', "podcast-player-art")
    n9.setAttribute('aria-hidden', "true")
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('img')
      n11.setAttribute('alt', "")
      n11.setAttribute('decoding', "async")
      return { nodes: [n11], update: () => {
        attr(n11, 'src', state.image)
      } }
    }, undefined)
    n9.append(n10)
    const n12 = document.createElement('i')
    n9.append(n12)
    const n13 = document.createElement('i')
    n9.append(n13)
    const n14 = document.createElement('i')
    n9.append(n14)
    n8.append(n9)
    const n15 = document.createElement('p')
    const n16 = document.createElement('small')
    const n17 = document.createTextNode('')
    n16.append(n17)
    const n18 = document.createTextNode(" · ")
    n16.append(n18)
    const n19 = document.createTextNode('')
    n16.append(n19)
    n15.append(n16)
    const n20 = document.createElement('b')
    const n21 = document.createTextNode('')
    n20.append(n21)
    n15.append(n20)
    n8.append(n15)
    const n22 = document.createElement('us-audio-player') as any
    n22.addEventListener('playchange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.playing($event.playing) })
    n8.append(n22)
    n7.append(n8)
    const n23 = document.createElement('ol')
    n23.setAttribute('data-slot', "podcast-player-list")
    const n24 = document.createComment('each')
    const n24list = keyed(n24, (e: any) => e.id, (e: any) => {
      const n25 = document.createElement('li')
      const n26 = document.createElement('button')
      n26.setAttribute('type', "button")
      n26.addEventListener('click', () => controller.pick(e.id))
      const n27 = document.createElement('span')
      n27.setAttribute('aria-hidden', "true")
      const n28 = document.createTextNode('')
      n27.append(n28)
      n26.append(n27)
      const n29 = document.createElement('span')
      n29.setAttribute('data-slot', "sr-only")
      const n30 = document.createTextNode('')
      n29.append(n30)
      n26.append(n29)
      const n31 = document.createElement('span')
      n31.setAttribute('aria-hidden', "true")
      const n32 = document.createElement('b')
      const n33 = document.createTextNode('')
      n32.append(n33)
      n31.append(n32)
      const n34 = document.createElement('small')
      const n35 = document.createTextNode('')
      n34.append(n35)
      n31.append(n34)
      n26.append(n31)
      n25.append(n26)
      const update = (next: any) => {
        e = next
        attr(n26, 'aria-current', e.on ? 'true' : undefined)
        n28.data = text(e.number)
        n30.data = text(e.label)
        n33.data = text(e.title)
        n35.data = text(e.meta)
      }
      update(e)
      return { node: n25, update }
    })
    n23.append(n24)
    n7.append(n23)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      attr(n7, 'data-playing', state.playing ? '' : undefined)
      n10show(Boolean(state.image))
      n17.data = text(state.show)
      n19.data = text(state.number)
      n21.data = text(state.title)
      if (n22.src !== (state.src)) n22.src = state.src
      if (n22.track !== (state.track)) n22.track = state.track
      n24list(state.list)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'podcast-player', controller: controller, agent: {'actions':{'pick':'Play another episode: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePodcastPlayer(tag = 'us-podcast-player') {
  if (!customElements.get(tag)) customElements.define(tag, PodcastPlayerElement)
}
