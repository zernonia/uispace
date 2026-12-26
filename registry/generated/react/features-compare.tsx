'use client'
// Generated from registry/features-compare/features-compare.spec.mjs: edit the spec, then run `pnpm generate`.
// You against the usual way: a two-column comparison whose ticks and crosses land row by row, with a switch for only the rows that differ.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFeaturesCompare, type CompareRow } from '@uispace/core/blocks/features-compare'

export interface FeaturesCompareProps {
  heading: string
  subheading?: string
  us?: string
  them?: string
  rows: CompareRow[]

  /** Added to the root element's classes. */
  className?: string
}

export function FeaturesCompare(props: FeaturesCompareProps) {
  const [controller] = useState(() => createFeaturesCompare({ heading: props.heading, subheading: props.subheading, us: props.us, them: props.them, rows: props.rows }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setUs(props.us), [controller, props.us])
  useEffect(() => controller.setThem(props.them), [controller, props.them])
  useEffect(() => controller.setRows(props.rows), [controller, props.rows])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'features-compare', controller: controller, agent: {'actions':{'toggle':'Show only the rows that differ, or every row again.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="features-compare" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      <div data-slot="features-compare-card">
        <div data-slot="features-compare-bar">
          <label data-slot="features-compare-switch">
            <button type="button" role="switch" aria-label="Only differences" aria-checked={state.diff ? 'true' : 'false'} onClick={() => controller.toggle()}><i></i></button>
            Only differences
          </label>
        </div>
        <div data-slot="features-compare-head">
          <span>Feature</span>
          <b data-slot="features-compare-us">{state.us}</b>
          <b>{state.them}</b>
        </div>
        <ul>
          {state.rows.map((r) => (
            <li key={r.id} data-slot="features-compare-row" style={{ '--i': r.i } as CSSProperties}>
              <span>{r.label}</span>
              <span data-slot="features-compare-mark" role="img" data-yes={r.us.yes ? '' : undefined} data-no={r.us.no ? '' : undefined} aria-label={r.us.label}>{r.us.text}</span>
              <span data-slot="features-compare-mark" role="img" data-yes={r.them.yes ? '' : undefined} data-no={r.them.no ? '' : undefined} aria-label={r.them.label}>{r.them.text}</span>
            </li>
          ))}
        </ul>
        {state.hidden ? (
          <p data-slot="features-compare-note">{state.hidden}{' rows are the same for both.'}</p>
        ) : null}
      </div>
    </section>
  )
}
