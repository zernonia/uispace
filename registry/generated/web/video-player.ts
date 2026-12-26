// Generated from registry/video-player/video-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A video player with its own controls: a big play button that shrinks away, a scrubber to click or drag, time, mute and full screen.
// <us-video-player>: set `src`, `poster`, `caption`, `captions`, `captionsLang`, `duration` as properties, listen for "playchange" (the event's detail).
import { createVideoPlayer } from '@uispace/core/video-player'
import { attr, text, toggle } from '@uispace/web/render'

export class VideoPlayerElement extends HTMLElement {

  #controller = createVideoPlayer({
    src: undefined,
    poster: undefined,
    caption: undefined,
    captions: undefined,
    captionsLang: undefined,
    duration: undefined,
    onPlayChange: (detail) => this.dispatchEvent(new CustomEvent('playchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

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

  #captions?: string
  get captions(): string | undefined { return this.#captions }
  set captions(value: string | undefined) {
    this.#captions = value
    this.#controller.setCaptions(value)
  }

  #captionsLang?: string
  get captionsLang(): string | undefined { return this.#captionsLang }
  set captionsLang(value: string | undefined) {
    this.#captionsLang = value
    this.#controller.setCaptionsLang(value)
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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "video-player")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('video')
      n2.setAttribute('data-slot', "video-player-video")
      n2.setAttribute('preload', "metadata")
      const n3 = document.createComment('if')
      const n3show = toggle(n3, () => {
        const n4 = document.createElement('track')
        n4.setAttribute('kind', "captions")
        n4.setAttribute('label', "Captions")
        return { nodes: [n4], update: () => {
          attr(n4, 'src', state.captions)
          attr(n4, 'srclang', state.captionsLang)
          attr(n4, 'default', true)
        } }
      }, undefined)
      n2.append(n3)
      return { nodes: [n2], update: () => {
        attr(n2, 'src', state.src)
        attr(n2, 'poster', state.poster)
        n3show(Boolean(state.captions))
      } }
    }, () => {
      const n5 = document.createElement('div')
      n5.setAttribute('data-slot', "video-player-stand-in")
      n5.setAttribute('aria-hidden', "true")
      const n6 = document.createElement('i')
      n5.append(n6)
      const n7 = document.createElement('i')
      n5.append(n7)
      const n8 = document.createElement('i')
      n5.append(n8)
      return { nodes: [n5], update: () => {
      } }
    })
    n0.append(n1)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('figcaption')
      n10.setAttribute('data-slot', "video-player-caption")
      const n11 = document.createTextNode('')
      n10.append(n11)
      return { nodes: [n10], update: () => {
        n11.data = text(state.caption)
      } }
    }, undefined)
    n0.append(n9)
    const n12 = document.createElement('button')
    n12.setAttribute('type', "button")
    n12.setAttribute('data-slot', "video-player-big")
    n12.addEventListener('click', () => controller.toggle())
    n0.append(n12)
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "video-player-controls")
    const n14 = document.createElement('button')
    n14.setAttribute('type', "button")
    n14.setAttribute('data-slot', "video-player-play")
    n14.addEventListener('click', () => controller.toggle())
    n13.append(n14)
    const n15 = document.createElement('div')
    n15.setAttribute('data-slot', "video-player-scrubber")
    n15.setAttribute('role', "slider")
    n15.setAttribute('tabindex', "0")
    n15.setAttribute('aria-label', "Seek")
    n15.setAttribute('aria-valuemin', "0")
    const n16 = document.createElement('span')
    n16.setAttribute('data-slot', "video-player-thumb")
    n15.append(n16)
    n13.append(n15)
    const n17 = document.createElement('span')
    n17.setAttribute('data-slot', "video-player-time")
    const n18 = document.createTextNode('')
    n17.append(n18)
    const n19 = document.createTextNode(" / ")
    n17.append(n19)
    const n20 = document.createTextNode('')
    n17.append(n20)
    n13.append(n17)
    const n21 = document.createElement('button')
    n21.setAttribute('type', "button")
    n21.setAttribute('data-slot', "video-player-mute")
    n21.addEventListener('click', () => controller.mute())
    n13.append(n21)
    const n22 = document.createElement('button')
    n22.setAttribute('type', "button")
    n22.setAttribute('data-slot', "video-player-full")
    n22.setAttribute('aria-label', "Full screen")
    n22.addEventListener('click', () => controller.fullscreen())
    n13.append(n22)
    n0.append(n13)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-playing', state.playing ? '' : undefined)
      attr(n0, 'data-started', state.started ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.hasSrc))
      n9show(Boolean(state.caption))
      attr(n12, 'aria-label', state.label)
      attr(n14, 'aria-label', state.label)
      attr(n15, 'aria-valuemax', state.max)
      attr(n15, 'aria-valuenow', state.value)
      attr(n15, 'aria-valuetext', state.valueText)
      n15.style.setProperty('--progress', text(state.progress))
      n18.data = text(state.now)
      n20.data = text(state.total)
      attr(n21, 'aria-label', state.muteLabel)
      attr(n21, 'aria-pressed', state.muted ? 'true' : 'false')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'video-player', controller: controller, agent: {'actions':{'toggle':'Play or pause.','mute':'Mute, or unmute.','fullscreen':'Go full screen, or leave it.','seek':'Jump to a time: pass seconds from the start.','skip':'Skip forward or back: pass seconds, negative to go back.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineVideoPlayer(tag = 'us-video-player') {
  if (!customElements.get(tag)) customElements.define(tag, VideoPlayerElement)
}
