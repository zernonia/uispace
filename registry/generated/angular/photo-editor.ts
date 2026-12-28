// Generated from registry/photo-editor/photo-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Crop, straighten, filter, correct, draw on and hide parts of a photo, all in the browser. Every step can be undone, edits can be saved and opened again, and Done hands you a finished file.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPhotoEditor, type PhotoEdits, type PhotoResult, type PhotoTab, type PhotoAspect, type PhotoWords } from '@uispace/core/photo-editor'
import { NumberScrubber } from './number-scrubber'
import { Radio, RadioGroup } from '@ui-sdk/angular/radio'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'

@Component({
  selector: 'us-photo-editor',
  imports: [NumberScrubber, Radio, RadioGroup, SegmentedControl, SegmentedControlIndicator, SegmentedControlItem],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="photo-editor" data-us [attr.aria-label]="state().words.editor" [attr.data-tab]="state().tab" [attr.data-busy]="state().busy ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="photo-editor-bar">
        <button type="button" data-slot="photo-editor-button" [attr.aria-label]="state().words.undo" [attr.title]="state().words.undo" [disabled]="!state().canUndo" (click)="controller.undo()">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
            <path d="M9 14 4 9l5-5"></path>
            <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path>
          </svg>
        </button>
        <button type="button" data-slot="photo-editor-button" [attr.aria-label]="state().words.redo" [attr.title]="state().words.redo" [disabled]="!state().canRedo" (click)="controller.redo()">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
            <path d="m15 14 5-5-5-5"></path>
            <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"></path>
          </svg>
        </button>
        <button type="button" data-slot="photo-editor-link" [disabled]="!state().changed" (click)="controller.reset()">{{ state().words.reset }}</button>
        <span data-slot="photo-editor-space"></span>
        @if (state().closable) {
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" (click)="controller.cancel()">{{ state().words.cancel }}</button>
        }
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" [disabled]="!state().ready || state().busy" (click)="controller.save()">{{ state().done }}</button>
      </header>
      <div data-slot="photo-editor-stage" tabindex="0" role="group" [attr.aria-label]="state().cropping ? state().words.cropStage : state().words.stage" [attr.data-tool]="state().tab === 'draw' ? state().tool : undefined">
        <canvas data-slot="photo-editor-canvas" role="img" [attr.aria-label]="state().alt"></canvas>
        @if (!state().ready) {
          <span data-slot="photo-editor-wait" role="status">
            {{ state().failed ? state().words.failed : state().words.opening }}
          </span>
        }
        @if (state().ready && state().cropping) {
          <div data-slot="photo-editor-frame" [attr.data-round]="state().round ? '' : undefined">
            <i aria-hidden="true"></i>
            <button type="button" data-slot="photo-editor-grip" data-grip="nw" [attr.aria-label]="state().words.topLeft"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="ne" [attr.aria-label]="state().words.topRight"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="se" [attr.aria-label]="state().words.bottomRight"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="sw" [attr.aria-label]="state().words.bottomLeft"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="n" tabindex="-1" [attr.aria-label]="state().words.top"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="e" tabindex="-1" [attr.aria-label]="state().words.right"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="s" tabindex="-1" [attr.aria-label]="state().words.bottom"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="w" tabindex="-1" [attr.aria-label]="state().words.left"></button>
          </div>
        }
        @if (state().hasPick) {
          <div data-slot="photo-editor-pick" [attr.data-ends]="state().ends ? '' : undefined">
            @if (state().boxy) {
              <button type="button" data-slot="photo-editor-grip" data-grip="size" tabindex="-1" [attr.aria-label]="state().words.size"></button>
            }
            @if (state().boxy) {
              <button type="button" data-slot="photo-editor-grip" data-grip="turn" tabindex="-1" [attr.aria-label]="state().words.rotate"></button>
            }
          </div>
        }
        @if (state().ends) {
          <button type="button" data-slot="photo-editor-grip" data-grip="a" tabindex="-1" [attr.aria-label]="state().words.arrowStart"></button>
        }
        @if (state().ends) {
          <button type="button" data-slot="photo-editor-grip" data-grip="z" tabindex="-1" [attr.aria-label]="state().words.arrowEnd"></button>
        }
      </div>
      <div data-slot="photo-editor-tools">
        @if (state().tab === 'crop') {
          <div data-slot="photo-editor-panel">
            <us-number-scrubber unit="°" [label]="state().words.straighten" [ruler]="true" [value]="state().tilt" [min]="-45" [max]="45" [step]="1" (valueChange)="controller.tilt($event.value)" (commit)="controller.rest()"></us-number-scrubber>
            <div data-slot="photo-editor-row">
              <button type="button" data-slot="photo-editor-button" [attr.aria-label]="state().words.turn" [attr.title]="state().words.turn" (click)="controller.rotate()">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
                  <path d="M3 3v5h5"></path>
                </svg>
              </button>
              <button type="button" data-slot="photo-editor-button" [attr.aria-label]="state().words.mirror" [attr.title]="state().words.mirror" (click)="controller.mirror()">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                  <path d="M12 3v18"></path>
                  <path d="M8 7 3 12l5 5Z"></path>
                  <path d="m16 7 5 5-5 5Z"></path>
                </svg>
              </button>
              @if (!state().round) {
                <div uiRadioGroup [value]="state().aspect" data-part="photo-editor-shapes" data-variant="chips" [attr.aria-label]="state().words.shape" (valueChange)="controller.shape($any($event))">
                  @for (a of state().aspects; track a.id) {
                    <button uiRadio [value]="a.id">{{ a.label }}</button>
                  }
                </div>
              }
            </div>
          </div>
        }
        @if (state().tab === 'filter') {
          <div data-slot="photo-editor-panel">
            <div uiRadioGroup [value]="state().filter" data-part="photo-editor-filters" [attr.aria-label]="state().words.filter" (valueChange)="controller.filter($any($event))">
              @for (f of state().filters; track f.id) {
                <button uiRadio [value]="f.id">
                  <canvas width="112" height="112" aria-hidden="true" [attr.data-filter]="f.id"></canvas>
                  <span>{{ f.label }}</span>
                </button>
              }
            </div>
          </div>
        }
        @if (state().tab === 'adjust') {
          <div data-slot="photo-editor-panel">
            <us-number-scrubber [label]="state().amountLabel" [ruler]="true" [value]="state().amount" [min]="-100" [max]="100" [step]="2" (valueChange)="controller.adjust($event.value)" (commit)="controller.rest()"></us-number-scrubber>
            <div uiRadioGroup [value]="state().adjusting" data-part="photo-editor-kinds" data-variant="chips" [attr.aria-label]="state().words.change" (valueChange)="controller.choose($any($event))">
              @for (a of state().adjusts; track a.id) {
                <button uiRadio [value]="a.id">
                  {{ a.label }}
                  @if (a.on) {
                    <i data-slot="photo-editor-dot"></i>
                  }
                </button>
              }
            </div>
          </div>
        }
        @if (state().tab === 'draw') {
          <div data-slot="photo-editor-panel">
            <div uiRadioGroup [value]="state().tool" data-part="photo-editor-pens" [attr.aria-label]="state().words.tool" (valueChange)="controller.take($any($event))">
              <button uiRadio value="move" [attr.aria-label]="state().words.move" [attr.title]="state().words.move">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="m4 3 7.5 18 2.6-7.4L21.5 11Z"></path></svg>
              </button>
              <button uiRadio value="pen" [attr.aria-label]="state().words.pen" [attr.title]="state().words.pen">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                  <path d="M12 20h9"></path>
                  <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
                </svg>
              </button>
              <button uiRadio value="arrow" [attr.aria-label]="state().words.arrow" [attr.title]="state().words.arrow">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M5 19 19 5"></path><path d="M9 5h10v10"></path></svg>
              </button>
              <button uiRadio value="box" [attr.aria-label]="state().words.box" [attr.title]="state().words.box">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                  <path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"></path>
                </svg>
              </button>
              <button uiRadio value="oval" [attr.aria-label]="state().words.oval" [attr.title]="state().words.oval">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"></path></svg>
              </button>
              <button uiRadio value="text" [attr.aria-label]="state().words.text" [attr.title]="state().words.text">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                  <path d="M5 7V5h14v2"></path>
                  <path d="M12 5v14"></path>
                  <path d="M9 19h6"></path>
                </svg>
              </button>
              <button uiRadio value="hide" [attr.aria-label]="state().words.hide" [attr.title]="state().words.hide">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                  <path d="M4 4h16v16H4Z"></path>
                  <path d="M4 12h16"></path>
                  <path d="M12 4v16"></path>
                  <path d="m4 8 4-4"></path>
                  <path d="m12 20 8-8"></path>
                </svg>
              </button>
            </div>
            <div data-slot="photo-editor-row">
              @if (state().isText) {
                <input type="text" data-slot="photo-editor-words" autocomplete="off" [attr.aria-label]="state().words.words" [attr.placeholder]="state().words.words" />
              }
              @if (state().canColor) {
                <div uiRadioGroup [value]="state().color" data-part="photo-editor-colors" data-variant="swatches" [attr.aria-label]="state().words.color" (valueChange)="controller.paint($any($event))">
                  @for (c of state().colors; track c) {
                    <button uiRadio [value]="c" [attr.aria-label]="c" [style.--swatch]="c"></button>
                  }
                </div>
              }
              @if (!state().canColor && !state().hasPick) {
                <small>{{ state().words.hideHint }}</small>
              }
              @if (state().canFill) {
                <button type="button" data-slot="photo-editor-button" [attr.aria-label]="state().words.fill" [attr.title]="state().words.fill" [attr.aria-pressed]="state().filled ? 'true' : 'false'" (click)="controller.fill()">
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                    <path d="M12 3 5 13a8 8 0 1 0 14 0Z"></path>
                    <path d="M6 15h12"></path>
                  </svg>
                </button>
              }
              @if (state().hasPick) {
                <button type="button" data-slot="photo-editor-button" [attr.aria-label]="state().words.copy" [attr.title]="state().words.copy" (click)="controller.copy()">
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                    <path d="M8 8h12v12H8z"></path>
                    <path d="M16 8V4H4v12h4"></path>
                  </svg>
                </button>
              }
              @if (state().hasPick) {
                <button type="button" data-slot="photo-editor-button" [attr.aria-label]="state().words.remove" [attr.title]="state().words.remove" (click)="controller.remove()">
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                    <path d="M3 6h18"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              }
            </div>
          </div>
        }
      </div>
      @if (state().many) {
        <div uiSegmentedControl [value]="state().tab" data-part="photo-editor-tabs" [attr.aria-label]="state().words.tools" (valueChange)="controller.show($any($event))">
          <span uiSegmentedControlIndicator></span>
          @for (t of state().tabs; track t.id) {
            <button uiSegmentedControlItem [value]="t.id">{{ t.label }}</button>
          }
        </div>
      }
    </section>
  `,
})
export class PhotoEditor {
  readonly image = input.required<string>()
  readonly alt = input<string>()
  readonly edits = input<PhotoEdits>()
  readonly tabs = input<PhotoTab[]>()
  readonly tab = input<PhotoTab>()
  readonly aspects = input<PhotoAspect[]>()
  readonly colors = input<string[]>()
  readonly type = input<'image/jpeg' | 'image/png' | 'image/webp'>()
  readonly quality = input<number>()
  readonly maxSize = input<number>()
  readonly doneLabel = input<string>()
  readonly closable = input<boolean>()
  readonly round = input<boolean>()
  readonly words = input<Partial<PhotoWords>>()
  readonly save = output<PhotoResult>()
  readonly dismiss = output<{ edits: PhotoEdits }>()
  readonly edit = output<{ edits: PhotoEdits }>()
  /** The class on <us-photo-editor>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPhotoEditor({
    image: undefined as unknown as string,
    alt: undefined,
    edits: undefined,
    tabs: undefined,
    tab: undefined,
    aspects: undefined,
    colors: undefined,
    type: undefined,
    quality: undefined,
    maxSize: undefined,
    doneLabel: undefined,
    closable: undefined,
    round: undefined,
    words: undefined,
    onSave: (event) => this.save.emit(event),
    onCancel: (event) => this.dismiss.emit(event),
    onEdit: (event) => this.edit.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setImage(this.image()))
    effect(() => this.controller.setAlt(this.alt()))
    effect(() => this.controller.setEdits(this.edits()))
    effect(() => this.controller.setTabs(this.tabs()))
    effect(() => this.controller.setTab(this.tab()))
    effect(() => this.controller.setAspects(this.aspects()))
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setType(this.type()))
    effect(() => this.controller.setQuality(this.quality()))
    effect(() => this.controller.setMaxSize(this.maxSize()))
    effect(() => this.controller.setDoneLabel(this.doneLabel()))
    effect(() => this.controller.setClosable(this.closable()))
    effect(() => this.controller.setRound(this.round()))
    effect(() => this.controller.setWords(this.words()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="photo-editor"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'photo-editor', controller: this.controller, agent: {'actions':{'show':'Open a set of tools: crop, filter, adjust or draw.','rotate':'A quarter turn to the left.','mirror':'Mirror it left to right.','tilt':'Straighten it: degrees from -45 to 45.','shape':'Crop to a shape: free, own, 1:1, 4:5, 3:2 or 16:9.','filter':'Choose a filter: none, vivid, gold, coast, chalk, plum, print, mono or ink.','choose':'Choose what adjust changes: brightness, contrast, colour, warmth, fade or vignette.','adjust':'Set the chosen correction, from -100 to 100.','undo':'One step back.','redo':'One step forward again.','reset':'Back to the photo as it was.','save':'Make the file.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
