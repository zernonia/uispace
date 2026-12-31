// Generated from registry/clip-timeline/clip-timeline.spec.mjs: edit the spec, then run `pnpm generate`.
// The timeline of a video or sound editor: tracks of clips to drag, trim from either end, split at the playhead and play through, snapping to each other as they go.
// <us-clip-timeline>: set `tracks`, `clips`, `duration`, `time`, `snap`, `label` as properties, listen for "change", "timechange", "select" (the event's detail).
import { createClipTimeline, type TimelineClip, type TimelineTrack } from '@uispace/core/clip-timeline'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ClipTimelineElement extends HTMLElement {

  #controller = createClipTimeline({
    tracks: [] as TimelineTrack[],
    clips: [] as TimelineClip[],
    duration: undefined as unknown as number,
    time: undefined,
    snap: undefined,
    label: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
    onTimeChange: (detail) => this.dispatchEvent(new CustomEvent('timechange', { detail })),
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #tracks: TimelineTrack[] = [] as TimelineTrack[]
  get tracks(): TimelineTrack[] { return this.#tracks }
  set tracks(value: TimelineTrack[]) {
    this.#tracks = value
    this.#controller.setTracks(value)
  }

  #clips: TimelineClip[] = [] as TimelineClip[]
  get clips(): TimelineClip[] { return this.#clips }
  set clips(value: TimelineClip[]) {
    this.#clips = value
    this.#controller.setClips(value)
  }

  #duration: number = undefined as unknown as number
  get duration(): number { return this.#duration }
  set duration(value: number) {
    this.#duration = value
    this.#controller.setDuration(value)
  }

  #time?: number
  get time(): number | undefined { return this.#time }
  set time(value: number | undefined) {
    this.#time = value
    this.#controller.setTime(value)
  }

  #snap?: boolean
  get snap(): boolean | undefined { return this.#snap }
  set snap(value: boolean | undefined) {
    this.#snap = value
    this.#controller.setSnap(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "clip-timeline")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "clip-timeline-bar")
    const n2 = document.createElement('button')
    n2.setAttribute('type', "button")
    n2.setAttribute('data-slot', "clip-timeline-play")
    n2.addEventListener('click', () => controller.toggle())
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n4.setAttribute('viewBox', "0 0 16 16")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n5.setAttribute('d', "M5 3.500h2v9H5zM9 3.500h2v9H9z")
      n4.append(n5)
      return { nodes: [n4], update: () => {
      } }
    }, () => {
      const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n6.setAttribute('viewBox', "0 0 16 16")
      n6.setAttribute('aria-hidden', "true")
      const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n7.setAttribute('d', "M5 3.200v9.600L12.800 8Z")
      n6.append(n7)
      return { nodes: [n6], update: () => {
      } }
    })
    n2.append(n3)
    n1.append(n2)
    const n8 = document.createElement('span')
    n8.setAttribute('data-slot', "clip-timeline-clock")
    const n9 = document.createElement('b')
    const n10 = document.createTextNode('')
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createElement('small')
    const n12 = document.createTextNode('')
    n11.append(n12)
    n8.append(n11)
    n1.append(n8)
    const n13 = document.createElement('span')
    n13.setAttribute('data-slot', "clip-timeline-tools")
    const n14 = document.createElement('button')
    n14.setAttribute('type', "button")
    n14.setAttribute('data-slot', "clip-timeline-tool")
    n14.setAttribute('aria-label', "Split at the playhead")
    n14.addEventListener('click', () => controller.split())
    const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n15.setAttribute('viewBox', "0 0 16 16")
    n15.setAttribute('aria-hidden', "true")
    const n16 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n16.setAttribute('d', "M8 2.500v11")
    n15.append(n16)
    const n17 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n17.setAttribute('d', "M5.500 5 2.500 8l3 3M10.500 5l3 3-3 3")
    n15.append(n17)
    n14.append(n15)
    n13.append(n14)
    const n18 = document.createElement('button')
    n18.setAttribute('type', "button")
    n18.setAttribute('data-slot', "clip-timeline-tool")
    n18.setAttribute('aria-label', "Delete clip")
    n18.setAttribute('data-agent-confirm', "Delete this clip?")
    n18.addEventListener('click', () => controller.remove())
    const n19 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n19.setAttribute('viewBox', "0 0 16 16")
    n19.setAttribute('aria-hidden', "true")
    const n20 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n20.setAttribute('d', "M3 4.500h10M6.500 4.500V3h3v1.500M4.500 4.500l.6 8.500h5.800l.6-8.500")
    n19.append(n20)
    n18.append(n19)
    n13.append(n18)
    const n21 = document.createElement('button')
    n21.setAttribute('type', "button")
    n21.setAttribute('data-slot', "clip-timeline-tool")
    n21.setAttribute('aria-label', "Snap")
    n21.addEventListener('click', () => controller.toggleSnap())
    const n22 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n22.setAttribute('viewBox', "0 0 16 16")
    n22.setAttribute('aria-hidden', "true")
    const n23 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n23.setAttribute('d', "M4 3v5a4 4 0 0 0 8 0V3M4 5.500h2.500M9.500 5.500H12M6.500 3v5a1.500 1.500 0 0 0 3 0V3M4 3h2.500M9.500 3H12")
    n22.append(n23)
    n21.append(n22)
    n13.append(n21)
    const n24 = document.createElement('button')
    n24.setAttribute('type', "button")
    n24.setAttribute('data-slot', "clip-timeline-tool")
    n24.setAttribute('aria-label', "Zoom out")
    n24.addEventListener('click', () => controller.zoomBy(0.625))
    const n25 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n25.setAttribute('viewBox', "0 0 16 16")
    n25.setAttribute('aria-hidden', "true")
    const n26 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n26.setAttribute('d', "M4 8h8")
    n25.append(n26)
    n24.append(n25)
    n13.append(n24)
    const n27 = document.createElement('button')
    n27.setAttribute('type', "button")
    n27.setAttribute('data-slot', "clip-timeline-tool")
    n27.setAttribute('aria-label', "Zoom in")
    n27.addEventListener('click', () => controller.zoomBy(1.6))
    const n28 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n28.setAttribute('viewBox', "0 0 16 16")
    n28.setAttribute('aria-hidden', "true")
    const n29 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n29.setAttribute('d', "M4 8h8M8 4v8")
    n28.append(n29)
    n27.append(n28)
    n13.append(n27)
    n1.append(n13)
    n0.append(n1)
    const n30 = document.createElement('div')
    n30.setAttribute('data-slot', "clip-timeline-scroll")
    const n31 = document.createElement('div')
    n31.setAttribute('data-slot', "clip-timeline-body")
    const n32 = document.createElement('div')
    n32.setAttribute('data-slot', "clip-timeline-ruler")
    n32.setAttribute('aria-hidden', "true")
    const n33 = document.createComment('each')
    const n33list = keyed(n33, (m: any) => m.id, (m: any) => {
      const n34 = document.createElement('span')
      const n35 = document.createTextNode('')
      n34.append(n35)
      const update = (next: any) => {
        m = next
        n34.style.setProperty('--x', text(m.x))
        n35.data = text(m.text)
      }
      update(m)
      return { node: n34, update }
    })
    n32.append(n33)
    n31.append(n32)
    const n36 = document.createComment('each')
    const n36list = keyed(n36, (t: any) => t.id, (t: any) => {
      const n37 = document.createElement('div')
      n37.setAttribute('data-slot', "clip-timeline-track")
      const n38 = document.createElement('div')
      n38.setAttribute('data-slot', "clip-timeline-name")
      const n39 = document.createComment('if')
      const n39show = toggle(n39, () => {
        const n40 = document.createElement('i')
        n40.setAttribute('aria-hidden', "true")
        const n41 = document.createTextNode('')
        n40.append(n41)
        return { nodes: [n40], update: () => {
          n41.data = text(t.icon)
        } }
      }, undefined)
      n38.append(n39)
      const n42 = document.createElement('span')
      const n43 = document.createTextNode('')
      n42.append(n43)
      n38.append(n42)
      n37.append(n38)
      const n44 = document.createElement('div')
      n44.setAttribute('data-slot', "clip-timeline-lane")
      const n45 = document.createComment('each')
      const n45list = keyed(n45, (c: any) => c.id, (c: any) => {
        const n46 = document.createElement('div')
        n46.setAttribute('data-slot', "clip-timeline-clip")
        n46.setAttribute('role', "button")
        n46.setAttribute('tabindex', "0")
        const n47 = document.createComment('if')
        const n47show = toggle(n47, () => {
          const n48 = document.createElement('span')
          n48.setAttribute('data-slot', "clip-timeline-film")
          n48.setAttribute('aria-hidden', "true")
          return { nodes: [n48], update: () => {
            n48.style.setProperty('--film', text(c.image))
          } }
        }, undefined)
        n46.append(n47)
        const n49 = document.createComment('if')
        const n49show = toggle(n49, () => {
          const n50 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n50.setAttribute('data-slot', "clip-timeline-wave")
          n50.setAttribute('viewBox', "0 0 100 100")
          n50.setAttribute('preserveAspectRatio', "none")
          n50.setAttribute('aria-hidden', "true")
          const n51 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n50.append(n51)
          return { nodes: [n50], update: () => {
            attr(n51, 'd', c.wave)
          } }
        }, undefined)
        n46.append(n49)
        const n52 = document.createElement('span')
        n52.setAttribute('data-slot', "clip-timeline-label")
        n52.setAttribute('aria-hidden', "true")
        const n53 = document.createTextNode('')
        n52.append(n53)
        n46.append(n52)
        const n54 = document.createElement('i')
        n54.setAttribute('data-edge', "start")
        n54.setAttribute('aria-hidden', "true")
        n46.append(n54)
        const n55 = document.createElement('i')
        n55.setAttribute('data-edge', "end")
        n55.setAttribute('aria-hidden', "true")
        n46.append(n55)
        const update = (next: any) => {
          c = next
          attr(n46, 'data-id', c.id)
          attr(n46, 'aria-label', c.aria)
          attr(n46, 'aria-pressed', c.picked ? 'true' : 'false')
          attr(n46, 'data-held', c.held || undefined)
          n46.style.setProperty('--x', text(c.x))
          n46.style.setProperty('--w', text(c.w))
          n47show(Boolean(c.image))
          n49show(Boolean(c.wave))
          n53.data = text(c.label)
        }
        update(c)
        return { node: n46, update }
      })
      n44.append(n45)
      n37.append(n44)
      const update = (next: any) => {
        t = next
        n37.style.setProperty('--c', text(t.color))
        n39show(Boolean(t.icon))
        n43.data = text(t.label)
        attr(n44, 'data-id', t.id)
        n45list(t.clips)
      }
      update(t)
      return { node: n37, update }
    })
    n31.append(n36)
    const n56 = document.createComment('if')
    const n56show = toggle(n56, () => {
      const n57 = document.createElement('div')
      n57.setAttribute('data-slot', "clip-timeline-guide")
      n57.setAttribute('aria-hidden', "true")
      return { nodes: [n57], update: () => {
        n57.style.setProperty('--x', text(state.guide))
      } }
    }, undefined)
    n31.append(n56)
    const n58 = document.createElement('div')
    n58.setAttribute('data-slot', "clip-timeline-head")
    n58.setAttribute('role', "slider")
    n58.setAttribute('tabindex', "0")
    n58.setAttribute('aria-label', "Playhead")
    n58.setAttribute('aria-valuemin', "0")
    n31.append(n58)
    n30.append(n31)
    n0.append(n30)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'data-playing', state.playing ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n2, 'aria-label', state.playing ? 'Pause' : 'Play')
      n3show(Boolean(state.playing))
      n10.data = text(state.clock)
      n12.data = text(' / ' + state.total)
      n14.toggleAttribute('disabled', Boolean(!state.canSplit))
      n18.toggleAttribute('disabled', Boolean(!state.picked))
      attr(n21, 'aria-pressed', state.snapping ? 'true' : 'false')
      n24.toggleAttribute('disabled', Boolean(!state.canZoomOut))
      n27.toggleAttribute('disabled', Boolean(!state.canZoomIn))
      n31.style.setProperty('--wide', text(state.wide))
      n31.style.setProperty('--head', text(state.head))
      n33list(state.marks)
      n36list(state.tracks)
      n56show(Boolean(state.guide))
      attr(n58, 'aria-valuemax', state.max)
      attr(n58, 'aria-valuenow', state.now)
      attr(n58, 'aria-valuetext', state.said)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'clip-timeline', controller: controller, agent: {'actions':{'toggle':'Play or pause.','seek':'Move the playhead: pass the seconds.','split':'Cut the chosen clip at the playhead.','remove':'Delete the chosen clip.','toggleSnap':'Snap to other clips, or move freely.','zoomBy':'Zoom: pass 2 for twice as close, 0.5 for half.'},'confirm':{'remove':'Delete this clip?'},'live':['clock','now','said','head','canSplit','playing','marks']} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    root.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineClipTimeline(tag = 'us-clip-timeline') {
  if (!customElements.get(tag)) customElements.define(tag, ClipTimelineElement)
}
