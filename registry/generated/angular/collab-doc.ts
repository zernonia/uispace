// Generated from registry/collab-doc/collab-doc.spec.mjs: edit the spec, then run `pnpm generate`.
// A shared document: rename it in place (it saves), see who is editing, react, and read the comments beside it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCollabDoc, type Avatar, type Reaction, type ThreadComment } from '@uispace/core/blocks/collab-doc'
import { Editable } from './editable'
import { Status } from './status'
import { AvatarStack } from './avatar-stack'
import { ReactionBar } from './reaction-bar'
import { CommentThread } from './comment-thread'

@Component({
  selector: 'us-collab-doc',
  imports: [Editable, Status, AvatarStack, ReactionBar, CommentThread],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="collab-doc" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="collab-doc-grid">
        <article data-slot="collab-doc-page">
          <header>
            <us-editable [value]="state().title" (valueChange)="controller.rename($event.value)"></us-editable>
            <div>
              <us-status [status]="state().status" [label]="state().statusLabel"></us-status>
              <us-avatar-stack [items]="state().editors" [max]="4"></us-avatar-stack>
            </div>
          </header>
          @for (b of state().body; track b.id) {
            <p>{{ b.t }}</p>
          }
          <footer>
            <us-reaction-bar [reactions]="state().reactions"></us-reaction-bar>
          </footer>
        </article>
        <us-comment-thread [comments]="state().comments"></us-comment-thread>
      </div>
    </section>
  `,
})
export class CollabDoc {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly title = input.required<string>()
  readonly editors = input.required<Avatar[]>()
  readonly reactions = input.required<Reaction[]>()
  readonly comments = input.required<ThreadComment[]>()
  readonly body = input<string[]>()
  readonly rename = output<{ title: string }>()
  /** The class on <us-collab-doc>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCollabDoc({
    heading: undefined,
    subheading: undefined,
    title: undefined as unknown as string,
    editors: [] as Avatar[],
    reactions: [] as Reaction[],
    comments: [] as ThreadComment[],
    body: undefined,
    onRename: (event) => this.rename.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setEditors(this.editors()))
    effect(() => this.controller.setReactions(this.reactions()))
    effect(() => this.controller.setComments(this.comments()))
    effect(() => this.controller.setBody(this.body()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="collab-doc"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'collab-doc', controller: this.controller, agent: {'actions':{'rename':'Rename the document: pass the new title.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
