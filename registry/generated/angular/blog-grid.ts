// Generated from registry/blog-grid/blog-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// Blog posts in a grid with category chips: choosing one lets the other posts go and the rest settle in.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createBlogGrid, type Post } from '@uispace/core/blocks/blog-grid'

@Component({
  selector: 'us-blog-grid',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="blog-grid" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      <div data-slot="blog-grid-chips" role="group" aria-label="Categories">
        @for (c of state().chips; track c.id) {
          <button type="button" data-slot="blog-grid-chip" [attr.aria-pressed]="c.on ? 'true' : 'false'" (click)="controller.filter(c.id)">{{ c.label }}</button>
        }
      </div>
      <ul data-slot="blog-grid-list">
        @for (p of state().cards; track p.id) {
          <li data-slot="blog-grid-card" [style.--i]="p.index" [style.--hue]="p.hue">
            <div data-slot="blog-grid-cover" aria-hidden="true">
              @if (p.image) {
                <img data-slot="blog-grid-image" alt draggable="false" decoding="async" [attr.src]="p.image" />
              }
              <span>{{ p.category }}</span>
            </div>
            <div data-slot="blog-grid-body">
              <p data-slot="blog-grid-meta">{{ p.when }} · {{ p.read }}</p>
              <h3>
                <button type="button" data-slot="blog-grid-link" (click)="controller.open(p.id)">{{ p.title }}</button>
              </h3>
              <p data-slot="blog-grid-excerpt">{{ p.excerpt }}</p>
              <p data-slot="blog-grid-author">By {{ p.author }}</p>
            </div>
          </li>
        }
      </ul>
    </section>
  `,
})
export class BlogGrid {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly posts = input.required<Post[]>()
  readonly all = input<string>()
  readonly open = output<{ id: string }>()
  /** The class on <us-blog-grid>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBlogGrid({
    title: undefined as unknown as string,
    subtitle: undefined,
    posts: [] as Post[],
    all: undefined,
    onOpen: (event) => this.open.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setPosts(this.posts()))
    effect(() => this.controller.setAll(this.all()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="blog-grid"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'blog-grid', controller: this.controller, agent: {'actions':{'filter':'Show one category: pass its name as on the chip.','open':'Open a post: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
