// Generated from registry/dev-playground/dev-playground.spec.mjs: edit the spec, then run `pnpm generate`.
// A code playground: the file beside a terminal; Run plays the output into the terminal.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createDevPlayground, type TerminalLine } from '@uiverse/core/blocks/dev-playground'
import { CodeBlock } from './code-block'
import { Terminal } from './terminal'

@Component({
  selector: 'uv-dev-playground',
  imports: [NgTemplateOutlet, CodeBlock, Terminal],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dev-playground" data-block [attr.data-visible]="state().visible ? '' : undefined">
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
            <button type="button" data-slot="button" [disabled]="state().running" (click)="controller.run()">{{ state().runLabel }}</button>
          </header>
          <uv-code-block [code]="state().code" [filename]="state().filename"></uv-code-block>
        </article>
        <article data-slot="block-panel" data-panel="output">
          <header data-slot="block-panel-head"><h3>Output</h3></header>
          <uv-terminal heading="zsh — playground" [lines]="state().lines"></uv-terminal>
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="dev-playground"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
