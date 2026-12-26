// Generated from registry/pdf-viewer/pdf-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// Read a PDF in the page: thumbnails, zoom, search with every find marked, and text you can select. Draws only the pages near you.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPdfViewer } from '@uispace/core/pdf-viewer'

@Component({
  selector: 'us-pdf-viewer',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="pdf-viewer" role="group" data-us [attr.aria-label]="state().label" [attr.data-status]="state().status" [attr.class]="hostClass()" [style.--height]="state().height">
      <div data-slot="pdf-viewer-bar">
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Thumbnails" [attr.aria-pressed]="state().side ? 'true' : 'false'" (click)="controller.toggleThumbnails()">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3.500 2.500h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z"></path>
            <path d="M6 2.500v11"></path>
          </svg>
        </button>
        <b data-slot="pdf-viewer-name">{{ state().label }}</b>
        <span data-slot="pdf-viewer-pager">
          <button type="button" data-slot="pdf-viewer-tool" aria-label="Previous page" [disabled]="state().first" (click)="controller.turn(-1)">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 9.500 3.500-3.500 3.500 3.500"></path></svg>
          </button>
          <input data-slot="pdf-viewer-number" type="text" inputmode="numeric" aria-label="Page" autocomplete="off" />
          <span data-slot="pdf-viewer-total">of {{ state().total }}</span>
          <button type="button" data-slot="pdf-viewer-tool" aria-label="Next page" [disabled]="state().last" (click)="controller.turn(1)">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 6.500 3.500 3.500 3.500-3.500"></path></svg>
          </button>
        </span>
        <span data-slot="pdf-viewer-zoom">
          <button type="button" data-slot="pdf-viewer-tool" aria-label="Further away" [disabled]="!state().canOut" (click)="controller.zoom(-1)">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path></svg>
          </button>
          <button type="button" data-slot="pdf-viewer-percent" aria-label="Fit the width" [attr.data-on]="state().fitted ? '' : undefined" (click)="controller.fitWidth()">{{ state().percent }}</button>
          <button type="button" data-slot="pdf-viewer-tool" aria-label="Closer" [disabled]="!state().canIn" (click)="controller.zoom(1)">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path><path d="M8 3.500v9"></path></svg>
          </button>
        </span>
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Search" [attr.aria-pressed]="state().finding ? 'true' : 'false'" (click)="controller.toggleSearch()">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M7 2.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9Z"></path>
            <path d="m10.300 10.300 3.200 3.200"></path>
          </svg>
        </button>
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Download" (click)="controller.download()">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 2.500v8"></path>
            <path d="M4.500 7 8 10.500 11.500 7"></path>
            <path d="M3 13.500h10"></path>
          </svg>
        </button>
      </div>
      <div data-slot="pdf-viewer-body">
        @if (state().side) {
          <nav data-slot="pdf-viewer-thumbs" aria-label="Pages">
            @for (t of state().thumbs; track t.id) {
              <button type="button" data-slot="pdf-viewer-thumb" [attr.data-n]="t.n" [attr.aria-label]="t.label" [attr.aria-current]="t.on ? 'page' : undefined" (click)="controller.goTo(t.n)" [style.--ratio]="t.ratio">
                <canvas aria-hidden="true"></canvas>
                <span aria-hidden="true">{{ t.n }}</span>
                @if (t.found) {
                  <i aria-hidden="true">{{ t.found }}</i>
                }
              </button>
            }
          </nav>
        }
        <div data-slot="pdf-viewer-view" tabindex="0" role="region" aria-label="Document">
          @for (p of state().pages; track p.id) {
            <div data-slot="pdf-viewer-page" role="group" [attr.data-n]="p.n" [attr.aria-label]="p.label" [style.--w]="p.w" [style.--h]="p.h">
              <canvas aria-hidden="true"></canvas>
              <div data-slot="pdf-viewer-marks" aria-hidden="true"></div>
              <div data-slot="pdf-viewer-text"></div>
            </div>
          }
          @if (state().status !== 'ready') {
            <p data-slot="pdf-viewer-wait" role="status">{{ state().message }}</p>
          }
        </div>
        @if (state().finding) {
          <div data-slot="pdf-viewer-search" role="search">
            <input data-slot="pdf-viewer-find" type="text" aria-label="Find in the document" placeholder="Find in the document" autocomplete="off" />
            <span data-slot="pdf-viewer-found" role="status">{{ state().found }}</span>
            <button type="button" data-slot="pdf-viewer-tool" aria-label="Previous find" [disabled]="!state().hasHits" (click)="controller.next(-1)">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 9.500 3.500-3.500 3.500 3.500"></path></svg>
            </button>
            <button type="button" data-slot="pdf-viewer-tool" aria-label="Next find" [disabled]="!state().hasHits" (click)="controller.next(1)">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 6.500 3.500 3.500 3.500-3.500"></path></svg>
            </button>
            <button type="button" data-slot="pdf-viewer-tool" aria-label="Close the search" (click)="controller.toggleSearch()">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8"></path><path d="m12 4-8 8"></path></svg>
            </button>
          </div>
        }
      </div>
    </section>
  `,
})
export class PdfViewer {
  readonly src = input.required<string | Uint8Array | ArrayBuffer>()
  readonly name = input<string>()
  readonly page = input<number>()
  readonly height = input<number>()
  readonly thumbnails = input<boolean>()
  readonly worker = input<string>()
  readonly pageChange = output<{ page: number; pages: number }>()
  readonly opened = output<{ pages: number; title: string }>()
  /** The class on <us-pdf-viewer>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPdfViewer({
    src: undefined as unknown as string | Uint8Array | ArrayBuffer,
    name: undefined,
    page: undefined,
    height: undefined,
    thumbnails: undefined,
    worker: undefined,
    onPageChange: (event) => this.pageChange.emit(event),
    onLoad: (event) => this.opened.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSrc(this.src()))
    effect(() => this.controller.setName(this.name()))
    effect(() => this.controller.setPage(this.page()))
    effect(() => this.controller.setHeight(this.height()))
    effect(() => this.controller.setThumbnails(this.thumbnails()))
    effect(() => this.controller.setWorker(this.worker()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="pdf-viewer"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'pdf-viewer', controller: this.controller, agent: {'actions':{'goTo':'Go to a page: pass its number.','turn':'Go on or back by a number of pages.','find':'Find words in the whole document.','next':'Go to the next find; -1 for the one before.','zoom':'Closer or further: pass 1 or -1.','fitWidth':'Make the page as wide as the frame.','download':'Save the document.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
