// Generated from registry/blossom-picker/blossom-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour picker that opens like a flower: pick a petal, then shade it lighter or darker on the arc beside it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createBlossomPicker } from '@uispace/core/blossom-picker'

@Component({
  selector: 'us-blossom-picker',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="blossom-picker" data-us [attr.data-closed]="state().open ? undefined : ''" [attr.class]="hostClass()" [style.--blossom]="state().color" [style.--blossom-base]="state().base" [style.--blossom-light]="state().light" [style.--blossom-dark]="state().dark" [style.--blossom-thumb]="state().thumb">
      <div data-slot="blossom-picker-flower" role="radiogroup" aria-label="Colour">
        @for (x of state().petals; track x.id) {
          <button type="button" data-slot="blossom-picker-petal" role="radio" [attr.aria-hidden]="state().open ? undefined : 'true'" [attr.data-ring]="x.ring" [attr.aria-checked]="x.on ? 'true' : 'false'" [attr.aria-label]="x.label" [attr.title]="x.label" [attr.tabindex]="x.tab" (click)="controller.pick(x.i)" [style.--angle]="x.angle" [style.--petal]="x.color" [style.--din]="x.din" [style.--dout]="x.dout"></button>
        }
      </div>
      <button type="button" data-slot="blossom-picker-center" [attr.aria-expanded]="state().open ? 'true' : 'false'" [attr.aria-label]="state().toggleLabel" (click)="controller.toggle()"></button>
      <div data-slot="blossom-picker-arc">
        <span data-slot="blossom-picker-thumb" role="slider" aria-label="Shade" aria-valuemin="0" aria-valuemax="100" aria-orientation="vertical" [attr.tabindex]="state().open ? 0 : -1" [attr.aria-hidden]="state().open ? undefined : 'true'" [attr.aria-valuenow]="state().shade" [attr.aria-valuetext]="state().shadeText"></span>
      </div>
      <output data-slot="blossom-picker-value" aria-live="polite">
        <span aria-hidden="true"></span>
        <b>{{ state().hex }}</b>
        <small>{{ state().name }} · {{ state().shadeText }}</small>
      </output>
    </div>
  `,
})
export class BlossomPicker {
  readonly hues = input<number[]>()
  readonly pastels = input<number[]>()
  readonly selected = input<number>()
  readonly shade = input<number>()
  readonly closed = input<boolean>()
  readonly change = output<{ color: string; hex: string; index: number; shade: number }>()
  readonly openChange = output<{ open: boolean }>()
  /** The class on <us-blossom-picker>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBlossomPicker({
    hues: undefined,
    pastels: undefined,
    selected: undefined,
    shade: undefined,
    closed: undefined,
    onChange: (event) => this.change.emit(event),
    onOpenChange: (event) => this.openChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHues(this.hues()))
    effect(() => this.controller.setPastels(this.pastels()))
    effect(() => this.controller.setSelected(this.selected()))
    effect(() => this.controller.setShade(this.shade()))
    effect(() => this.controller.setClosed(this.closed()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="blossom-picker"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'blossom-picker', controller: this.controller, agent: {'actions':{'pick':'Pick a colour by its petal index (outer petals first).','shadeTo':'Set the shade from 0 (lightest) to 100 (darkest).','toggle':'Fold the petals shut or open them: pass true to open, false to close, nothing to switch.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
