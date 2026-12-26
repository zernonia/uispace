// Generated from registry/commit-list/commit-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Commits grouped by day on a branch line, each with its check status, a copyable short hash and a body that unfolds.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCommitList, type Commit } from '@uispace/core/commit-list'

export interface CommitListProps {
  commits: Commit[]
  branch?: string
  onCopy?: (event: { sha: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CommitList(props: CommitListProps) {
  const controller = createCommitList({
    commits: props.commits,
    branch: props.branch,
    onCopy: (event) => props.onCopy?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.commits, (value) => controller.setCommits(value))
  createEffect(() => props.branch, (value) => controller.setBranch(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'commit-list', controller: controller, agent: {'actions':{'toggle':'Unfold or fold a commit’s body: pass its id.','copy':'Copy a commit’s hash: pass the hash.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="commit-list" data-us="" ref={root} class={props.class}>
      <header data-slot="commit-list-head">
        <span data-slot="commit-list-branch">{state().branch}</span>
        <small>{state().count}</small>
      </header>
      <For each={state().days} keyed={(d: any) => d.id}>
        {(d$: () => any) => (
          <div data-slot="commit-list-day">
            <h3>{'Commits on '}{d$().label}</h3>
            <ol>
              <For each={d$().commits} keyed={(c: any) => c.id}>
                {(c$: () => any) => (
                  <li data-slot="commit-list-commit" data-checks={c$().checks} style={{ '--i': c$().i }}>
                    <div data-slot="commit-list-main">
                      <p data-slot="commit-list-message">
                        {c$().message}
                        <Show when={c$().hasBody}>
                          <button type="button" data-slot="commit-list-more" aria-label="Show the message" aria-expanded={c$().open ? 'true' : 'false'} onClick={() => controller.toggle(c$().id)}>…</button>
                        </Show>
                      </p>
                      <Show when={c$().open}>
                        <pre data-slot="commit-list-body">{c$().body}</pre>
                      </Show>
                      <p data-slot="commit-list-meta">
                        <span data-slot="commit-list-avatar" aria-hidden="true">
                          <Show when={c$().avatar}>
                            <img data-slot="commit-list-photo" alt="" draggable="false" decoding="async" src={c$().avatar} />
                          </Show>
                          {c$().initials}
                        </span>
                        <b>{c$().author}</b>
                        {' committed '}
                        {c$().time}
                      </p>
                    </div>
                    <span data-slot="commit-list-checks" role="img" aria-label={c$().checksText}></span>
                    <button type="button" data-slot="commit-list-sha" data-copied={c$().copied ? '' : undefined} aria-label={c$().copyLabel + ', copy SHA ' + c$().sha} onClick={() => controller.copy(c$().sha)}>{c$().copyLabel}</button>
                  </li>
                )}
              </For>
            </ol>
          </div>
        )}
      </For>
    </section>
  )
}
