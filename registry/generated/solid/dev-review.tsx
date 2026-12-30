// Generated from registry/dev-review/dev-review.spec.mjs: edit the spec, then run `pnpm generate`.
// A code review: the diff, the commits in the change, and Approve or Request changes.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function DevReview(props: DevReviewProps) {
  const controller = createDevReview({
    heading: props.heading,
    subheading: props.subheading,
    original: props.original,
    changed: props.changed,
    file: props.file,
    commits: props.commits,
    onReview: (event) => props.onReview?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.original, (value) => controller.setOriginal(value))
  createEffect(() => props.changed, (value) => controller.setChanged(value))
  createEffect(() => props.file, (value) => controller.setFile(value))
  createEffect(() => props.commits, (value) => controller.setCommits(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-review', controller: controller, agent: {'actions':{'review':'Give a verdict on the change: pass \'approved\' or \'changes\'.'},'confirm':{'review':'Give a verdict on the change.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dev-review" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="dev-review-bar" data-verdict={state().verdict}>
        <p aria-live="polite">{state().verdictText}</p>
        <div data-slot="block-actions">
          <button type="button" data-slot="button" data-variant="outline" data-agent-confirm="Give a verdict on the change." aria-pressed={state().changes ? 'true' : 'false'} onClick={() => controller.review('changes')}>Request changes</button>
          <button type="button" data-slot="button" data-agent-confirm="Give a verdict on the change." aria-pressed={state().approved ? 'true' : 'false'} onClick={() => controller.review('approved')}>Approve</button>
        </div>
      </div>
      <div data-slot="dev-review-grid">
        <DiffViewer original={state().original} changed={state().changed} file={state().file} />
        <CommitList commits={state().commits} />
      </div>
    </section>
  )
}
