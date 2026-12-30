'use client'
// Generated from registry/dev-review/dev-review.spec.mjs: edit the spec, then run `pnpm generate`.
// A code review: the diff, the commits in the change, and Approve or Request changes.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDevReview, type Commit } from '@uispace/core/blocks/dev-review'
import { DiffViewer } from './diff-viewer'
import { CommitList } from './commit-list'

export interface DevReviewProps {
  heading?: string
  subheading?: string
  original: string
  changed: string
  file?: string
  commits: Commit[]
  onReview?: (event: { verdict: 'approved' | 'changes' }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function DevReview(props: DevReviewProps) {
  const [controller] = useState(() => createDevReview({ heading: props.heading, subheading: props.subheading, original: props.original, changed: props.changed, file: props.file, commits: props.commits }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onReview: props.onReview })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setOriginal(props.original), [controller, props.original])
  useEffect(() => controller.setChanged(props.changed), [controller, props.changed])
  useEffect(() => controller.setFile(props.file), [controller, props.file])
  useEffect(() => controller.setCommits(props.commits), [controller, props.commits])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dev-review', controller: controller, agent: {'actions':{'review':'Give a verdict on the change: pass \'approved\' or \'changes\'.'},'confirm':{'review':'Give a verdict on the change.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dev-review" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="dev-review-bar" data-verdict={state.verdict}>
        <p aria-live="polite">{state.verdictText}</p>
        <div data-slot="block-actions">
          <button type="button" data-slot="button" data-variant="outline" data-agent-confirm="Give a verdict on the change." aria-pressed={state.changes ? 'true' : 'false'} onClick={() => controller.review('changes')}>Request changes</button>
          <button type="button" data-slot="button" data-agent-confirm="Give a verdict on the change." aria-pressed={state.approved ? 'true' : 'false'} onClick={() => controller.review('approved')}>Approve</button>
        </div>
      </div>
      <div data-slot="dev-review-grid">
        <DiffViewer original={state.original} changed={state.changed} file={state.file} />
        <CommitList commits={state.commits} />
      </div>
    </section>
  )
}
