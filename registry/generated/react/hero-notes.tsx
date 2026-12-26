'use client'
// Generated from registry/hero-notes/hero-notes.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for people who find things out: a table of scattered notes that sorts itself into findings, and scatters again when asked.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createHeroNotes, type FieldNote, type Finding } from '@uispace/core/blocks/hero-notes'

export interface HeroNotesProps {
  heading: string
  subheading?: string
  primary?: string
  secondary?: string
  notes: FieldNote[]
  findings: Finding[]
  sort?: string
  scatter?: string
  onAction?: (event: { action: 'primary' | 'secondary' }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function HeroNotes(props: HeroNotesProps) {
  const [controller] = useState(() => createHeroNotes({ heading: props.heading, subheading: props.subheading, primary: props.primary, secondary: props.secondary, notes: props.notes, findings: props.findings, sort: props.sort, scatter: props.scatter }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPrimary(props.primary), [controller, props.primary])
  useEffect(() => controller.setSecondary(props.secondary), [controller, props.secondary])
  useEffect(() => controller.setNotes(props.notes), [controller, props.notes])
  useEffect(() => controller.setFindings(props.findings), [controller, props.findings])
  useEffect(() => controller.setSort(props.sort), [controller, props.sort])
  useEffect(() => controller.setScatter(props.scatter), [controller, props.scatter])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-notes', controller: controller, agent: {'actions':{'toggle':'Sort the notes into findings, or scatter them again.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-notes" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-notes-layout">
        <div data-slot="hero-notes-copy">
          <h1>{state.heading}</h1>
          {state.subheading ? (
            <p data-slot="hero-notes-subheading">{state.subheading}</p>
          ) : null}
          <div data-slot="hero-notes-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state.primary}</button>
            {state.secondary ? (
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onClick={() => controller.act('secondary')}>{state.secondary}</button>
            ) : null}
          </div>
        </div>
        <div data-slot="hero-notes-stage">
          <div data-slot="hero-notes-table" data-sorted={state.sorted ? '' : undefined} style={{ '--cols': state.cols, '--rows': state.rows } as CSSProperties}>
            {state.findings.map((f) => (
              <h2 key={f.id} data-slot="hero-notes-finding" style={{ '--i': f.i } as CSSProperties}>{f.title}</h2>
            ))}
            <ul>
              {state.notes.map((n) => (
                <li key={n.id} data-slot="hero-notes-note" style={{ '--g': n.g, '--i': n.i, '--x': n.x, '--y': n.y, '--turn': n.turn } as CSSProperties}>
                  <p>{n.text}</p>
                  {n.who ? (
                    <small>{n.who}</small>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
          <button type="button" data-slot="button" data-variant="outline" aria-pressed={state.sorted ? 'true' : 'false'} onClick={() => controller.toggle()}>{state.button}</button>
        </div>
      </div>
    </section>
  )
}
