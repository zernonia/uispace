<script lang="ts">
  // Generated from registry/dev-review/dev-review.spec.mjs: edit the spec, then run `pnpm generate`.
  // A code review: the diff, the commits in the change, and Approve or Request changes.
  import { onMount, untrack } from 'svelte'
  import { createDevReview, type Commit } from '@uispace/core/blocks/dev-review'
  import DiffViewer from './diff-viewer.svelte'
  import CommitList from './commit-list.svelte'

  let { heading, subheading, original, changed, file, commits, onreview, class: className }: {
    heading?: string
    subheading?: string
    original: string
    changed: string
    file?: string
    commits: Commit[]
    onreview?: (event: { verdict: 'approved' | 'changes' }) => void
    class?: string
  } = $props()

  const controller = createDevReview({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    original: untrack(() => original),
    changed: untrack(() => changed),
    file: untrack(() => file),
    commits: untrack(() => commits),
    onReview: (event) => onreview?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setOriginal(original))
  $effect(() => controller.setChanged(changed))
  $effect(() => controller.setFile(file))
  $effect(() => controller.setCommits(commits))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-review', controller: controller, agent: {'actions':{'review':'Give a verdict on the change: pass \'approved\' or \'changes\'.'},'confirm':{'review':'Give a verdict on the change.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dev-review" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="dev-review-bar" data-verdict={view.verdict}>
    <p aria-live="polite">{view.verdictText}</p>
    <div data-slot="block-actions">
      <button type="button" data-slot="button" data-variant="outline" data-agent-confirm="Give a verdict on the change." aria-pressed={view.changes ? 'true' : 'false'} onclick={() => controller.review('changes')}>Request changes</button>
      <button type="button" data-slot="button" data-agent-confirm="Give a verdict on the change." aria-pressed={view.approved ? 'true' : 'false'} onclick={() => controller.review('approved')}>Approve</button>
    </div>
  </div>
  <div data-slot="dev-review-grid">
    <DiffViewer original={view.original} changed={view.changed} file={view.file} />
    <CommitList commits={view.commits} />
  </div>
</section>
