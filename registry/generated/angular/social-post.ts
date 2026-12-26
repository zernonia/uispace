// Generated from registry/social-post/social-post.spec.mjs: edit the spec, then run `pnpm generate`.
// A social post: author, text and image, reactions, a link to copy, Follow, and the comments under it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSocialPost, type Reaction, type ThreadComment } from '@uispace/core/blocks/social-post'
import { ReactionBar } from './reaction-bar'
import { Clipboard } from './clipboard'
import { CommentThread } from './comment-thread'

@Component({
  selector: 'us-social-post',
  imports: [ReactionBar, Clipboard, CommentThread],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="social-post" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <article data-slot="social-post-card">
        <header>
          <span data-slot="social-post-avatar" aria-hidden="true">
            @if (state().avatar) {
              <img alt decoding="async" [attr.src]="state().avatar" />
            }
            {{ state().initials }}
          </span>
          <div>
            <b>{{ state().author }}</b>
            <small>{{ state().byline }} · {{ state().time }}</small>
          </div>
          <button type="button" data-slot="button" data-variant="outline" [attr.aria-pressed]="state().following ? 'true' : 'false'" (click)="controller.follow()">{{ state().followLabel }}</button>
        </header>
        <p data-slot="social-post-text">{{ state().text }}</p>
        @if (state().image) {
          <img data-slot="social-post-image" alt decoding="async" [attr.src]="state().image" />
        }
        <footer>
          <us-reaction-bar [reactions]="state().reactions"></us-reaction-bar>
          <us-clipboard [value]="state().link"></us-clipboard>
        </footer>
        <p data-slot="block-note">{{ state().commentsText }}</p>
        <us-comment-thread [comments]="state().comments"></us-comment-thread>
      </article>
    </section>
  `,
})
export class SocialPost {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly author = input.required<string>()
  readonly avatar = input<string>()
  readonly byline = input<string>()
  readonly time = input.required<string>()
  readonly text = input.required<string>()
  readonly image = input<string>()
  readonly reactions = input.required<Reaction[]>()
  readonly comments = input.required<ThreadComment[]>()
  readonly link = input<string>()
  readonly follow = output<{ following: boolean }>()
  /** The class on <us-social-post>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSocialPost({
    heading: undefined,
    subheading: undefined,
    author: undefined as unknown as string,
    avatar: undefined,
    byline: undefined,
    time: undefined as unknown as string,
    text: undefined as unknown as string,
    image: undefined,
    reactions: [] as Reaction[],
    comments: [] as ThreadComment[],
    link: undefined,
    onFollow: (event) => this.follow.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setAuthor(this.author()))
    effect(() => this.controller.setAvatar(this.avatar()))
    effect(() => this.controller.setByline(this.byline()))
    effect(() => this.controller.setTime(this.time()))
    effect(() => this.controller.setText(this.text()))
    effect(() => this.controller.setImage(this.image()))
    effect(() => this.controller.setReactions(this.reactions()))
    effect(() => this.controller.setComments(this.comments()))
    effect(() => this.controller.setLink(this.link()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="social-post"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'social-post', controller: this.controller, agent: {'actions':{'follow':'Follow the author, or unfollow.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
