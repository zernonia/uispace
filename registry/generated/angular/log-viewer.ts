// Generated from registry/log-viewer/log-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A log viewer that follows new lines as they stream in until you scroll up, filtered by level and search with the matches marked.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createLogViewer, type LogLine } from '@uispace/core/log-viewer'

@Component({
  selector: 'us-log-viewer',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="log-viewer" data-us [attr.class]="hostClass()">
      <header data-slot="log-viewer-head">
        <b>{{ state().heading }}</b>
        <div data-slot="log-viewer-levels" role="group" aria-label="Level">
          @for (v of state().levels; track v.id) {
            <button type="button" [attr.data-level]="v.id" [attr.aria-pressed]="v.on ? 'true' : 'false'" (click)="controller.filter(v.id)">{{ v.label }}</button>
          }
        </div>
        <input type="search" data-slot="log-viewer-search" placeholder="Search logs" aria-label="Search logs" />
      </header>
      <ol data-slot="log-viewer-lines" tabindex="0" aria-live="polite">
        @for (ln of state().lines; track ln.id) {
          <li data-slot="log-viewer-line" [attr.data-level]="ln.level">
            <time>{{ ln.time }}</time>
            <span data-slot="log-viewer-level">{{ ln.level }}</span>
            <span>{{ ln.before }}<mark>{{ ln.hit }}</mark>{{ ln.after }}</span>
          </li>
        }
      </ol>
      @if (state().none) {
        <p data-slot="log-viewer-empty">No lines match.</p>
      }
      @if (state().paused) {
        <button type="button" data-slot="log-viewer-resume" (click)="controller.resume()">↓ Follow new lines</button>
      }
    </section>
  `,
})
export class LogViewer {
  readonly lines = input.required<LogLine[]>()
  readonly heading = input<string>()

  /** The class on <us-log-viewer>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLogViewer({
    lines: [] as LogLine[],
    heading: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setLines(this.lines()))
    effect(() => this.controller.setHeading(this.heading()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="log-viewer"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'log-viewer', controller: this.controller, agent: {'actions':{'filter':'Show one level: pass \'all\', \'info\', \'warn\' or \'error\'.','search':'Filter the lines: pass the search text.','resume':'Follow new lines again after scrolling up.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
