// Generated from registry/filter-builder/filter-builder.spec.mjs: edit the spec, then run `pnpm generate`.
// Rules people can build themselves: a field, a condition and a value, joined by and / or, in groups inside groups. A small helper runs the result over your rows.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFilterBuilder, type FilterField, type FilterGroup } from '@uispace/core/filter-builder'

@Component({
  selector: 'us-filter-builder',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="filter-builder" role="group" aria-label="Filters" data-us [attr.class]="hostClass()">
      <ul data-slot="filter-builder-rows">
        @for (r of state().rows; track r.id) {
          <li data-slot="filter-builder-row" [attr.data-level]="r.level" [attr.data-start]="r.start" [attr.data-end]="r.end">
            <div data-slot="filter-builder-line" [attr.data-group]="r.group ? '' : undefined">
              @if (r.canJoin) {
                <button type="button" data-slot="filter-builder-join" [attr.aria-label]="r.joinLabel" (click)="controller.toggleJoin(r.joinId)">{{ r.lead }}</button>
              } @else {
                <span data-slot="filter-builder-lead">{{ r.lead }}</span>
              }
              @if (r.group) {
                <span data-slot="filter-builder-group">{{ r.name }}</span>
              } @else {
                <div data-slot="filter-builder-fields">
                  <span data-slot="filter-builder-select" data-for="field">
                    <select data-part="field" aria-label="Field" [attr.data-rule]="r.id" [attr.data-value]="r.field">
                      @for (o of state().fields; track o.value) {
                        <option [attr.value]="o.value">{{ o.label }}</option>
                      }
                    </select>
                  </span>
                  <span data-slot="filter-builder-select" data-for="op">
                    <select data-part="op" aria-label="Condition" [attr.data-rule]="r.id" [attr.data-value]="r.op">
                      @for (o of r.ops; track o.value) {
                        <option [attr.value]="o.value">{{ o.label }}</option>
                      }
                    </select>
                  </span>
                  @if (r.kind === 'choice') {
                    <span data-slot="filter-builder-select" data-for="value">
                      <select data-part="value" aria-label="Value" [attr.data-rule]="r.id" [attr.data-value]="r.value">
                        @for (o of r.choices; track o.value) {
                          <option [attr.value]="o.value">{{ o.label }}</option>
                        }
                      </select>
                    </span>
                  }
                  @if (r.kind === 'input') {
                    <input data-slot="filter-builder-value" data-part="value" placeholder="Value" aria-label="Value" [attr.data-rule]="r.id" [attr.data-value]="r.value" [attr.type]="r.input" />
                  }
                </div>
              }
              @if (r.group) {
                <button type="button" data-slot="filter-builder-add" [attr.data-to]="r.id" (click)="controller.addRule(r.id)">Add rule</button>
              }
              @if (r.deep) {
                <button type="button" data-slot="filter-builder-add" (click)="controller.addGroup(r.id)">Add group</button>
              }
              <button type="button" data-slot="filter-builder-remove" [attr.aria-label]="r.removeLabel" (click)="controller.remove(r.id)"></button>
            </div>
          </li>
        }
      </ul>
      @if (state().empty) {
        <p data-slot="filter-builder-empty">No rules yet: everything is shown.</p>
      }
      <footer data-slot="filter-builder-foot">
        <button type="button" data-slot="filter-builder-add" (click)="controller.addRule('root')">Add rule</button>
        @if (state().canGroup) {
          <button type="button" data-slot="filter-builder-add" (click)="controller.addGroup('root')">Add group</button>
        }
        <span data-slot="filter-builder-count" aria-live="polite">{{ state().summary }}</span>
      </footer>
    </section>
  `,
})
export class FilterBuilder {
  readonly fields = input.required<FilterField[]>()
  readonly value = input<FilterGroup>()
  readonly depth = input<number>()
  readonly valueChange = output<{ value: FilterGroup; count: number }>()
  /** The class on <us-filter-builder>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFilterBuilder({
    fields: [] as FilterField[],
    value: undefined,
    depth: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setFields(this.fields()))
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setDepth(this.depth()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="filter-builder"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'filter-builder', controller: this.controller, agent: {'actions':{'addRule':'Add a rule: pass the group id, or \'root\'.','addGroup':'Add a group of rules: pass the group id it goes in, or \'root\'.','remove':'Remove a rule or a group: pass its id.','toggleJoin':'Switch a group between \'and\' and \'or\': pass its id.','clear':'Remove every rule.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
