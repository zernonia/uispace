'use client'
// Generated from registry/commit-list/commit-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Commits grouped by day on a branch line, each with its check status, a copyable short hash and a body that unfolds.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createCommitList, type Commit } from '@uispace/core/commit-list'

export interface CommitListProps {
  commits: Commit[]
  branch?: string
  onCopy?: (event: { sha: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CommitList(props: CommitListProps) {
  const [controller] = useState(() => createCommitList({ commits: props.commits, branch: props.branch }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onCopy: props.onCopy })
  })
  useEffect(() => controller.setCommits(props.commits), [controller, props.commits])
  useEffect(() => controller.setBranch(props.branch), [controller, props.branch])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'commit-list', controller: controller, agent: {'actions':{'toggle':'Unfold or fold a commit’s body: pass its id.','copy':'Copy a commit’s hash: pass the hash.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="commit-list" data-us="" ref={root} className={props.className}>
      <header data-slot="commit-list-head">
        <span data-slot="commit-list-branch">{state.branch}</span>
        <small>{state.count}</small>
      </header>
      {state.days.map((d) => (
        <div key={d.id} data-slot="commit-list-day">
          <h3>{'Commits on '}{d.label}</h3>
          <ol>
            {d.commits.map((c) => (
              <li key={c.id} data-slot="commit-list-commit" data-checks={c.checks} style={{ '--i': c.i } as CSSProperties}>
                <div data-slot="commit-list-main">
                  <p data-slot="commit-list-message">
                    {c.message}
                    {c.hasBody ? (
                      <button type="button" data-slot="commit-list-more" aria-label="Show the message" aria-expanded={c.open ? 'true' : 'false'} onClick={() => controller.toggle(c.id)}>…</button>
                    ) : null}
                  </p>
                  {c.open ? (
                    <pre data-slot="commit-list-body">{c.body}</pre>
                  ) : null}
                  <p data-slot="commit-list-meta">
                    <span data-slot="commit-list-avatar" aria-hidden="true">
                      {c.avatar ? (
                        <img data-slot="commit-list-photo" alt="" draggable="false" decoding="async" src={c.avatar} />
                      ) : null}
                      {c.initials}
                    </span>
                    <b>{c.author}</b>
                    {' committed '}
                    {c.time}
                  </p>
                </div>
                <span data-slot="commit-list-checks" role="img" aria-label={c.checksText}></span>
                <button type="button" data-slot="commit-list-sha" data-copied={c.copied ? '' : undefined} aria-label={c.copyLabel + ', copy SHA ' + c.sha} onClick={() => controller.copy(c.sha)}>{c.copyLabel}</button>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  )
}
