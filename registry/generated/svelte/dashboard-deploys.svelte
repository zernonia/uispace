<script lang="ts">
  // Generated from registry/dashboard-deploys/dashboard-deploys.spec.mjs: edit the spec, then run `pnpm generate`.
  // Deploys: run the pipeline, see the commits going out, and watch the result land in the build log.
  import { onMount, untrack } from 'svelte'
  import { createDashboardDeploys, type Stage, type Commit, type LogLine } from '@uispace/core/blocks/dashboard-deploys'
  import DeployPipeline from './deploy-pipeline.svelte'
  import CommitList from './commit-list.svelte'
  import LogViewer from './log-viewer.svelte'

  let { heading, subheading, stages, commits, lines, branch, onfinish, class: className }: {
    heading?: string
    subheading?: string
    stages: Stage[]
    commits: Commit[]
    lines: LogLine[]
    branch?: string
    onfinish?: (event: { ok: boolean; stage?: string }) => void
    class?: string
  } = $props()

  const controller = createDashboardDeploys({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    stages: untrack(() => stages),
    commits: untrack(() => commits),
    lines: untrack(() => lines),
    branch: untrack(() => branch),
    onFinish: (event) => onfinish?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setStages(stages))
  $effect(() => controller.setCommits(commits))
  $effect(() => controller.setLines(lines))
  $effect(() => controller.setBranch(branch))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-deploys', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-deploys" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <p data-slot="block-note" data-bar="" aria-live="polite" data-tone={view.result}>{view.resultText}</p>
  <div data-slot="dashboard-deploys-grid">
    <DeployPipeline stages={view.stages} onfinish={($event) => controller.finish($event.ok, $event.stage)} />
    <CommitList commits={view.commits} branch={view.branch} />
    <LogViewer heading="production" lines={view.lines} />
  </div>
</section>
