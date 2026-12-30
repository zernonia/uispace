// Generated from registry/seat-picker/seat-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Pick seats in a room drawn from a few lines of text. Prices show as you point, one press finds the best seats left side by side, and the total rolls along.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSeatPicker, type SeatRow, type SeatKind, type SeatPick } from '@uispace/core/blocks/seat-picker'
import { NumberTicker } from './number-ticker'

@Component({
  selector: 'us-seat-picker',
  imports: [NumberTicker],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="seat-picker" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="seat-picker-card">
        <div data-slot="seat-picker-hall">
          <p data-slot="seat-picker-stage">{{ state().stage }}</p>
          <div data-slot="seat-picker-room" role="group" aria-label="Seats" [style.--ratio]="state().ratio" [style.--cell]="state().cell">
            @for (s of state().seats; track s.id) {
              <button type="button" data-slot="seat-picker-seat" [attr.data-id]="s.id" [attr.aria-label]="s.aria" [attr.aria-pressed]="s.on ? 'true' : 'false'" [attr.aria-disabled]="s.taken ? 'true' : undefined" [attr.tabindex]="s.tab" (click)="controller.pick(s.id)" [style.--x]="s.x" [style.--y]="s.y" [style.--turn]="s.turn" [style.--c]="s.color" [style.--late]="s.late">
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2.800 6.300 2.200 2.200 4.200-4.700"></path></svg>
              </button>
            }
            @if (state().tip) {
              <div data-slot="seat-picker-tip" aria-hidden="true" [style.--x]="state().tip?.x" [style.--y]="state().tip?.y" [style.--c]="state().tip?.color">
                <small>{{ state().tip?.seat }}</small>
                <b>{{ state().tip?.price }}</b>
                <small>{{ state().tip?.kind }}</small>
              </div>
            }
          </div>
          <ul data-slot="seat-picker-key">
            @for (k of state().kinds; track k.id) {
              <li [style.--c]="k.color">
                <i aria-hidden="true"></i>
                <span>{{ k.label }}</span>
                <b>{{ k.price }}</b>
              </li>
            }
            <li data-taken>
              <i aria-hidden="true"></i>
              <span>{{ state().takenLabel }}</span>
            </li>
          </ul>
        </div>
        <aside data-slot="seat-picker-side">
          <div data-slot="seat-picker-best" role="group" [attr.aria-label]="state().bestLabel">
            <span>{{ state().bestLabel }}</span>
            @for (c of state().counts; track c.n) {
              <button type="button" data-slot="seat-picker-count" [attr.aria-label]="state().bestLabel + ' ' + c.n" (click)="controller.best(c.n)">{{ c.n }}</button>
            }
          </div>
          @if (state().none) {
            <p data-slot="seat-picker-empty">{{ state().emptyLabel }}</p>
          } @else {
            <ul data-slot="seat-picker-list">
              @for (t of state().chosen; track t.id) {
                <li [style.--c]="t.color">
                  <i aria-hidden="true"></i>
                  <span>{{ t.label }}</span>
                  <b>{{ t.price }}</b>
                  <button type="button" [attr.aria-label]="t.drop" (click)="controller.pick(t.id)">
                    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 3 6 6"></path><path d="m9 3-6 6"></path></svg>
                  </button>
                </li>
              }
            </ul>
          }
          <p data-slot="seat-picker-total">
            <small>{{ state().totalLabel }}</small>
            <us-number-ticker [value]="state().total" [format]="state().format"></us-number-ticker>
          </p>
          <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Book these seats." [disabled]="state().none" (click)="controller.book()">{{ state().cta }}</button>
          <span data-slot="sr-only" role="status">{{ state().said }}</span>
        </aside>
      </div>
    </section>
  `,
})
export class SeatPicker {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly rows = input.required<SeatRow[]>()
  readonly kinds = input.required<SeatKind[]>()
  readonly taken = input<string[]>()
  readonly picked = input<string[]>()
  readonly max = input<number>()
  readonly curve = input<number>()
  readonly currency = input<string>()
  readonly stage = input<string>()
  readonly bestLabel = input<string>()
  readonly emptyLabel = input<string>()
  readonly takenLabel = input<string>()
  readonly totalLabel = input<string>()
  readonly cta = input<string>()
  readonly change = output<SeatPick>()
  readonly book = output<SeatPick>()
  /** The class on <us-seat-picker>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSeatPicker({
    heading: undefined,
    subheading: undefined,
    rows: [] as SeatRow[],
    kinds: [] as SeatKind[],
    taken: undefined,
    picked: undefined,
    max: undefined,
    curve: undefined,
    currency: undefined,
    stage: undefined,
    bestLabel: undefined,
    emptyLabel: undefined,
    takenLabel: undefined,
    totalLabel: undefined,
    cta: undefined,
    onChange: (event) => this.change.emit(event),
    onBook: (event) => this.book.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setRows(this.rows()))
    effect(() => this.controller.setKinds(this.kinds()))
    effect(() => this.controller.setTaken(this.taken()))
    effect(() => this.controller.setPicked(this.picked()))
    effect(() => this.controller.setMax(this.max()))
    effect(() => this.controller.setCurve(this.curve()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setStage(this.stage()))
    effect(() => this.controller.setBestLabel(this.bestLabel()))
    effect(() => this.controller.setEmptyLabel(this.emptyLabel()))
    effect(() => this.controller.setTakenLabel(this.takenLabel()))
    effect(() => this.controller.setTotalLabel(this.totalLabel()))
    effect(() => this.controller.setCta(this.cta()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="seat-picker"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'seat-picker', controller: this.controller, agent: {'actions':{'pick':'Take a seat, or give it back: pass its id, such as \'C7\'.','best':'Pick the best seats left, side by side: pass how many.','book':'Book the seats picked.'},'confirm':{'book':'Book these seats.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
