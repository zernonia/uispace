// The first try: it builds, and passes 16 of the 17 checks. Kept for the Port skill's page.
import { Component, computed, input, output, signal } from '@angular/core'
import { clamp, holding, keyed } from '../stepper-core'

@Component({
  selector: 'stepper-first',
  template: `
    <div class="stepper">
      @if (buttons()) { <button type="button" tabindex="-1" [attr.aria-label]="'Less, ' + label()" [attr.aria-disabled]="shown() <= min()" (pointerdown)="less.start()" (pointerup)="less.stop()" (pointerleave)="less.stop()" (pointercancel)="less.stop()" (click)="$event.detail === 0 && go(shown() - step())">−</button> }
      <span role="spinbutton" tabindex="0" [attr.aria-label]="label()" [attr.aria-valuenow]="shown()" [attr.aria-valuemin]="min()" [attr.aria-valuemax]="max()" (keydown)="keys($event)">{{ shown() }}</span>
      @if (buttons()) { <button type="button" tabindex="-1" [attr.aria-label]="'More, ' + label()" [attr.aria-disabled]="shown() >= max()" (pointerdown)="more.start()" (pointerup)="more.stop()" (pointerleave)="more.stop()" (pointercancel)="more.stop()" (click)="$event.detail === 0 && go(shown() + step())">+</button> }
    </div>`,
})
export class Stepper {
  readonly value = input<number>()
  readonly defaultValue = input(0)
  readonly min = input(0)
  readonly max = input(10)
  readonly step = input(1)
  readonly label = input('')
  readonly buttons = input(true)
  readonly valueChange = output<number>()

  // Inputs aren't in yet while the class is being made: read the default when it is needed.
  readonly inner = signal<number | undefined>(undefined)
  readonly shown = computed(() => this.value() ?? this.inner() ?? this.defaultValue())
  readonly less = holding(() => this.go(this.shown() - this.step()))
  readonly more = holding(() => this.go(this.shown() + this.step()))

  go(to: number) {
    const next = clamp(to, { min: this.min(), max: this.max() })
    if (next === this.shown()) return
    this.inner.set(next)
    this.valueChange.emit(next)
  }
  keys(e: KeyboardEvent) {
    const to = keyed(e.key, { shown: this.shown(), min: this.min(), max: this.max(), step: this.step() })
    if (to === undefined) return
    e.preventDefault()
    this.go(to)
  }
  ngOnDestroy() { this.less.stop(); this.more.stop() }
}
