// Generated from registry/inbox-split/inbox-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A mail client in two panes: stars pop, archiving folds a message away, and on a narrow screen the message slides over the list.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createInboxSplit, type Mail } from '@uispace/core/blocks/inbox-split'

@Component({
  selector: 'us-inbox-split',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="inbox-split" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="inbox-split-app" [attr.data-shown]="state().shown ? '' : undefined">
        <div data-slot="inbox-split-list">
          <header><h2>Inbox</h2><small>{{ state().unread }} unread</small></header>
          <ul>
            @for (m of state().mails; track m.id) {
              <li data-slot="inbox-split-item" [attr.data-on]="m.on ? '' : undefined" [attr.data-unread]="m.unread ? '' : undefined" [style.--i]="m.i" [style.--hue]="m.hue">
                <button type="button" data-slot="inbox-split-open" [attr.aria-current]="m.on ? 'true' : undefined" (click)="controller.open(m.id)">
                  <span data-slot="inbox-split-avatar" aria-hidden="true">
                    @if (m.avatar) {
                      <img data-slot="inbox-split-image" alt draggable="false" decoding="async" [attr.src]="m.avatar" />
                    }
                    {{ m.initials }}
                  </span>
                  <span data-slot="inbox-split-text">
                    <span><b>{{ m.from }}</b><small>{{ m.time }}</small></span>
                    <span data-slot="inbox-split-subject">{{ m.subject }}</span>
                    <small>{{ m.preview }}</small>
                  </span>
                </button>
                <button type="button" data-slot="inbox-split-star" [attr.aria-pressed]="m.starred ? 'true' : 'false'" [attr.aria-label]="m.starLabel" (click)="controller.star(m.id)"></button>
              </li>
            }
          </ul>
          @if (state().empty) {
            <p data-slot="inbox-split-zero">Inbox zero. Nice.</p>
          }
        </div>
        <div data-slot="inbox-split-pane" aria-live="polite">
          @for (o of state().open; track o.id) {
            <article data-slot="inbox-split-message" [style.--hue]="o.hue">
              <div data-slot="inbox-split-tools">
                <button type="button" data-slot="inbox-split-back" (click)="controller.back()">← Inbox</button>
                <button type="button" data-slot="button" data-variant="outline" data-size="sm" (click)="controller.archive(o.id)">Archive</button>
                <button type="button" data-slot="button" data-variant="solid" data-size="sm" (click)="controller.reply(o.id)">Reply</button>
              </div>
              <h3>
                {{ o.subject }}
                @if (o.label) {
                  <em>{{ o.label }}</em>
                }
              </h3>
              <p data-slot="inbox-split-from">
                <span data-slot="inbox-split-avatar" aria-hidden="true">
                  @if (o.avatar) {
                    <img data-slot="inbox-split-image" alt draggable="false" decoding="async" [attr.src]="o.avatar" />
                  }
                  {{ o.initials }}
                </span>
                <span><b>{{ o.from }}</b><small>{{ o.email }}</small></span>
                <small>{{ o.time }}</small>
              </p>
              <div data-slot="inbox-split-body">
                @for (t of o.paragraphs; track t.id) {
                  <p>{{ t.t }}</p>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class InboxSplit {
  readonly mails = input.required<Mail[]>()
  readonly archive = output<{ id: string }>()
  readonly reply = output<{ id: string }>()
  /** The class on <us-inbox-split>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createInboxSplit({
    mails: [] as Mail[],
    onArchive: (event) => this.archive.emit(event),
    onReply: (event) => this.reply.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setMails(this.mails()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="inbox-split"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'inbox-split', controller: this.controller, agent: {'actions':{'open':'Open a message: pass its id.','back':'Go back to the list (narrow screens).','star':'Star or unstar a message: pass its id.','archive':'Archive a message: pass its id.','reply':'Start a reply to a message: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
