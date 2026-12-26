<script lang="ts">
  // Generated from registry/commit-list/commit-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Commits grouped by day on a branch line, each with its check status, a copyable short hash and a body that unfolds.
  import { onMount, untrack } from 'svelte'
  import { createCommitList, type Commit } from '@uispace/core/commit-list'

  let { commits, branch, oncopy, class: className }: {
    commits: Commit[]
    branch?: string
    oncopy?: (event: { sha: string }) => void
    class?: string
  } = $props()

  const controller = createCommitList({
    commits: untrack(() => commits),
    branch: untrack(() => branch),
    onCopy: (event) => oncopy?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setCommits(commits))
  $effect(() => controller.setBranch(branch))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'commit-list', controller: controller, agent: {'actions':{'toggle':'Unfold or fold a commit’s body: pass its id.','copy':'Copy a commit’s hash: pass the hash.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="commit-list" data-us="" bind:this={root} class={className}>
  <header data-slot="commit-list-head">
    <span data-slot="commit-list-branch">{view.branch}</span>
    <small>{view.count}</small>
  </header>
  {#each view.days as d (d.id)}
    <div data-slot="commit-list-day">
      <h3>Commits on {d.label}</h3>
      <ol>
        {#each d.commits as c (c.id)}
          <li data-slot="commit-list-commit" data-checks={c.checks} style:--i={c.i}>
            <div data-slot="commit-list-main">
              <p data-slot="commit-list-message">
                {c.message}
                {#if c.hasBody}
                  <button type="button" data-slot="commit-list-more" aria-label="Show the message" aria-expanded={c.open ? 'true' : 'false'} onclick={() => controller.toggle(c.id)}>…</button>
                {/if}
              </p>
              {#if c.open}
                <pre data-slot="commit-list-body">{c.body}</pre>
              {/if}
              <p data-slot="commit-list-meta">
                <span data-slot="commit-list-avatar" aria-hidden="true">
                  {#if c.avatar}
                    <img data-slot="commit-list-photo" alt="" draggable="false" decoding="async" src={c.avatar} />
                  {/if}
                  {c.initials}
                </span>
                <b>{c.author}</b>
                 committed 
                {c.time}
              </p>
            </div>
            <span data-slot="commit-list-checks" role="img" aria-label={c.checksText}></span>
            <button type="button" data-slot="commit-list-sha" data-copied={c.copied ? '' : undefined} aria-label={c.copyLabel + ', copy SHA ' + c.sha} onclick={() => controller.copy(c.sha)}>{c.copyLabel}</button>
          </li>
        {/each}
      </ol>
    </div>
  {/each}
</section>
