// Generated from registry/audio-player/audio-player.spec.mjs: edit the spec, then run `pnpm generate`.
// Play and pause, a waveform you click or drag to seek that fills as it plays, and the time.
// <us-audio-player>: set `src`, `track` as properties, listen for "playchange" (the event's detail).
import { createAudioPlayer } from '@uispace/core/audio-player'
import { attr, keyed, text } from '@uispace/web/render'

export class AudioPlayerElement extends HTMLElement {

  #controller = createAudioPlayer({
    src: undefined as unknown as string,
    track: undefined,
    onPlayChange: (detail) => this.dispatchEvent(new CustomEvent('playchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #src: string = undefined as unknown as string
  get src(): string { return this.#src }
  set src(value: string) {
    this.#src = value
    this.#controller.setSrc(value)
  }

  #track?: string
  get track(): string | undefined { return this.#track }
  set track(value: string | undefined) {
    this.#track = value
    this.#controller.setTrack(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "audio-player")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('button')
    n1.setAttribute('type', "button")
    n1.setAttribute('data-slot', "audio-player-toggle")
    n1.addEventListener('click', () => controller.toggle())
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "audio-player-icon")
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "audio-player-body")
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "audio-player-wave")
    n4.setAttribute('role', "slider")
    n4.setAttribute('tabindex', "0")
    n4.setAttribute('aria-valuemin', "0")
    n4.setAttribute('aria-valuemax', "100")
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (bar: any) => bar.id, (bar: any) => {
      const n6 = document.createElement('i')
      n6.setAttribute('data-slot', "audio-player-bar")
      const update = (next: any) => {
        bar = next
        n6.style.setProperty('--h', text(bar.h + '%'))
        n6.style.setProperty('--i', text(bar.id))
      }
      update(bar)
      return { node: n6, update }
    })
    n4.append(n5)
    n3.append(n4)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "audio-player-time")
    const n8 = document.createElement('span')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('span')
    const n11 = document.createTextNode('')
    n10.append(n11)
    n7.append(n10)
    n3.append(n7)
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-playing', state.playing ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.playing ? 'Pause' : 'Play')
      attr(n4, 'aria-label', state.label)
      attr(n4, 'aria-valuenow', state.valueNow)
      attr(n4, 'aria-valuetext', state.valueText)
      n4.style.setProperty('--n', text(state.bars.length))
      n5list(state.bars)
      n9.data = text(state.time)
      n11.data = text(state.duration)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'audio-player', controller: controller, agent: {'actions':{'toggle':'Play or pause.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAudioPlayer(tag = 'us-audio-player') {
  if (!customElements.get(tag)) customElements.define(tag, AudioPlayerElement)
}
