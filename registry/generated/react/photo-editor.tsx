'use client'
// Generated from registry/photo-editor/photo-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Crop, straighten, filter, correct, draw on and hide parts of a photo, all in the browser. Every step can be undone, edits can be saved and opened again, and Done hands you a finished file.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createPhotoEditor, type PhotoEdits, type PhotoResult, type PhotoTab, type PhotoAspect, type PhotoWords } from '@uispace/core/photo-editor'
import { NumberScrubber } from './number-scrubber'
import { Radio, RadioGroup } from '@ui-sdk/react/radio'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'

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
  round?: boolean
  words?: Partial<PhotoWords>
  onSave?: (event: PhotoResult) => void
  onDismiss?: (event: { edits: PhotoEdits }) => void
  onEdit?: (event: { edits: PhotoEdits }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PhotoEditor(props: PhotoEditorProps) {
  const [controller] = useState(() => createPhotoEditor({ image: props.image, alt: props.alt, edits: props.edits, tabs: props.tabs, tab: props.tab, aspects: props.aspects, colors: props.colors, type: props.type, quality: props.quality, maxSize: props.maxSize, doneLabel: props.doneLabel, closable: props.closable, round: props.round, words: props.words }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSave: props.onSave, onCancel: props.onDismiss, onEdit: props.onEdit })
  })
  useEffect(() => controller.setImage(props.image), [controller, props.image])
  useEffect(() => controller.setAlt(props.alt), [controller, props.alt])
  useEffect(() => controller.setEdits(props.edits), [controller, props.edits])
  useEffect(() => controller.setTabs(props.tabs), [controller, props.tabs])
  useEffect(() => controller.setTab(props.tab), [controller, props.tab])
  useEffect(() => controller.setAspects(props.aspects), [controller, props.aspects])
  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setType(props.type), [controller, props.type])
  useEffect(() => controller.setQuality(props.quality), [controller, props.quality])
  useEffect(() => controller.setMaxSize(props.maxSize), [controller, props.maxSize])
  useEffect(() => controller.setDoneLabel(props.doneLabel), [controller, props.doneLabel])
  useEffect(() => controller.setClosable(props.closable), [controller, props.closable])
  useEffect(() => controller.setRound(props.round), [controller, props.round])
  useEffect(() => controller.setWords(props.words), [controller, props.words])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'photo-editor', controller: controller, agent: {'actions':{'show':'Open a set of tools: crop, filter, adjust or draw.','rotate':'A quarter turn to the left.','mirror':'Mirror it left to right.','tilt':'Straighten it: degrees from -45 to 45.','shape':'Crop to a shape: free, own, 1:1, 4:5, 3:2 or 16:9.','filter':'Choose a filter: none, vivid, gold, coast, chalk, plum, print, mono or ink.','choose':'Choose what adjust changes: brightness, contrast, colour, warmth, fade or vignette.','adjust':'Set the chosen correction, from -100 to 100.','undo':'One step back.','redo':'One step forward again.','reset':'Back to the photo as it was.','save':'Make the file.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="photo-editor" data-us="" ref={root} aria-label={state.words.editor} data-tab={state.tab} data-busy={state.busy ? '' : undefined} className={props.className}>
      <header data-slot="photo-editor-bar">
        <button type="button" data-slot="photo-editor-button" aria-label={state.words.undo} title={state.words.undo} disabled={!state.canUndo} onClick={() => controller.undo()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M9 14 4 9l5-5"></path>
            <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path>
          </svg>
        </button>
        <button type="button" data-slot="photo-editor-button" aria-label={state.words.redo} title={state.words.redo} disabled={!state.canRedo} onClick={() => controller.redo()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="m15 14 5-5-5-5"></path>
            <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"></path>
          </svg>
        </button>
        <button type="button" data-slot="photo-editor-link" disabled={!state.changed} onClick={() => controller.reset()}>{state.words.reset}</button>
        <span data-slot="photo-editor-space"></span>
        {state.closable ? (
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onClick={() => controller.cancel()}>{state.words.cancel}</button>
        ) : null}
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" disabled={!state.ready || state.busy} onClick={() => controller.save()}>{state.done}</button>
      </header>
      <div data-slot="photo-editor-stage" tabIndex={0} role="group" aria-label={state.cropping ? state.words.cropStage : state.words.stage} data-tool={state.tab === 'draw' ? state.tool : undefined}>
        <canvas data-slot="photo-editor-canvas" role="img" aria-label={state.alt}></canvas>
        {!state.ready ? (
          <span data-slot="photo-editor-wait" role="status">{state.failed ? state.words.failed : state.words.opening}</span>
        ) : null}
        {state.ready && state.cropping ? (
          <div data-slot="photo-editor-frame" data-round={state.round ? '' : undefined}>
            <i aria-hidden="true"></i>
            <button type="button" data-slot="photo-editor-grip" data-grip="nw" aria-label={state.words.topLeft}></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="ne" aria-label={state.words.topRight}></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="se" aria-label={state.words.bottomRight}></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="sw" aria-label={state.words.bottomLeft}></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="n" tabIndex={-1} aria-label={state.words.top}></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="e" tabIndex={-1} aria-label={state.words.right}></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="s" tabIndex={-1} aria-label={state.words.bottom}></button>
            <button type="button" data-slot="photo-editor-grip" data-grip="w" tabIndex={-1} aria-label={state.words.left}></button>
          </div>
        ) : null}
        {state.hasPick ? (
          <div data-slot="photo-editor-pick" data-ends={state.ends ? '' : undefined}>
            {state.boxy ? (
              <button type="button" data-slot="photo-editor-grip" data-grip="size" tabIndex={-1} aria-label={state.words.size}></button>
            ) : null}
            {state.boxy ? (
              <button type="button" data-slot="photo-editor-grip" data-grip="turn" tabIndex={-1} aria-label={state.words.rotate}></button>
            ) : null}
          </div>
        ) : null}
        {state.ends ? (
          <button type="button" data-slot="photo-editor-grip" data-grip="a" tabIndex={-1} aria-label={state.words.arrowStart}></button>
        ) : null}
        {state.ends ? (
          <button type="button" data-slot="photo-editor-grip" data-grip="z" tabIndex={-1} aria-label={state.words.arrowEnd}></button>
        ) : null}
      </div>
      <div data-slot="photo-editor-tools">
        {state.tab === 'crop' ? (
          <div data-slot="photo-editor-panel">
            <NumberScrubber unit="°" label={state.words.straighten} ruler={true} value={state.tilt} min={-45} max={45} step={1} onValueChange={($event) => controller.tilt($event.value)} onCommit={() => controller.rest()} />
            <div data-slot="photo-editor-row">
              <button type="button" data-slot="photo-editor-button" aria-label={state.words.turn} title={state.words.turn} onClick={() => controller.rotate()}>
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
                  <path d="M3 3v5h5"></path>
                </svg>
              </button>
              <button type="button" data-slot="photo-editor-button" aria-label={state.words.mirror} title={state.words.mirror} onClick={() => controller.mirror()}>
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                  <path d="M12 3v18"></path>
                  <path d="M8 7 3 12l5 5Z"></path>
                  <path d="m16 7 5 5-5 5Z"></path>
                </svg>
              </button>
              {!state.round ? (
                <RadioGroup data-part="photo-editor-shapes" data-variant="chips" aria-label={state.words.shape} value={state.aspect} onValueChange={($value: any) => controller.shape($value)}>
                  {state.aspects.map((a) => (
                    <Radio key={a.id} value={a.id}>{a.label}</Radio>
                  ))}
                </RadioGroup>
              ) : null}
            </div>
          </div>
        ) : null}
        {state.tab === 'filter' ? (
          <div data-slot="photo-editor-panel">
            <RadioGroup data-part="photo-editor-filters" aria-label={state.words.filter} value={state.filter} onValueChange={($value: any) => controller.filter($value)}>
              {state.filters.map((f) => (
                <Radio key={f.id} value={f.id}>
                  <canvas width="112" height="112" aria-hidden="true" data-filter={f.id}></canvas>
                  <span>{f.label}</span>
                </Radio>
              ))}
            </RadioGroup>
          </div>
        ) : null}
        {state.tab === 'adjust' ? (
          <div data-slot="photo-editor-panel">
            <NumberScrubber label={state.amountLabel} ruler={true} value={state.amount} min={-100} max={100} step={2} onValueChange={($event) => controller.adjust($event.value)} onCommit={() => controller.rest()} />
            <RadioGroup data-part="photo-editor-kinds" data-variant="chips" aria-label={state.words.change} value={state.adjusting} onValueChange={($value: any) => controller.choose($value)}>
              {state.adjusts.map((a) => (
                <Radio key={a.id} value={a.id}>
                  {a.label}
                  {a.on ? (
                    <i data-slot="photo-editor-dot"></i>
                  ) : null}
                </Radio>
              ))}
            </RadioGroup>
          </div>
        ) : null}
        {state.tab === 'draw' ? (
          <div data-slot="photo-editor-panel">
            <RadioGroup data-part="photo-editor-pens" aria-label={state.words.tool} value={state.tool} onValueChange={($value: any) => controller.take($value)}>
              <Radio aria-label={state.words.move} title={state.words.move} value="move">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="m4 3 7.5 18 2.6-7.4L21.5 11Z"></path></svg>
              </Radio>
              <Radio aria-label={state.words.pen} title={state.words.pen} value="pen">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                  <path d="M12 20h9"></path>
                  <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
                </svg>
              </Radio>
              <Radio aria-label={state.words.arrow} title={state.words.arrow} value="arrow">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 19 19 5"></path><path d="M9 5h10v10"></path></svg>
              </Radio>
              <Radio aria-label={state.words.box} title={state.words.box} value="box">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                  <path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"></path>
                </svg>
              </Radio>
              <Radio aria-label={state.words.oval} title={state.words.oval} value="oval">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"></path></svg>
              </Radio>
              <Radio aria-label={state.words.text} title={state.words.text} value="text">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                  <path d="M5 7V5h14v2"></path>
                  <path d="M12 5v14"></path>
                  <path d="M9 19h6"></path>
                </svg>
              </Radio>
              <Radio aria-label={state.words.hide} title={state.words.hide} value="hide">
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
              {state.isText ? (
                <input type="text" data-slot="photo-editor-words" autoComplete="off" aria-label={state.words.words} placeholder={state.words.words} />
              ) : null}
              {state.canColor ? (
                <RadioGroup data-part="photo-editor-colors" data-variant="swatches" aria-label={state.words.color} value={state.color} onValueChange={($value: any) => controller.paint($value)}>
                  {state.colors.map((c) => (
                    <Radio key={c} aria-label={c} style={{ '--swatch': c } as CSSProperties} value={c}></Radio>
                  ))}
                </RadioGroup>
              ) : null}
              {!state.canColor && !state.hasPick ? (
                <small>{state.words.hideHint}</small>
              ) : null}
              {state.canFill ? (
                <button type="button" data-slot="photo-editor-button" aria-label={state.words.fill} title={state.words.fill} aria-pressed={state.filled ? 'true' : 'false'} onClick={() => controller.fill()}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M12 3 5 13a8 8 0 1 0 14 0Z"></path>
                    <path d="M6 15h12"></path>
                  </svg>
                </button>
              ) : null}
              {state.hasPick ? (
                <button type="button" data-slot="photo-editor-button" aria-label={state.words.copy} title={state.words.copy} onClick={() => controller.copy()}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M8 8h12v12H8z"></path>
                    <path d="M16 8V4H4v12h4"></path>
                  </svg>
                </button>
              ) : null}
              {state.hasPick ? (
                <button type="button" data-slot="photo-editor-button" aria-label={state.words.remove} title={state.words.remove} onClick={() => controller.remove()}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M3 6h18"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
      {state.many ? (
        <SegmentedControl data-part="photo-editor-tabs" aria-label={state.words.tools} value={state.tab} onValueChange={($value: any) => controller.show($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          {state.tabs.map((t) => (
            <SegmentedControlItem key={t.id} value={t.id}>{t.label}</SegmentedControlItem>
          ))}
        </SegmentedControl>
      ) : null}
    </section>
  )
}
