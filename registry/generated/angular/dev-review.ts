// Generated from registry/dev-review/dev-review.spec.mjs: edit the spec, then run `pnpm generate`.
// A code review: the diff, the commits in the change, and Approve or Request changes.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDevReview, type Commit } from '@uispace/core/blocks/dev-review'
import { DiffViewer } from './diff-viewer'
import { CommitList } from './commit-list'

@Component({
  selector: 'us-dev-review',
  imports: [DiffViewer, CommitList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dev-review" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="dev-review-bar" [attr.data-verdict]="state().verdict">
        <p aria-live="polite">{{ state().verdictText }}</p>
        <div data-slot="block-actions">
          <button type="button" data-slot="button" data-variant="outline" data-agent-confirm="Give a verdict on the change." [attr.aria-pressed]="state().changes ? 'true' : 'false'" (click)="controller.review('changes')">Request changes</button>
          <button type="button" data-slot="button" data-agent-confirm="Give a verdict on the change." [attr.aria-pressed]="state().approved ? 'true' : 'false'" (click)="controller.review('approved')">Approve</button>
        </div>
      </div>
      <div data-slot="dev-review-grid">
        <us-diff-viewer [original]="state().original" [changed]="state().changed" [file]="state().file"></us-diff-viewer>
        <us-commit-list [commits]="state().commits"></us-commit-list>
      </div>
    </section>
  `,
})
export class DevReview {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly original = input.required<string>()
  readonly changed = input.required<string>()
  readonly file = input<string>()
  readonly commits = input.required<Commit[]>()
  readonly review = output<{ verdict: 'approved' | 'changes' }>()
  /** The class on <us-dev-review>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDevReview({
    heading: undefined,
    subheading: undefined,
    original: undefined as unknown as string,
    changed: undefined as unknown as string,
    file: undefined,
    commits: [] as Commit[],
    onReview: (event) => this.review.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setOriginal(this.original()))
    effect(() => this.controller.setChanged(this.changed()))
    effect(() => this.controller.setFile(this.file()))
    effect(() => this.controller.setCommits(this.commits()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dev-review"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dev-review', controller: this.controller, agent: {'actions':{'review':'Give a verdict on the change: pass \'approved\' or \'changes\'.'},'confirm':{'review':'Give a verdict on the change.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
