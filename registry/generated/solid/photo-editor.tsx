// Generated from registry/photo-editor/photo-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Crop, straighten, filter, correct, draw on and hide parts of a photo, all in the browser. Every step can be undone, edits can be saved and opened again, and Done hands you a finished file.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createPhotoEditor, type PhotoEdits, type PhotoResult, type PhotoTab, type PhotoAspect } from '@uispace/core/photo-editor'
import { NumberScrubber } from './number-scrubber'
import { Radio, RadioGroup } from '@ui-sdk/solid/radio'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control'

export interface PhotoEditorProps {
  image: string
  alt?: string
  edits?: PhotoEdits
  tabs?: PhotoTab[]
  tab?: PhotoTab
  aspects?: PhotoAspect[]
  colors?: string[]
  type?: 'image/jpeg' | 'image/png' | 'image/webp'
  quality?: number
  maxSize?: number
  doneLabel?: string
  closable?: boolean
  onSave?: (event: PhotoResult) => void
  onDismiss?: (event: { edits: PhotoEdits }) => void
  onEdit?: (event: { edits: PhotoEdits }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PhotoEditor(props: PhotoEditorProps) {
  const controller = createPhotoEditor({
    image: props.image,
    alt: props.alt,
    edits: props.edits,
    tabs: props.tabs,
    tab: props.tab,
    aspects: props.aspects,
    colors: props.colors,
    type: props.type,
    quality: props.quality,
    maxSize: props.maxSize,
    doneLabel: props.doneLabel,
    closable: props.closable,
    onSave: (event) => props.onSave?.(event),
    onCancel: (event) => props.onDismiss?.(event),
    onEdit: (event) => props.onEdit?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.image, (value) => controller.setImage(value))
  createEffect(() => props.alt, (value) => controller.setAlt(value))
  createEffect(() => props.edits, (value) => controller.setEdits(value))
  createEffect(() => props.tabs, (value) => controller.setTabs(value))
  createEffect(() => props.tab, (value) => controller.setTab(value))
  createEffect(() => props.aspects, (value) => controller.setAspects(value))
  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.type, (value) => controller.setType(value))
  createEffect(() => props.quality, (value) => controller.setQuality(value))
  createEffect(() => props.maxSize, (value) => controller.setMaxSize(value))
  createEffect(() => props.doneLabel, (value) => controller.setDoneLabel(value))
  createEffect(() => props.closable, (value) => controller.setClosable(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-editor', controller: controller, agent: {'actions':{'show':'Open a set of tools: crop, filter, adjust or draw.','rotate':'A quarter turn to the left.','mirror':'Mirror it left to right.','tilt':'Straighten it: degrees from -45 to 45.','shape':'Crop to a shape: free, own, 1:1, 4:5, 3:2 or 16:9.','filter':'Choose a filter: none, vivid, gold, coast, chalk, plum, print, mono or ink.','choose':'Choose what adjust changes: brightness, contrast, colour, warmth, fade or vignette.','adjust':'Set the chosen correction, from -100 to 100.','undo':'One step back.','redo':'One step forward again.','reset':'Back to the photo as it was.','save':'Make the file.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="photo-editor" aria-label="Photo editor" data-us="" ref={root} data-tab={state().tab} data-busy={state().busy ? '' : undefined} class={props.class}>
      <header data-slot="photo-editor-bar">
        <button type="button" data-slot="photo-editor-button" aria-label="Undo" title="Undo" disabled={!state().canUndo} onClick={() => controller.undo()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M9 14 4 9l5-5"></path>
            <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path>
          </svg>
        </button>
        <button type="button" data-slot="photo-editor-button" aria-label="Redo" title="Redo" disabled={!state().canRedo} onClick={() => controller.redo()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="m15 14 5-5-5-5"></path>
            <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"></path>
          </svg>
        </button>
        <button type="button" data-slot="photo-editor-link" disabled={!state().changed} onClick={() => controller.reset()}>Reset</button>
        <span data-slot="photo-editor-space"></span>
        <Show when={state().closable}>
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onClick={() => controller.cancel()}>Cancel</button>
        </Show>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" disabled={!state().ready || state().busy} onClick={() => controller.save()}>{state().done}</button>
      </header>
      <div data-slot="photo-editor-stage" tabindex="0" role="group" aria-label={state().cropping ? 'Crop: arrow keys move it' : 'Photo'} data-tool={state().tab === 'draw' ? state().tool : undefined}>
        <canvas data-slot="photo-editor-canvas" role="img" aria-label={state().alt}></canvas>
        <Show when={!state().ready}>
          <span data-slot="photo-editor-wait" role="status">
            {state().failed ? 'This photo couldn’t be opened' : 'Opening…'}
          </span>
        </Show>
        <Show when={state().ready && state().cropping}>
          <div data-slot="photo-editor-frame">
            <i aria-hidden="true"></i>
            <button type="button" data-slot="photo-editor-grip" data-grip="nw" aria-label="Top left corner"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="ne" aria-label="Top right corner"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="se" aria-label="Bottom right corner"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="sw" aria-label="Bottom left corner"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="n" aria-label="Top edge" tabindex="-1"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="e" aria-label="Right edge" tabindex="-1"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="s" aria-label="Bottom edge" tabindex="-1"></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="w" aria-label="Left edge" tabindex="-1"></button>
          </div>
        </Show>
        <Show when={state().hasPick}>
          <div data-slot="photo-editor-pick" data-ends={state().ends ? '' : undefined}>
            <Show when={state().boxy}>
              <button type="button" data-slot="photo-editor-grip" data-grip="size" aria-label="Size" tabindex="-1"></button>
            </Show>
            <Show when={state().boxy}>
              <button type="button" data-slot="photo-editor-grip" data-grip="turn" aria-label="Turn" tabindex="-1"></button>
            </Show>
          </div>
        </Show>
        <Show when={state().ends}>
          <button type="button" data-slot="photo-editor-grip" data-grip="a" aria-label="Start of the arrow" tabindex="-1"></button>
        </Show>
        <Show when={state().ends}>
          <button type="button" data-slot="photo-editor-grip" data-grip="z" aria-label="Point of the arrow" tabindex="-1"></button>
        </Show>
      </div>
      <div data-slot="photo-editor-tools">
        <Show when={state().tab === 'crop'}>
          <div data-slot="photo-editor-panel">
            <NumberScrubber label="Straighten" unit="°" ruler={true} value={state().tilt} min={-45} max={45} step={1} onValueChange={($event) => controller.tilt($event.value)} onCommit={() => controller.rest()} />
            <div data-slot="photo-editor-row">
              <button type="button" data-slot="photo-editor-button" aria-label="Turn left" title="Turn left" onClick={() => controller.rotate()}>
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
                  <path d="M3 3v5h5"></path>
                </svg>
              </button>
              <button type="button" data-slot="photo-editor-button" aria-label="Mirror" title="Mirror" onClick={() => controller.mirror()}>
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                  <path d="M12 3v18"></path>
                  <path d="M8 7 3 12l5 5Z"></path>
                  <path d="m16 7 5 5-5 5Z"></path>
                </svg>
              </button>
              <RadioGroup data-part="photo-editor-shapes" data-variant="chips" aria-label="Shape" value={state().aspect} onValueChange={($value: any) => controller.shape($value)}>
                <For each={state().aspects} keyed={(a: any) => a.id}>
                  {(a$: () => any) => (
                    <Radio value={a$().id}>{a$().label}</Radio>
                  )}
                </For>
              </RadioGroup>
            </div>
          </div>
        </Show>
        <Show when={state().tab === 'filter'}>
          <div data-slot="photo-editor-panel">
            <RadioGroup data-part="photo-editor-filters" aria-label="Filter" value={state().filter} onValueChange={($value: any) => controller.filter($value)}>
              <For each={state().filters} keyed={(f: any) => f.id}>
                {(f$: () => any) => (
                  <Radio value={f$().id}>
                    <canvas width="112" height="112" aria-hidden="true" data-filter={f$().id}></canvas>
                    <span>{f$().label}</span>
                  </Radio>
                )}
              </For>
            </RadioGroup>
          </div>
        </Show>
        <Show when={state().tab === 'adjust'}>
          <div data-slot="photo-editor-panel">
            <NumberScrubber label={state().amountLabel} ruler={true} value={state().amount} min={-100} max={100} step={2} onValueChange={($event) => controller.adjust($event.value)} onCommit={() => controller.rest()} />
            <RadioGroup data-part="photo-editor-kinds" data-variant="chips" aria-label="What to change" value={state().adjusting} onValueChange={($value: any) => controller.choose($value)}>
              <For each={state().adjusts} keyed={(a: any) => a.id}>
                {(a$: () => any) => (
                  <Radio value={a$().id}>
                    {a$().label}
                    <Show when={a$().on}>
                      <i data-slot="photo-editor-dot"></i>
                    </Show>
                  </Radio>
                )}
              </For>
            </RadioGroup>
          </div>
        </Show>
        <Show when={state().tab === 'draw'}>
          <div data-slot="photo-editor-panel">
            <RadioGroup data-part="photo-editor-pens" aria-label="Tool" value={state().tool} onValueChange={($value: any) => controller.take($value)}>
              <Radio aria-label="Move" title="Move" value="move">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="m4 3 7.5 18 2.6-7.4L21.5 11Z"></path></svg>
              </Radio>
              <Radio aria-label="Pen" title="Pen" value="pen">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                  <path d="M12 20h9"></path>
                  <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
                </svg>
              </Radio>
              <Radio aria-label="Arrow" title="Arrow" value="arrow">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 19 19 5"></path><path d="M9 5h10v10"></path></svg>
              </Radio>
              <Radio aria-label="Box" title="Box" value="box">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                  <path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"></path>
                </svg>
              </Radio>
              <Radio aria-label="Oval" title="Oval" value="oval">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"></path></svg>
              </Radio>
              <Radio aria-label="Text" title="Text" value="text">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                  <path d="M5 7V5h14v2"></path>
                  <path d="M12 5v14"></path>
                  <path d="M9 19h6"></path>
                </svg>
              </Radio>
              <Radio aria-label="Hide" title="Hide" value="hide">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                  <path d="M4 4h16v16H4Z"></path>
                  <path d="M4 12h16"></path>
                  <path d="M12 4v16"></path>
                  <path d="m4 8 4-4"></path>
                  <path d="m12 20 8-8"></path>
                </svg>
              </Radio>
            </RadioGroup>
            <div data-slot="photo-editor-row">
              <Show when={state().isText}>
                <input type="text" data-slot="photo-editor-words" aria-label="Words" placeholder="Words" autocomplete="off" />
              </Show>
              <Show when={state().canColor}>
                <RadioGroup data-part="photo-editor-colors" data-variant="swatches" aria-label="Colour" value={state().color} onValueChange={($value: any) => controller.paint($value)}>
                  <For each={state().colors} keyed={(c: any) => c}>
                    {(c$: () => any) => (
                      <Radio aria-label={c$()} style={{ '--swatch': c$() }} value={c$()}></Radio>
                    )}
                  </For>
                </RadioGroup>
              </Show>
              <Show when={!state().canColor && !state().hasPick}>
                <small>
                  Draw over what shouldn’t be seen. It is gone from the file, not covered.
                </small>
              </Show>
              <Show when={state().canFill}>
                <button type="button" data-slot="photo-editor-button" aria-label="Filled in" title="Filled in" aria-pressed={state().filled ? 'true' : 'false'} onClick={() => controller.fill()}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M12 3 5 13a8 8 0 1 0 14 0Z"></path>
                    <path d="M6 15h12"></path>
                  </svg>
                </button>
              </Show>
              <Show when={state().hasPick}>
                <button type="button" data-slot="photo-editor-button" aria-label="Delete" title="Delete" onClick={() => controller.remove()}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M3 6h18"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </Show>
            </div>
          </div>
        </Show>
      </div>
      <Show when={state().many}>
        <SegmentedControl data-part="photo-editor-tabs" aria-label="Tools" value={state().tab} onValueChange={($value: any) => controller.show($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <For each={state().tabs} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <SegmentedControlItem value={t$().id}>{t$().label}</SegmentedControlItem>
            )}
          </For>
        </SegmentedControl>
      </Show>
    </section>
  )
}
