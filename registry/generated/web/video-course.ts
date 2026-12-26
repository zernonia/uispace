// Generated from registry/video-course/video-course.spec.mjs: edit the spec, then run `pnpm generate`.
// A video course: the lesson playing, the lesson list with progress, Mark complete and a course ring.
// <us-video-course>: set `heading`, `subheading`, `course`, `lessons`, `poster`, `src` as properties, listen for "complete" (the event's detail).
import { createVideoCourse, type Lesson } from '@uispace/core/blocks/video-course'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineVideoPlayer } from './video-player'
import { defineProgressRing } from './progress-ring'

export class VideoCourseElement extends HTMLElement {

  #controller = createVideoCourse({
    heading: undefined,
    subheading: undefined,
    course: undefined as unknown as string,
    lessons: [] as Lesson[],
    poster: undefined,
    src: undefined,
    onComplete: (detail) => this.dispatchEvent(new CustomEvent('complete', { detail })),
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

  #course: string = undefined as unknown as string
  get course(): string { return this.#course }
  set course(value: string) {
    this.#course = value
    this.#controller.setCourse(value)
  }

  #lessons: Lesson[] = [] as Lesson[]
  get lessons(): Lesson[] { return this.#lessons }
  set lessons(value: Lesson[]) {
    this.#lessons = value
    this.#controller.setLessons(value)
  }

  #poster?: string
  get poster(): string | undefined { return this.#poster }
  set poster(value: string | undefined) {
    this.#poster = value
    this.#controller.setPoster(value)
  }

  #src?: string
  get src(): string | undefined { return this.#src }
  set src(value: string | undefined) {
    this.#src = value
    this.#controller.setSrc(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineVideoPlayer()
    defineProgressRing()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "video-course")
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
    n7.setAttribute('data-slot', "video-course-grid")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "video-course-main")
    const n9 = document.createElement('us-video-player') as any
    n8.append(n9)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "block-actions")
    const n11 = document.createElement('small')
    const n12 = document.createTextNode('')
    n11.append(n12)
    n10.append(n11)
    const n13 = document.createElement('button')
    n13.setAttribute('type', "button")
    n13.setAttribute('data-slot', "button")
    n13.addEventListener('click', () => controller.complete())
    const n14 = document.createTextNode('')
    n13.append(n14)
    n10.append(n13)
    n8.append(n10)
    n7.append(n8)
    const n15 = document.createElement('article')
    n15.setAttribute('data-slot', "block-panel")
    n15.setAttribute('data-panel', "lessons")
    const n16 = document.createElement('header')
    n16.setAttribute('data-slot', "block-panel-head")
    const n17 = document.createElement('h3')
    const n18 = document.createTextNode('')
    n17.append(n18)
    n16.append(n17)
    n15.append(n16)
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "video-course-progress")
    const n20 = document.createElement('us-progress-ring') as any
    n19.append(n20)
    const n21 = document.createElement('b')
    n21.setAttribute('aria-live', "polite")
    const n22 = document.createTextNode('')
    n21.append(n22)
    n19.append(n21)
    n15.append(n19)
    const n23 = document.createElement('ol')
    n23.setAttribute('data-slot', "video-course-list")
    const n24 = document.createComment('each')
    const n24list = keyed(n24, (x: any) => x.id, (x: any) => {
      const n25 = document.createElement('li')
      const n26 = document.createElement('button')
      n26.setAttribute('type', "button")
      n26.addEventListener('click', () => controller.pick(x.id))
      const n27 = document.createElement('span')
      n27.setAttribute('aria-hidden', "true")
      const n28 = document.createTextNode('')
      n27.append(n28)
      n26.append(n27)
      const n29 = document.createElement('span')
      const n30 = document.createElement('b')
      const n31 = document.createTextNode('')
      n30.append(n31)
      n29.append(n30)
      const n32 = document.createElement('small')
      const n33 = document.createTextNode('')
      n32.append(n33)
      n29.append(n32)
      n26.append(n29)
      n25.append(n26)
      const update = (next: any) => {
        x = next
        attr(n26, 'aria-current', x.on ? 'true' : undefined)
        attr(n26, 'data-done', x.finished ? '' : undefined)
        n28.data = text(x.n)
        n31.data = text(x.title)
        n33.data = text(x.meta)
      }
      update(x)
      return { node: n25, update }
    })
    n23.append(n24)
    n15.append(n23)
    n7.append(n15)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.src !== (state.src)) n9.src = state.src
      if (n9.poster !== (state.poster)) n9.poster = state.poster
      if (n9.caption !== (state.caption)) n9.caption = state.caption
      if (n9.duration !== (state.duration)) n9.duration = state.duration
      n12.data = text(state.caption)
      n13.toggleAttribute('disabled', Boolean(state.curDone))
      n14.data = text(state.markLabel)
      n18.data = text(state.course)
      if (n20.value !== (state.percent)) n20.value = state.percent
      n22.data = text(state.doneText)
      n24list(state.list)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'video-course', controller: controller, agent: {'actions':{'pick':'Play a lesson: pass its id.','complete':'Mark the lesson playing as complete.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineVideoCourse(tag = 'us-video-course') {
  if (!customElements.get(tag)) customElements.define(tag, VideoCourseElement)
}
