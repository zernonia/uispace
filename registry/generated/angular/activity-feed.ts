// Generated from registry/activity-feed/activity-feed.spec.mjs: edit the spec, then run `pnpm generate`.
// An activity feed: it loads, then shows who did what with reactions; Load more fetches the next page.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createActivityFeed, type FeedItem } from '@uispace/core/blocks/activity-feed'
import { RelativeTime } from './relative-time'
import { ReactionBar } from './reaction-bar'
import { Loader } from './loader'

@Component({
  selector: 'us-activity-feed',
  imports: [RelativeTime, ReactionBar, Loader],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="activity-feed" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="activity-feed-card" [attr.aria-busy]="state().loading ? 'true' : 'false'">
        <ul>
          @for (x of state().list; track x.id) {
            <li>
              <span data-slot="social-post-avatar" aria-hidden="true">
                @if (x.avatar) {
                  <img alt decoding="async" [attr.src]="x.avatar" />
                }
                {{ x.initials }}
              </span>
              <div>
                <p><b>{{ x.who }}</b> {{ x.action }} <b>{{ x.target }}</b></p>
                <small><us-relative-time [date]="x.at"></us-relative-time></small>
                <us-reaction-bar [reactions]="x.reactions"></us-reaction-bar>
              </div>
            </li>
          }
        </ul>
        @if (state().loading) {
          <div data-slot="activity-feed-loading"><us-loader label="Loading activity" size="sm"></us-loader></div>
        }
        @if (state().more) {
          <button type="button" data-slot="button" data-variant="outline" [disabled]="state().loading" (click)="controller.more()">{{ state().moreLabel }}</button>
        }
        @if (state().end) {
          <p data-slot="block-note">That’s everything.</p>
        }
      </div>
    </section>
  `,
})
export class ActivityFeed {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly items = input.required<FeedItem[]>()
  readonly pageSize = input<number>()
  readonly delay = input<number>()
  readonly more = output<{ shown: number }>()
  /** The class on <us-activity-feed>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createActivityFeed({
    heading: undefined,
    subheading: undefined,
    items: [] as FeedItem[],
    pageSize: undefined,
    delay: undefined,
    onMore: (event) => this.more.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setPageSize(this.pageSize()))
    effect(() => this.controller.setDelay(this.delay()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="activity-feed"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'activity-feed', controller: this.controller, agent: {'actions':{'more':'Load the next page of activity.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
