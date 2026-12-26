// Generated from registry/phone-input/phone-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A phone number field with a searchable country list. Numbers take their country’s spacing as you type, and pasting one with its + code finds the country.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPhoneInput } from '@uispace/core/phone-input'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/angular/popover'

@Component({
  selector: 'us-phone-input',
  imports: [Popover, PopoverContent, PopoverTrigger],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="phone-input" role="group" data-us [attr.aria-label]="state().label" [attr.data-valid]="state().valid ? '' : undefined" [attr.data-disabled]="state().disabled ? '' : undefined" [attr.class]="hostClass()">
      <ng-container uiPopover [open]="state().open" (openChange)="controller.setOpen($any($event))">
        <button uiPopoverTrigger [disabled]="state().disabled" data-part="phone-input-country" [attr.aria-label]="state().countryLabel">
          <span data-slot="phone-input-flag" aria-hidden="true">{{ state().flag }}</span>
          <span data-slot="phone-input-dial" aria-hidden="true">{{ state().dial }}</span>
          <i data-slot="phone-input-arrow" aria-hidden="true"></i>
        </button>
        <div *uiPopoverContent="{ side: 'bottom', align: 'start' }" data-part="phone-input-picker" aria-label="Country" data-us>
          <input data-slot="phone-input-search" type="search" placeholder="Search a country or code" autocomplete="off" role="combobox" aria-label="Search a country or code" aria-expanded="true" aria-controls="phone-input-countries" aria-autocomplete="list" [attr.aria-activedescendant]="state().activeId" />
          <div data-slot="phone-input-list" id="phone-input-countries" role="listbox" aria-label="Countries">
            @for (c of state().options; track c.id) {
              <div data-slot="phone-input-option" role="option" [attr.id]="c.dom" [attr.aria-selected]="c.on ? 'true' : 'false'" [attr.data-active]="c.active ? '' : undefined" (click)="controller.pick(c.id)">
                <span aria-hidden="true">{{ c.flag }}</span>
                <b>{{ c.name }}</b>
                <small>{{ c.dial }}</small>
              </div>
            }
          </div>
          @if (state().none) {
            <p data-slot="phone-input-empty">No country matches.</p>
          }
        </div>
      </ng-container>
      <input data-slot="phone-input-field" type="tel" autocomplete="tel-national" [attr.placeholder]="state().hint" [attr.aria-label]="state().label" [disabled]="state().disabled" />
      <span data-slot="phone-input-done" aria-hidden="true"></span>
    </div>
  `,
})
export class PhoneInput {
  readonly value = input<string>()
  readonly country = input<string>()
  readonly preferred = input<string[]>()
  readonly label = input<string>()
  readonly disabled = input<boolean>()
  readonly valueChange = output<{ value: string; country: string; valid: boolean }>()
  /** The class on <us-phone-input>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPhoneInput({
    value: undefined,
    country: undefined,
    preferred: undefined,
    label: undefined,
    disabled: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setCountry(this.country()))
    effect(() => this.controller.setPreferred(this.preferred()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setDisabled(this.disabled()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="phone-input"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'phone-input', controller: this.controller, agent: {'actions':{'pick':'Choose the country: pass its two-letter code.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
