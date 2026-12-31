// Generated from registry/clip-timeline/clip-timeline.spec.mjs: edit the spec, then run `pnpm generate`.
// The timeline of a video or sound editor: tracks of clips to drag, trim from either end, split at the playhead and play through, snapping to each other as they go.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createClipTimeline, type TimelineClip, type TimelineTrack } from '@uispace/core/clip-timeline'

@Component({
  selector: 'us-clip-timeline',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="clip-timeline" data-us [attr.aria-label]="state().label" [attr.data-playing]="state().playing ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="clip-timeline-bar">
        <button type="button" data-slot="clip-timeline-play" [attr.aria-label]="state().playing ? 'Pause' : 'Play'" (click)="controller.toggle()">
          @if (state().playing) {
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.500h2v9H5zM9 3.500h2v9H9z"></path></svg>
          } @else {
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.200v9.600L12.800 8Z"></path></svg>
          }
        </button>
        <span data-slot="clip-timeline-clock">
          <b>{{ state().clock }}</b>
          <small>{{ ' / ' + state().total }}</small>
        </span>
        <span data-slot="clip-timeline-tools">
          <button type="button" data-slot="clip-timeline-tool" aria-label="Split at the playhead" [disabled]="!state().canSplit" (click)="controller.split()">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 2.500v11"></path>
              <path d="M5.500 5 2.500 8l3 3M10.500 5l3 3-3 3"></path>
            </svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Delete clip" data-agent-confirm="Delete this clip?" [disabled]="!state().picked" (click)="controller.remove()">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 4.500h10M6.500 4.500V3h3v1.500M4.500 4.500l.6 8.500h5.800l.6-8.500"></path>
            </svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Snap" [attr.aria-pressed]="state().snapping ? 'true' : 'false'" (click)="controller.toggleSnap()">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 3v5a4 4 0 0 0 8 0V3M4 5.500h2.500M9.500 5.500H12M6.500 3v5a1.500 1.500 0 0 0 3 0V3M4 3h2.500M9.500 3H12"></path>
            </svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Zoom out" [disabled]="!state().canZoomOut" (click)="controller.zoomBy(0.625)">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8"></path></svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Zoom in" [disabled]="!state().canZoomIn" (click)="controller.zoomBy(1.6)">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8M8 4v8"></path></svg>
          </button>
        </span>
      </header>
      <div data-slot="clip-timeline-scroll">
        <div data-slot="clip-timeline-body" [style.--wide]="state().wide" [style.--head]="state().head">
          <div data-slot="clip-timeline-ruler" aria-hidden="true">
            @for (m of state().marks; track m.id) {
              <span [style.--x]="m.x">{{ m.text }}</span>
            }
          </div>
          @for (t of state().tracks; track t.id) {
            <div data-slot="clip-timeline-track" [style.--c]="t.color">
              <div data-slot="clip-timeline-name">
                @if (t.icon) {
                  <i aria-hidden="true">{{ t.icon }}</i>
                }
                <span>{{ t.label }}</span>
              </div>
              <div data-slot="clip-timeline-lane" [attr.data-id]="t.id">
                @for (c of t.clips; track c.id) {
                  <div data-slot="clip-timeline-clip" role="button" tabindex="0" [attr.data-id]="c.id" [attr.aria-label]="c.aria" [attr.aria-pressed]="c.picked ? 'true' : 'false'" [attr.data-held]="c.held || undefined" [style.--x]="c.x" [style.--w]="c.w">
                    @if (c.image) {
                      <span data-slot="clip-timeline-film" aria-hidden="true" [style.--film]="c.image"></span>
                    }
                    @if (c.wave) {
                      <svg data-slot="clip-timeline-wave" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path [attr.d]="c.wave"></path></svg>
                    }
                    <span data-slot="clip-timeline-label" aria-hidden="true">{{ c.label }}</span>
                    <i data-edge="start" aria-hidden="true"></i>
                    <i data-edge="end" aria-hidden="true"></i>
                  </div>
                }
              </div>
            </div>
          }
          @if (state().guide) {
            <div data-slot="clip-timeline-guide" aria-hidden="true" [style.--x]="state().guide"></div>
          }
          <div data-slot="clip-timeline-head" role="slider" tabindex="0" aria-label="Playhead" aria-valuemin="0" [attr.aria-valuemax]="state().max" [attr.aria-valuenow]="state().now" [attr.aria-valuetext]="state().said"></div>
        </div>
      </div>
    </section>
  `,
})
export class ClipTimeline {
  readonly tracks = input.required<TimelineTrack[]>()
  readonly clips = input.required<TimelineClip[]>()
  readonly duration = input.required<number>()
  readonly time = input<number>()
  readonly snap = input<boolean>()
  readonly label = input<string>()
  readonly change = output<{ clips: TimelineClip[] }>()
  readonly timeChange = output<{ time: number; playing: boolean }>()
  readonly select = output<{ clip: TimelineClip | null }>()
  /** The class on <us-clip-timeline>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createClipTimeline({
    tracks: [] as TimelineTrack[],
    clips: [] as TimelineClip[],
    duration: undefined as unknown as number,
    time: undefined,
    snap: undefined,
    label: undefined,
    onChange: (event) => this.change.emit(event),
    onTimeChange: (event) => this.timeChange.emit(event),
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTracks(this.tracks()))
    effect(() => this.controller.setClips(this.clips()))
    effect(() => this.controller.setDuration(this.duration()))
    effect(() => this.controller.setTime(this.time()))
    effect(() => this.controller.setSnap(this.snap()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="clip-timeline"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'clip-timeline', controller: this.controller, agent: {'actions':{'toggle':'Play or pause.','seek':'Move the playhead: pass the seconds.','split':'Cut the chosen clip at the playhead.','remove':'Delete the chosen clip.','toggleSnap':'Snap to other clips, or move freely.','zoomBy':'Zoom: pass 2 for twice as close, 0.5 for half.'},'confirm':{'remove':'Delete this clip?'},'live':['clock','now','said','head','canSplit','playing','marks']} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
