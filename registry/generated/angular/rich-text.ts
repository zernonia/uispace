// Generated from registry/rich-text/rich-text.spec.mjs: edit the spec, then run `pnpm generate`.
// A writing box on Tiptap: headings, lists, quotes and links, a bar over what you select, and a menu of blocks when you press /.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createRichText } from '@uispace/core/rich-text'

@Component({
  selector: 'us-rich-text',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="rich-text" data-us [attr.data-ready]="state().ready ? '' : undefined" [attr.class]="hostClass()">
      @if (state().tools) {
        <div data-slot="rich-text-bar" role="toolbar" aria-label="Formatting">
          <span data-slot="rich-text-kinds">
            <select data-slot="rich-text-kind" aria-label="Kind of block">
              @for (k of state().kinds; track k.id) {
                <option [attr.value]="k.id" [attr.selected]="k.id === state().kind">{{ k.label }}</option>
              }
            </select>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 6.500 3.500 3.500 3.500-3.500"></path></svg>
          </span>
          <span data-slot="rich-text-group">
            <button type="button" data-slot="rich-text-tool" aria-label="Bold" [attr.aria-pressed]="state().bold ? 'true' : 'false'" (click)="controller.mark('bold')"><b aria-hidden="true">B</b></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Italic" [attr.aria-pressed]="state().italic ? 'true' : 'false'" (click)="controller.mark('italic')"><i aria-hidden="true">I</i></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Underline" [attr.aria-pressed]="state().underline ? 'true' : 'false'" (click)="controller.mark('underline')"><u aria-hidden="true">U</u></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Strikethrough" [attr.aria-pressed]="state().strike ? 'true' : 'false'" (click)="controller.mark('strike')">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10"></path>
                <path d="M11 5.200C10.700 3.800 9.500 3 8 3 6.300 3 5 3.900 5 5.300c0 .9.500 1.500 1.300 1.900"></path>
                <path d="M5 10.800C5.300 12.200 6.500 13 8 13c1.700 0 3-.9 3-2.300 0-.4-.1-.8-.3-1.100"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Code" [attr.aria-pressed]="state().code ? 'true' : 'false'" (click)="controller.mark('code')">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5.500 4.500 2 8l3.500 3.500"></path>
                <path d="M10.500 4.500 14 8l-3.500 3.500"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Link" [attr.aria-pressed]="state().linked ? 'true' : 'false'" (click)="controller.askLink()">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M7 9a2.800 2.800 0 0 0 4.200.3l1.700-1.700a2.800 2.800 0 0 0-4-4L8 4.600"></path>
                <path d="M9 7a2.800 2.800 0 0 0-4.200-.3L3.100 8.400a2.800 2.800 0 0 0 4 4L8 11.400"></path>
              </svg>
            </button>
          </span>
          <span data-slot="rich-text-group">
            <button type="button" data-slot="rich-text-tool" aria-label="List" [attr.aria-pressed]="state().kind === 'bullet' ? 'true' : 'false'" (click)="controller.block('bullet')">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6.500 4H14"></path>
                <path d="M6.500 8H14"></path>
                <path d="M6.500 12H14"></path>
                <path d="M2.500 4h.01"></path>
                <path d="M2.500 8h.01"></path>
                <path d="M2.500 12h.01"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Numbered list" [attr.aria-pressed]="state().kind === 'number' ? 'true' : 'false'" (click)="controller.block('number')">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M7 4h7"></path>
                <path d="M7 8h7"></path>
                <path d="M7 12h7"></path>
                <path d="M2.200 3 3.500 2.500V6"></path>
                <path d="M2.200 10.300c.3-.6 2-.7 2 .4 0 .8-2 1.300-2 2.600h2.200"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Quote" [attr.aria-pressed]="state().kind === 'quote' ? 'true' : 'false'" (click)="controller.block('quote')">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 9.500h3v-3H3v3c0 1.500.5 2.500 2 3"></path>
                <path d="M9.500 9.500h3v-3h-3v3c0 1.500.5 2.500 2 3"></path>
              </svg>
            </button>
          </span>
          <span data-slot="rich-text-group" data-end>
            <button type="button" data-slot="rich-text-tool" aria-label="Undo" [disabled]="!state().canUndo" (click)="controller.undo()">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 9.500 2.500 6 6 2.500"></path>
                <path d="M2.500 6h7a3.750 3.750 0 0 1 0 7.500H7"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Redo" [disabled]="!state().canRedo" (click)="controller.redo()">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m10 9.500 3.500-3.500L10 2.500"></path>
                <path d="M13.500 6h-7a3.750 3.750 0 0 0 0 7.500H9"></path>
              </svg>
            </button>
          </span>
        </div>
      }
      <div data-slot="rich-text-page"></div>
      @if (state().empty) {
        <p data-slot="rich-text-placeholder" aria-hidden="true" [attr.data-bar]="state().tools ? '' : undefined">{{ state().placeholder }}</p>
      }
      <div data-slot="rich-text-foot"><span>{{ state().count }}</span></div>
      <div data-slot="rich-text-bubble" popover="manual" role="group" aria-label="Format the selection">
        @if (state().linking) {
          <span data-slot="rich-text-linker">
            <input data-slot="rich-text-address" type="text" inputmode="url" aria-label="Address of the link" placeholder="Paste an address, press Enter" autocomplete="off" />
          </span>
        } @else {
          <span data-slot="rich-text-group">
            <button type="button" data-slot="rich-text-tool" aria-label="Bold" [attr.aria-pressed]="state().bold ? 'true' : 'false'" (click)="controller.mark('bold')"><b aria-hidden="true">B</b></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Italic" [attr.aria-pressed]="state().italic ? 'true' : 'false'" (click)="controller.mark('italic')"><i aria-hidden="true">I</i></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Underline" [attr.aria-pressed]="state().underline ? 'true' : 'false'" (click)="controller.mark('underline')"><u aria-hidden="true">U</u></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Strikethrough" [attr.aria-pressed]="state().strike ? 'true' : 'false'" (click)="controller.mark('strike')">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10"></path>
                <path d="M11 5.200C10.700 3.800 9.500 3 8 3 6.300 3 5 3.900 5 5.300c0 .9.500 1.500 1.300 1.900"></path>
                <path d="M5 10.800C5.300 12.200 6.500 13 8 13c1.700 0 3-.9 3-2.300 0-.4-.1-.8-.3-1.100"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Code" [attr.aria-pressed]="state().code ? 'true' : 'false'" (click)="controller.mark('code')">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5.500 4.500 2 8l3.500 3.500"></path>
                <path d="M10.500 4.500 14 8l-3.500 3.500"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Link" [attr.aria-pressed]="state().linked ? 'true' : 'false'" (click)="controller.askLink()">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M7 9a2.800 2.800 0 0 0 4.200.3l1.700-1.700a2.800 2.800 0 0 0-4-4L8 4.600"></path>
                <path d="M9 7a2.800 2.800 0 0 0-4.200-.3L3.100 8.400a2.800 2.800 0 0 0 4 4L8 11.400"></path>
              </svg>
            </button>
          </span>
        }
      </div>
      <div data-slot="rich-text-menu" popover="manual" role="listbox" aria-label="Blocks">
        @for (b of state().blocks; track b.id) {
          <div role="option" data-slot="rich-text-block" [attr.id]="b.dom" [attr.aria-selected]="b.active ? 'true' : 'false'" [attr.data-active]="b.active ? '' : undefined" [attr.data-kind]="b.id" (click)="controller.block(b.id)">
            <span data-slot="rich-text-mark" aria-hidden="true"></span>
            <span><b>{{ b.label }}</b><small>{{ b.hint }}</small></span>
            <kbd aria-hidden="true">{{ b.keys }}</kbd>
          </div>
        }
      </div>
    </section>
  `,
})
export class RichText {
  readonly value = input<string>()
  readonly placeholder = input<string>()
  readonly label = input<string>()
  readonly toolbar = input<boolean>()
  readonly readonly = input<boolean>()
  readonly valueChange = output<{ value: string; text: string; words: number }>()
  /** The class on <us-rich-text>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRichText({
    value: undefined,
    placeholder: undefined,
    label: undefined,
    toolbar: undefined,
    readonly: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setToolbar(this.toolbar()))
    effect(() => this.controller.setReadonly(this.readonly()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="rich-text"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'rich-text', controller: this.controller, agent: {'actions':{'insert':'Put text or HTML in at the cursor.','block':'Turn the block at the cursor into text, h1, h2, h3, bullet, number, quote or code; \'line\' adds a divider.','mark':'Turn bold, italic, underline, strike or code on or off for the selection.','link':'Link the selection to an address; an empty one removes the link.','undo':'Undo the last change.','redo':'Do it again.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
