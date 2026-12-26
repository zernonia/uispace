<script lang="ts">
  // Generated from registry/changelog-timeline/changelog-timeline.spec.mjs: edit the spec, then run `pnpm generate`.
  // Releases on a timeline whose line fills as you scroll down it, lighting each release as it passes; older ones load in below.
  import { onMount, untrack } from 'svelte'
  import { createChangelogTimeline, type Release } from '@uispace/core/blocks/changelog-timeline'

  let { title, subtitle, items, limit, class: className }: {
    title: string
    subtitle?: string
    items: Release[]
    limit?: number
    class?: string
  } = $props()

  const controller = createChangelogTimeline({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
    limit: untrack(() => limit),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setLimit(limit))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'changelog-timeline', controller: controller, agent: {'actions':{'more':'Load older releases.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="changelog-timeline" data-block="" data-us="" bind:this={root} class={className} style:--progress={view.progress}>
  <header data-slot="block-head"><h2>{view.title}</h2><p>{view.subtitle}</p></header>
  <ol data-slot="changelog-timeline-list">
    {#each view.entries as e (e.id)}
      <li data-slot="changelog-timeline-entry" data-id={e.id} data-passed={e.passed ? '' : undefined}>
        <div data-slot="changelog-timeline-when"><time datetime={e.date}>{e.when}</time></div>
        <span data-slot="changelog-timeline-dot" aria-hidden="true"></span>
        <div data-slot="changelog-timeline-body">
          <p data-slot="changelog-timeline-tags">
            <span data-slot="changelog-timeline-version">{e.version}</span>
            <span data-slot="changelog-timeline-tag" data-tag={e.tag}>{e.tag}</span>
          </p>
          <h3>{e.title}</h3>
          <ul>
            {#each e.changes as c (c.id)}
              <li>{c.text}</li>
            {/each}
          </ul>
        </div>
      </li>
    {/each}
  </ol>
  {#if view.more}
    <div data-slot="changelog-timeline-more">
      <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.more()}>{view.rest}</button>
    </div>
  {/if}
</section>
