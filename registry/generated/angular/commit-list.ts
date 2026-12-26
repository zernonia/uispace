// Generated from registry/commit-list/commit-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Commits grouped by day on a branch line, each with its check status, a copyable short hash and a body that unfolds.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCommitList, type Commit } from '@uispace/core/commit-list'

@Component({
  selector: 'us-commit-list',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="commit-list" data-us [attr.class]="hostClass()">
      <header data-slot="commit-list-head">
        <span data-slot="commit-list-branch">{{ state().branch }}</span>
        <small>{{ state().count }}</small>
      </header>
      @for (d of state().days; track d.id) {
        <div data-slot="commit-list-day">
          <h3>Commits on {{ d.label }}</h3>
          <ol>
            @for (c of d.commits; track c.id) {
              <li data-slot="commit-list-commit" [attr.data-checks]="c.checks" [style.--i]="c.i">
                <div data-slot="commit-list-main">
                  <p data-slot="commit-list-message">
                    {{ c.message }}
                    @if (c.hasBody) {
                      <button type="button" data-slot="commit-list-more" aria-label="Show the message" [attr.aria-expanded]="c.open ? 'true' : 'false'" (click)="controller.toggle(c.id)">…</button>
                    }
                  </p>
                  @if (c.open) {
                    <pre data-slot="commit-list-body">{{ c.body }}</pre>
                  }
                  <p data-slot="commit-list-meta">
                    <span data-slot="commit-list-avatar" aria-hidden="true">
                      @if (c.avatar) {
                        <img data-slot="commit-list-photo" alt draggable="false" decoding="async" [attr.src]="c.avatar" />
                      }
                      {{ c.initials }}
                    </span>
                    <b>{{ c.author }}</b>
                     committed 
                    {{ c.time }}
                  </p>
                </div>
                <span data-slot="commit-list-checks" role="img" [attr.aria-label]="c.checksText"></span>
                <button type="button" data-slot="commit-list-sha" [attr.data-copied]="c.copied ? '' : undefined" [attr.aria-label]="c.copyLabel + ', copy SHA ' + c.sha" (click)="controller.copy(c.sha)">{{ c.copyLabel }}</button>
              </li>
            }
          </ol>
        </div>
      }
    </section>
  `,
})
export class CommitList {
  readonly commits = input.required<Commit[]>()
  readonly branch = input<string>()
  readonly copy = output<{ sha: string }>()
  /** The class on <us-commit-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCommitList({
    commits: [] as Commit[],
    branch: undefined,
    onCopy: (event) => this.copy.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setCommits(this.commits()))
    effect(() => this.controller.setBranch(this.branch()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="commit-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'commit-list', controller: this.controller, agent: {'actions':{'toggle':'Unfold or fold a commit’s body: pass its id.','copy':'Copy a commit’s hash: pass the hash.'}} })
      el.addEventListener('copy', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
