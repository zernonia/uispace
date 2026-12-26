// Generated from registry/dev-playground/dev-playground.spec.mjs: edit the spec, then run `pnpm generate`.
// A code playground: the file beside a terminal; Run plays the output into the terminal.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDevPlayground, type TerminalLine } from '@uispace/core/blocks/dev-playground'
import { CodeBlock } from './code-block'
import { Terminal } from './terminal'

@Component({
  selector: 'us-dev-playground',
  imports: [CodeBlock, Terminal],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dev-playground" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="dev-playground-grid">
        <article data-slot="block-panel" data-panel="code">
          <header data-slot="block-panel-head">
            <h3>Editor</h3>
            <button type="button" data-slot="button" data-variant="solid" [disabled]="state().running" (click)="controller.run()">{{ state().runLabel }}</button>
          </header>
          <us-code-block [code]="state().code" [filename]="state().filename"></us-code-block>
        </article>
        <article data-slot="block-panel" data-panel="output">
          <header data-slot="block-panel-head"><h3>Output</h3></header>
          <us-terminal heading="zsh — playground" [lines]="state().lines"></us-terminal>
          @if (state().empty) {
            <p data-slot="block-note">Press Run to see the output.</p>
          }
        </article>
      </div>
    </section>
  `,
})
export class DevPlayground {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly code = input.required<string>()
  readonly filename = input<string>()
  readonly output = input.required<TerminalLine[]>()
  readonly run = output<{ runs: number }>()
  /** The class on <us-dev-playground>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDevPlayground({
    heading: undefined,
    subheading: undefined,
    code: undefined as unknown as string,
    filename: undefined,
    output: [] as TerminalLine[],
    onRun: (event) => this.run.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setCode(this.code()))
    effect(() => this.controller.setFilename(this.filename()))
    effect(() => this.controller.setOutput(this.output()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dev-playground"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dev-playground', controller: this.controller, agent: {'actions':{'run':'Run the code and play its output into the terminal.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
