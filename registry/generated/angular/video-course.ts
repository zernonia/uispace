// Generated from registry/video-course/video-course.spec.mjs: edit the spec, then run `pnpm generate`.
// A video course: the lesson playing, the lesson list with progress, Mark complete and a course ring.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createVideoCourse, type Lesson } from '@uispace/core/blocks/video-course'
import { VideoPlayer } from './video-player'
import { ProgressRing } from './progress-ring'

@Component({
  selector: 'us-video-course',
  imports: [VideoPlayer, ProgressRing],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="video-course" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="video-course-grid">
        <div data-slot="video-course-main">
          <us-video-player [src]="state().src" [poster]="state().poster" [caption]="state().caption" [duration]="state().duration"></us-video-player>
          <div data-slot="block-actions">
            <small>{{ state().caption }}</small>
            <button type="button" data-slot="button" [disabled]="state().curDone" (click)="controller.complete()">{{ state().markLabel }}</button>
          </div>
        </div>
        <article data-slot="block-panel" data-panel="lessons">
          <header data-slot="block-panel-head"><h3>{{ state().course }}</h3></header>
          <div data-slot="video-course-progress">
            <us-progress-ring [value]="state().percent"></us-progress-ring>
            <b aria-live="polite">{{ state().doneText }}</b>
          </div>
          <ol data-slot="video-course-list">
            @for (x of state().list; track x.id) {
              <li>
                <button type="button" [attr.aria-current]="x.on ? 'true' : undefined" [attr.data-done]="x.finished ? '' : undefined" (click)="controller.pick(x.id)">
                  <span aria-hidden="true">{{ x.n }}</span>
                  <span><b>{{ x.title }}</b><small>{{ x.meta }}</small></span>
                </button>
              </li>
            }
          </ol>
        </article>
      </div>
    </section>
  `,
})
export class VideoCourse {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly course = input.required<string>()
  readonly lessons = input.required<Lesson[]>()
  readonly poster = input<string>()
  readonly src = input<string>()
  readonly complete = output<{ id: string; done: number; total: number }>()
  /** The class on <us-video-course>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createVideoCourse({
    heading: undefined,
    subheading: undefined,
    course: undefined as unknown as string,
    lessons: [] as Lesson[],
    poster: undefined,
    src: undefined,
    onComplete: (event) => this.complete.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setCourse(this.course()))
    effect(() => this.controller.setLessons(this.lessons()))
    effect(() => this.controller.setPoster(this.poster()))
    effect(() => this.controller.setSrc(this.src()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="video-course"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'video-course', controller: this.controller, agent: {'actions':{'pick':'Play a lesson: pass its id.','complete':'Mark the lesson playing as complete.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
