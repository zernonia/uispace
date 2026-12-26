// Generated from registry/comment-thread/comment-thread.spec.mjs: edit the spec, then run `pnpm generate`.
// A comment thread with avatars, likes that pop and count up, and replies that unfold under their comment.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCommentThread, type ThreadComment } from '@uispace/core/comment-thread'

@Component({
  selector: 'us-comment-thread',
  host: { style: 'display: contents' },
  template: `
    <ul data-slot="comment-thread" data-us [attr.class]="hostClass()">
      @for (c of state().comments; track c.id) {
        <li data-slot="comment-thread-item" [style.--i]="c.i">
          <article data-slot="comment-thread-comment">
            <span data-slot="comment-thread-avatar" aria-hidden="true" [style.--hue]="c.hue">
              @if (c.avatar) {
                <img data-slot="comment-thread-photo" alt draggable="false" decoding="async" [attr.src]="c.avatar" />
              }
              {{ c.initials }}
            </span>
            <div data-slot="comment-thread-body">
              <p data-slot="comment-thread-meta"><b>{{ c.author }}</b><time>{{ c.time }}</time></p>
              <p data-slot="comment-thread-text">{{ c.text }}</p>
              <div data-slot="comment-thread-actions">
                <button type="button" data-slot="comment-thread-like" [attr.aria-pressed]="c.liked ? 'true' : 'false'" (click)="controller.like(c.id)"><span aria-hidden="true">♥</span>{{ c.likes }}</button>
                @if (c.hasReplies) {
                  <button type="button" data-slot="comment-thread-toggle" [attr.aria-expanded]="c.open ? 'true' : 'false'" (click)="controller.toggle(c.id)">{{ c.toggleLabel }}</button>
                }
              </div>
            </div>
          </article>
          @if (c.open) {
            <ul data-slot="comment-thread-replies">
              @for (r of c.replies; track r.id) {
                <li data-slot="comment-thread-item" [style.--i]="r.i">
                  <article data-slot="comment-thread-comment">
                    <span data-slot="comment-thread-avatar" aria-hidden="true" [style.--hue]="r.hue">
                      @if (r.avatar) {
                        <img data-slot="comment-thread-photo" alt draggable="false" decoding="async" [attr.src]="r.avatar" />
                      }
                      {{ r.initials }}
                    </span>
                    <div data-slot="comment-thread-body">
                      <p data-slot="comment-thread-meta"><b>{{ r.author }}</b><time>{{ r.time }}</time></p>
                      <p data-slot="comment-thread-text">{{ r.text }}</p>
                      <div data-slot="comment-thread-actions">
                        <button type="button" data-slot="comment-thread-like" [attr.aria-pressed]="r.liked ? 'true' : 'false'" (click)="controller.like(r.id)"><span aria-hidden="true">♥</span>{{ r.likes }}</button>
                      </div>
                    </div>
                  </article>
                </li>
              }
            </ul>
          }
        </li>
      }
    </ul>
  `,
})
export class CommentThread {
  readonly comments = input.required<ThreadComment[]>()
  readonly like = output<{ id: string; liked: boolean }>()
  /** The class on <us-comment-thread>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCommentThread({
    comments: [] as ThreadComment[],
    onLike: (event) => this.like.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setComments(this.comments()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="comment-thread"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'comment-thread', controller: this.controller, agent: {'actions':{'toggle':'Unfold or fold the replies under a comment: pass its id.','like':'Like or unlike a comment: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
