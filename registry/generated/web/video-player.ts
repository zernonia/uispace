// Generated from registry/video-player/video-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A video player with its own controls: a big play button that shrinks away, a scrubber to click or drag, time, mute and full screen.
// <uv-video-player>: set `src`, `poster`, `caption`, `duration` as properties, listen for "playchange" (the event's detail).
import { createVideoPlayer } from '@uiverse/core/video-player'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class VideoPlayerElement extends HTMLElement {

  #given?: Node[]
  #controller = createVideoPlayer({
    src: undefined,
    poster: undefined,
    caption: undefined,
    duration: undefined,
    onPlayChange: (detail) => this.dispatchEvent(new CustomEvent('playchange', { detail })),
  })
  #unsubscribe?: () => void

  #src?: string
  get src(): string | undefined { return this.#src }
  set src(value: string | undefined) {
    this.#src = value
    this.#controller.setSrc(value)
  }

  #poster?: string
  get poster(): string | undefined { return this.#poster }
  set poster(value: string | undefined) {
    this.#poster = value
    this.#controller.setPoster(value)
  }

  #caption?: string
  get caption(): string | undefined { return this.#caption }
  set caption(value: string | undefined) {
    this.#caption = value
    this.#controller.setCaption(value)
  }

  #duration?: number
  get duration(): number | undefined { return this.#duration }
  set duration(value: number | undefined) {
    this.#duration = value
    this.#controller.setDuration(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "video-player")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('video')
      n2.setAttribute('data-slot', "video-player-video")
      n2.setAttribute('preload', "metadata")
      return { nodes: [n2], update: () => {
        attr(n2, 'src', state.src)
        attr(n2, 'poster', state.poster)
      } }
    }, () => {
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "video-player-stand-in")
      n3.setAttribute('aria-hidden', "true")
      const n4 = document.createElement('i')
      n3.append(n4)
      const n5 = document.createElement('i')
      n3.append(n5)
      const n6 = document.createElement('i')
      n3.append(n6)
      return { nodes: [n3], update: () => {
      } }
    })
    n0.append(n1)
    const n7 = document.createComment('if')
    const n7show = toggle(n7, () => {
      const n8 = document.createElement('figcaption')
      n8.setAttribute('data-slot', "video-player-caption")
      const n9 = document.createTextNode('')
      n8.append(n9)
      return { nodes: [n8], update: () => {
        n9.data = text(state.caption)
      } }
    }, undefined)
    n0.append(n7)
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('data-slot', "video-player-big")
    n10.addEventListener('click', () => controller.toggle())
    n0.append(n10)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "video-player-controls")
    const n12 = document.createElement('button')
    n12.setAttribute('type', "button")
    n12.setAttribute('data-slot', "video-player-play")
    n12.addEventListener('click', () => controller.toggle())
    n11.append(n12)
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "video-player-scrubber")
    n13.setAttribute('role', "slider")
    n13.setAttribute('tabindex', "0")
    n13.setAttribute('aria-label', "Seek")
    n13.setAttribute('aria-valuemin', "0")
    const n14 = document.createElement('span')
    n14.setAttribute('data-slot', "video-player-thumb")
    n13.append(n14)
    n11.append(n13)
    const n15 = document.createElement('span')
    n15.setAttribute('data-slot', "video-player-time")
    const n16 = document.createTextNode('')
    n15.append(n16)
    const n17 = document.createTextNode(" / ")
    n15.append(n17)
    const n18 = document.createTextNode('')
    n15.append(n18)
    n11.append(n15)
    const n19 = document.createElement('button')
    n19.setAttribute('type', "button")
    n19.setAttribute('data-slot', "video-player-mute")
    n19.addEventListener('click', () => controller.mute())
    n11.append(n19)
    const n20 = document.createElement('button')
    n20.setAttribute('type', "button")
    n20.setAttribute('data-slot', "video-player-full")
    n20.setAttribute('aria-label', "Full screen")
    n20.addEventListener('click', () => controller.fullscreen())
    n11.append(n20)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-playing', state.playing ? '' : undefined)
      attr(n0, 'data-started', state.started ? '' : undefined)
      n1show(Boolean(state.hasSrc))
      n7show(Boolean(state.caption))
      attr(n10, 'aria-label', state.label)
      attr(n12, 'aria-label', state.label)
      attr(n13, 'aria-valuemax', state.max)
      attr(n13, 'aria-valuenow', state.value)
      attr(n13, 'aria-valuetext', state.valueText)
      n13.style.setProperty('--progress', text(state.progress))
      n16.data = text(state.now)
      n18.data = text(state.total)
      attr(n19, 'aria-label', state.muteLabel)
      attr(n19, 'aria-pressed', state.muted ? 'true' : 'false')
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

export function defineVideoPlayer(tag = 'uv-video-player') {
  if (!customElements.get(tag)) customElements.define(tag, VideoPlayerElement)
}
