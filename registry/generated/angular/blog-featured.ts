// Generated from registry/blog-featured/blog-featured.spec.mjs: edit the spec, then run `pnpm generate`.
// A blog front page: one post featured large beside the next few; choosing a side post brings it to the front with a cross-fade.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createBlogFeatured, type FeaturedPost } from '@uispace/core/blocks/blog-featured'

@Component({
  selector: 'us-blog-featured',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="blog-featured" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="block-head">
        <h2>{{ state().heading }}</h2>
        <p>{{ state().subheading }}</p>
      </header>
      <div data-slot="blog-featured-grid">
        @for (p of state().lead; track p.id) {
          <article data-slot="blog-featured-lead" [style.--hue]="p.hue">
            <div data-slot="blog-featured-cover" aria-hidden="true">
              @if (p.image) {
                <img data-slot="blog-featured-image" alt draggable="false" decoding="async" [attr.src]="p.image" />
              }
              <i></i>
              <i></i>
              <span>{{ p.category }}</span>
            </div>
            <p data-slot="blog-featured-meta">{{ p.category }} · {{ p.date }} · {{ p.read }}</p>
            <h3>
              <button type="button" data-slot="blog-featured-link" (click)="controller.open(p.id)">{{ p.title }}</button>
            </h3>
            <p>{{ p.excerpt }}</p>
            <p data-slot="blog-featured-author">
              <span aria-hidden="true">
                @if (p.avatar) {
                  <img data-slot="blog-featured-avatar" alt draggable="false" decoding="async" [attr.src]="p.avatar" />
                }
                {{ p.initials }}
              </span>
              {{ p.author }}
            </p>
          </article>
        }
        <ul data-slot="blog-featured-side">
          @for (p of state().side; track p.id) {
            <li [style.--hue]="p.hue" [style.--i]="p.i">
              <button type="button" data-slot="blog-featured-item" (click)="controller.feature(p.id)">
                <span data-slot="blog-featured-thumb" aria-hidden="true">
                  @if (p.image) {
                    <img data-slot="blog-featured-image" alt draggable="false" decoding="async" [attr.src]="p.image" />
                  }
                </span>
                <span>
                  <small>{{ p.category }} · {{ p.read }}</small>
                  <b>{{ p.title }}</b>
                </span>
              </button>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class BlogFeatured {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly posts = input.required<FeaturedPost[]>()
  readonly open = output<{ id: string }>()
  /** The class on <us-blog-featured>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBlogFeatured({
    heading: undefined as unknown as string,
    subheading: undefined,
    posts: [] as FeaturedPost[],
    onOpen: (event) => this.open.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPosts(this.posts()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="blog-featured"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'blog-featured', controller: this.controller, agent: {'actions':{'feature':'Bring a side post to the front: pass its id.','open':'Open a post: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
