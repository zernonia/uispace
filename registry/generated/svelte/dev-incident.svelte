<script lang="ts">
  // Generated from registry/dev-incident/dev-incident.spec.mjs: edit the spec, then run `pnpm generate`.
  // An incident in progress: status and stage, responders, and a timeline; Post update moves it on until it is resolved.
  import { onMount, untrack } from 'svelte'
  import { createDevIncident, type Step, type LogLine, type Avatar } from '@uispace/core/blocks/dev-incident'
  import Status from './status.svelte'
  import AvatarStack from './avatar-stack.svelte'
  import Steps from './steps.svelte'
  import LogViewer from './log-viewer.svelte'

  let { heading, subheading, title, steps, current, lines, responders, updates, onresolve, class: className }: {
    heading?: string
    subheading?: string
    title: string
    steps: Step[]
    current?: number
    lines: LogLine[]
    responders: Avatar[]
    updates?: string[]
    onresolve?: (event: { title: string }) => void
    class?: string
  } = $props()

  const controller = createDevIncident({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    title: untrack(() => title),
    steps: untrack(() => steps),
    current: untrack(() => current),
    lines: untrack(() => lines),
    responders: untrack(() => responders),
    updates: untrack(() => updates),
    onResolve: (event) => onresolve?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSteps(steps))
  $effect(() => controller.setCurrent(current))
  $effect(() => controller.setLines(lines))
  $effect(() => controller.setResponders(responders))
  $effect(() => controller.setUpdates(updates))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-incident', controller: controller, agent: {'actions':{'next':'Post the next update, moving the incident on a stage.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dev-incident" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="dev-incident-head">
    <div>
      <h3>{view.title}</h3>
      <Status status={view.status} label={view.statusLabel} />
    </div>
    <AvatarStack items={view.responders} max={4} />
  </div>
  <Steps items={view.steps} current={view.current} />
  <div data-slot="block-actions">
    <small>Timeline</small>
    <button type="button" data-slot="button" disabled={view.resolved} onclick={() => controller.next()}>{view.nextLabel}</button>
  </div>
  <LogViewer heading="incident" lines={view.lines} />
</section>
