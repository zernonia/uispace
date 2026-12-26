'use client'
// Generated from registry/rich-text/rich-text.spec.mjs: edit the spec, then run `pnpm generate`.
// A writing box on Tiptap: headings, lists, quotes and links, a bar over what you select, and a menu of blocks when you press /.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createRichText } from '@uispace/core/rich-text'

export interface RichTextProps {
  value?: string
  placeholder?: string
  label?: string
  toolbar?: boolean
  readonly?: boolean
  onValueChange?: (event: { value: string; text: string; words: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function RichText(props: RichTextProps) {
  const [controller] = useState(() => createRichText({ value: props.value, placeholder: props.placeholder, label: props.label, toolbar: props.toolbar, readonly: props.readonly }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setToolbar(props.toolbar), [controller, props.toolbar])
  useEffect(() => controller.setReadonly(props.readonly), [controller, props.readonly])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'rich-text', controller: controller, agent: {'actions':{'insert':'Put text or HTML in at the cursor.','block':'Turn the block at the cursor into text, h1, h2, h3, bullet, number, quote or code; \'line\' adds a divider.','mark':'Turn bold, italic, underline, strike or code on or off for the selection.','link':'Link the selection to an address; an empty one removes the link.','undo':'Undo the last change.','redo':'Do it again.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="rich-text" data-us="" ref={root} data-ready={state.ready ? '' : undefined} className={props.className}>
      {state.tools ? (
        <div data-slot="rich-text-bar" role="toolbar" aria-label="Formatting">
          <span data-slot="rich-text-kinds">
            <select data-slot="rich-text-kind" aria-label="Kind of block">
              {state.kinds.map((k) => (
                <option key={k.id} value={k.id} selected={k.id === state.kind}>{k.label}</option>
              ))}
            </select>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 6.500 3.500 3.500 3.500-3.500"></path></svg>
          </span>
          <span data-slot="rich-text-group">
            <button type="button" data-slot="rich-text-tool" aria-label="Bold" aria-pressed={state.bold ? 'true' : 'false'} onClick={() => controller.mark('bold')}><b aria-hidden="true">B</b></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Italic" aria-pressed={state.italic ? 'true' : 'false'} onClick={() => controller.mark('italic')}><i aria-hidden="true">I</i></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Underline" aria-pressed={state.underline ? 'true' : 'false'} onClick={() => controller.mark('underline')}><u aria-hidden="true">U</u></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Strikethrough" aria-pressed={state.strike ? 'true' : 'false'} onClick={() => controller.mark('strike')}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10"></path>
                <path d="M11 5.200C10.700 3.800 9.500 3 8 3 6.300 3 5 3.900 5 5.300c0 .9.500 1.500 1.300 1.900"></path>
                <path d="M5 10.800C5.300 12.200 6.500 13 8 13c1.700 0 3-.9 3-2.300 0-.4-.1-.8-.3-1.100"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Code" aria-pressed={state.code ? 'true' : 'false'} onClick={() => controller.mark('code')}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5.500 4.500 2 8l3.500 3.500"></path>
                <path d="M10.500 4.500 14 8l-3.500 3.500"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Link" aria-pressed={state.linked ? 'true' : 'false'} onClick={() => controller.askLink()}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M7 9a2.800 2.800 0 0 0 4.200.3l1.700-1.700a2.800 2.800 0 0 0-4-4L8 4.600"></path>
                <path d="M9 7a2.800 2.800 0 0 0-4.200-.3L3.100 8.400a2.800 2.800 0 0 0 4 4L8 11.400"></path>
              </svg>
            </button>
          </span>
          <span data-slot="rich-text-group">
            <button type="button" data-slot="rich-text-tool" aria-label="List" aria-pressed={state.kind === 'bullet' ? 'true' : 'false'} onClick={() => controller.block('bullet')}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6.500 4H14"></path>
                <path d="M6.500 8H14"></path>
                <path d="M6.500 12H14"></path>
                <path d="M2.500 4h.01"></path>
                <path d="M2.500 8h.01"></path>
                <path d="M2.500 12h.01"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Numbered list" aria-pressed={state.kind === 'number' ? 'true' : 'false'} onClick={() => controller.block('number')}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M7 4h7"></path>
                <path d="M7 8h7"></path>
                <path d="M7 12h7"></path>
                <path d="M2.200 3 3.500 2.500V6"></path>
                <path d="M2.200 10.300c.3-.6 2-.7 2 .4 0 .8-2 1.300-2 2.600h2.200"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Quote" aria-pressed={state.kind === 'quote' ? 'true' : 'false'} onClick={() => controller.block('quote')}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 9.500h3v-3H3v3c0 1.500.5 2.500 2 3"></path>
                <path d="M9.500 9.500h3v-3h-3v3c0 1.500.5 2.500 2 3"></path>
              </svg>
            </button>
          </span>
          <span data-slot="rich-text-group" data-end="">
            <button type="button" data-slot="rich-text-tool" aria-label="Undo" disabled={!state.canUndo} onClick={() => controller.undo()}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 9.500 2.500 6 6 2.500"></path>
                <path d="M2.500 6h7a3.750 3.750 0 0 1 0 7.500H7"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Redo" disabled={!state.canRedo} onClick={() => controller.redo()}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m10 9.500 3.500-3.500L10 2.500"></path>
                <path d="M13.500 6h-7a3.750 3.750 0 0 0 0 7.500H9"></path>
              </svg>
            </button>
          </span>
        </div>
      ) : null}
      <div data-slot="rich-text-page"></div>
      {state.empty ? (
        <p data-slot="rich-text-placeholder" aria-hidden="true" data-bar={state.tools ? '' : undefined}>{state.placeholder}</p>
      ) : null}
      <div data-slot="rich-text-foot"><span>{state.count}</span></div>
      <div data-slot="rich-text-bubble" popover="manual" role="group" aria-label="Format the selection">
        {state.linking ? (
          <span data-slot="rich-text-linker">
            <input data-slot="rich-text-address" type="text" inputMode="url" aria-label="Address of the link" placeholder="Paste an address, press Enter" autoComplete="off" />
          </span>
        ) : (
          <span data-slot="rich-text-group">
            <button type="button" data-slot="rich-text-tool" aria-label="Bold" aria-pressed={state.bold ? 'true' : 'false'} onClick={() => controller.mark('bold')}><b aria-hidden="true">B</b></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Italic" aria-pressed={state.italic ? 'true' : 'false'} onClick={() => controller.mark('italic')}><i aria-hidden="true">I</i></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Underline" aria-pressed={state.underline ? 'true' : 'false'} onClick={() => controller.mark('underline')}><u aria-hidden="true">U</u></button>
            <button type="button" data-slot="rich-text-tool" aria-label="Strikethrough" aria-pressed={state.strike ? 'true' : 'false'} onClick={() => controller.mark('strike')}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10"></path>
                <path d="M11 5.200C10.700 3.800 9.500 3 8 3 6.300 3 5 3.900 5 5.300c0 .9.500 1.500 1.300 1.900"></path>
                <path d="M5 10.800C5.300 12.200 6.500 13 8 13c1.700 0 3-.9 3-2.300 0-.4-.1-.8-.3-1.100"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Code" aria-pressed={state.code ? 'true' : 'false'} onClick={() => controller.mark('code')}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5.500 4.500 2 8l3.500 3.500"></path>
                <path d="M10.500 4.500 14 8l-3.500 3.500"></path>
              </svg>
            </button>
            <button type="button" data-slot="rich-text-tool" aria-label="Link" aria-pressed={state.linked ? 'true' : 'false'} onClick={() => controller.askLink()}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M7 9a2.800 2.800 0 0 0 4.200.3l1.700-1.700a2.800 2.800 0 0 0-4-4L8 4.600"></path>
                <path d="M9 7a2.800 2.800 0 0 0-4.200-.3L3.100 8.400a2.800 2.800 0 0 0 4 4L8 11.400"></path>
              </svg>
            </button>
          </span>
        )}
      </div>
      <div data-slot="rich-text-menu" popover="manual" role="listbox" aria-label="Blocks">
        {state.blocks.map((b) => (
          <div key={b.id} role="option" data-slot="rich-text-block" id={b.dom} aria-selected={b.active ? 'true' : 'false'} data-active={b.active ? '' : undefined} data-kind={b.id} onClick={() => controller.block(b.id)}>
            <span data-slot="rich-text-mark" aria-hidden="true"></span>
            <span><b>{b.label}</b><small>{b.hint}</small></span>
            <kbd aria-hidden="true">{b.keys}</kbd>
          </div>
        ))}
      </div>
    </section>
  )
}
