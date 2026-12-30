<script lang="ts">
  // Generated from registry/release-checklist/release-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
  // A release checklist: tick the steps, and Release opens up once every one is done.
  import { onMount, untrack } from 'svelte'
  import { createReleaseChecklist, type Todo } from '@uispace/core/blocks/release-checklist'
  import ProgressRing from './progress-ring.svelte'
  import RelativeTime from './relative-time.svelte'
  import TodoCheck from './todo-check.svelte'

  let { heading, subheading, version, items, last, onrelease, class: className }: {
    heading?: string
    subheading?: string
    version: string
    items: Todo[]
    last?: string
    onrelease?: (event: { version: string }) => void
    class?: string
  } = $props()

  const controller = createReleaseChecklist({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    version: untrack(() => version),
    items: untrack(() => items),
    last: untrack(() => last),
    onRelease: (event) => onrelease?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setVersion(version))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setLast(last))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'release-checklist', controller: controller, agent: {'actions':{'toggle':'Tick or untick a step: pass its id and true or false.','release':'Release. Every step must be ticked first.'},'confirm':{'release':'Release.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="release-checklist" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="release-checklist-card" data-released={view.released ? '' : undefined}>
    <header>
      <ProgressRing value={view.percent} />
      <div><b>{view.version}</b><small>{view.doneText}</small></div>
      <small data-slot="release-checklist-last">{view.lastLabel} <RelativeTime date={view.last} /></small>
    </header>
    <TodoCheck items={view.items} ontoggle={($event) => controller.toggle($event.item.id, $event.done)} />
    <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Release." disabled={!view.ready} onclick={() => controller.release()}>{view.buttonLabel}</button>
  </div>
</section>
