'use client'
// Generated from registry/hero-issue/hero-issue.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for something printed: an issue that opens, its pages turned with buttons or pulled over by the edge.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createHeroIssue, type IssuePage } from '@uispace/core/blocks/hero-issue'

export interface HeroIssueProps {
  heading: string
  subheading?: string
  primary?: string
  secondary?: string
  note?: string
  masthead: string
  issue?: string
  pages: IssuePage[]
  onAction?: (event: { action: 'primary' | 'secondary' }) => void
  onTurn?: (event: { page: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function HeroIssue(props: HeroIssueProps) {
  const [controller] = useState(() => createHeroIssue({ heading: props.heading, subheading: props.subheading, primary: props.primary, secondary: props.secondary, note: props.note, masthead: props.masthead, issue: props.issue, pages: props.pages }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction, onTurn: props.onTurn })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPrimary(props.primary), [controller, props.primary])
  useEffect(() => controller.setSecondary(props.secondary), [controller, props.secondary])
  useEffect(() => controller.setNote(props.note), [controller, props.note])
  useEffect(() => controller.setMasthead(props.masthead), [controller, props.masthead])
  useEffect(() => controller.setIssue(props.issue), [controller, props.issue])
  useEffect(() => controller.setPages(props.pages), [controller, props.pages])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-issue', controller: controller, agent: {'actions':{'next':'Turn to the next pages.','prev':'Turn back.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-issue" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-issue-layout">
        <div data-slot="hero-issue-copy">
          <h1>{state.heading}</h1>
          {state.subheading ? (
            <p data-slot="hero-issue-subheading">{state.subheading}</p>
          ) : null}
          <div data-slot="hero-issue-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state.primary}</button>
            {state.secondary ? (
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onClick={() => controller.act('secondary')}>{state.secondary}</button>
            ) : null}
          </div>
          {state.note ? (
            <p data-slot="hero-issue-note">{state.note}</p>
          ) : null}
        </div>
        <div data-slot="hero-issue-stage">
          <div data-slot="hero-issue-book" role="group" aria-label={state.issue || state.masthead} data-side={state.side}>
            {state.leaves.map((l) => (
              <div key={l.id} data-slot="hero-issue-leaf" data-near={l.near ? '' : undefined} style={{ '--z': l.z } as CSSProperties}>
                <div data-slot="hero-issue-page" data-side="front" data-kind={l.front.kind}>
                  {l.front.image ? (
                    <img draggable="false" decoding="async" src={l.front.image} alt={l.front.alt} />
                  ) : null}
                  {l.front.kind === 'cover' ? (
                    <p data-slot="hero-issue-masthead">{state.masthead}</p>
                  ) : null}
                  <div>
                    {l.front.kicker ? (
                      <small>{l.front.kicker}</small>
                    ) : null}
                    {l.front.title ? (
                      <b>{l.front.title}</b>
                    ) : null}
                    {l.front.text ? (
                      <p>{l.front.text}</p>
                    ) : null}
                  </div>
                </div>
                <div data-slot="hero-issue-page" data-side="back" data-kind={l.back.kind}>
                  {l.back.image ? (
                    <img draggable="false" decoding="async" src={l.back.image} alt={l.back.alt} />
                  ) : null}
                  {l.back.kind === 'cover' ? (
                    <p data-slot="hero-issue-masthead">{state.masthead}</p>
                  ) : null}
                  <div>
                    {l.back.kicker ? (
                      <small>{l.back.kicker}</small>
                    ) : null}
                    {l.back.title ? (
                      <b>{l.back.title}</b>
                    ) : null}
                    {l.back.text ? (
                      <p>{l.back.text}</p>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div data-slot="hero-issue-controls">
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={state.first} onClick={() => controller.prev()}>Back</button>
            <span role="status">{state.where}</span>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={state.last} onClick={() => controller.next()}>Turn the page</button>
          </div>
        </div>
      </div>
    </section>
  )
}
