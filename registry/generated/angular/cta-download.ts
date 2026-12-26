// Generated from registry/cta-download/cta-download.spec.mjs: edit the spec, then run `pnpm generate`.
// A download call to action: choose the platform and the button fills like a progress bar before saying the download started, beside a floating app icon.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCtaDownload, type Platform } from '@uispace/core/blocks/cta-download'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'

@Component({
  selector: 'us-cta-download',
  imports: [SegmentedControl, SegmentedControlIndicator, SegmentedControlItem],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="cta-download" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="cta-download-panel">
        <div data-slot="cta-download-icon" aria-hidden="true"><b>{{ state().mark }}</b></div>
        <div data-slot="cta-download-copy">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
          <div uiSegmentedControl [value]="state().platformPick" data-part="cta-download-platforms" aria-label="Platform" (valueChange)="controller.choose($any($event))">
            <span uiSegmentedControlIndicator></span>
            @for (x of state().platforms; track x.id) {
              <button uiSegmentedControlItem [value]="x.id">{{ x.label }}</button>
            }
          </div>
          <button type="button" data-slot="cta-download-button" [attr.data-busy]="state().busy ? '' : undefined" [attr.data-done]="state().done ? '' : undefined" (click)="controller.download()">
            <i aria-hidden="true"></i>
            <span aria-live="polite">{{ state().label }}</span>
          </button>
          <small data-slot="cta-download-meta">
            {{ state().app }}
            @if (state().version) {
              <span> {{ state().version }}</span>
            }
            @if (state().detail) {
              <span> · {{ state().detail }}</span>
            }
          </small>
        </div>
      </div>
    </section>
  `,
})
export class CtaDownload {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly app = input<string>()
  readonly version = input<string>()
  readonly platforms = input.required<Platform[]>()
  readonly download = output<{ platform: string }>()
  /** The class on <us-cta-download>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCtaDownload({
    heading: undefined as unknown as string,
    subheading: undefined,
    app: undefined,
    version: undefined,
    platforms: [] as Platform[],
    onDownload: (event) => this.download.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setApp(this.app()))
    effect(() => this.controller.setVersion(this.version()))
    effect(() => this.controller.setPlatforms(this.platforms()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="cta-download"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'cta-download', controller: this.controller, agent: {'actions':{'choose':'Choose the platform: pass its id.','download':'Start the download for the chosen platform.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
