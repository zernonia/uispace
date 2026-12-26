<script lang="ts">
  // Generated from registry/resource-library/resource-library.spec.mjs: edit the spec, then run `pnpm generate`.
  // Guides, videos and templates under tabs with a sliding indicator; switching tabs lets the cards go and the new ones rise in.
  import { onMount, untrack } from 'svelte'
  import { createResourceLibrary, type Resource } from '@uispace/core/blocks/resource-library'

  import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/svelte/tabs'

  let { heading, subheading, resources, onopen, class: className }: {
    heading: string
    subheading?: string
    resources: Resource[]
    onopen?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createResourceLibrary({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    resources: untrack(() => resources),
    onOpen: (event) => onopen?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setResources(resources))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'resource-library', controller: controller, agent: {'actions':{'tab':'Switch the kind of resource: pass the tab id.','open':'Open a resource: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="resource-library" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  <Tabs data-part="resource-library-root" value={view.tabPick} onValueChange={($value: any) => controller.tab($value)}>
    <TabsList data-part="resource-library-tabs" aria-label="Kind" style={`--n: ${view.count}`}>
      {#each view.tabs as t (t.id)}
        <TabsTab value={t.id}>{t.label}</TabsTab>
      {/each}
      <TabsIndicator></TabsIndicator>
    </TabsList>
    <TabsPanel data-part="resource-library-panel" value={view.tabPick}>
      <ul data-slot="resource-library-grid">
        {#each view.cards as r (r.key)}
          <li data-slot="resource-library-card" data-kind={r.kindId} style:--hue={r.hue} style:--i={r.i}>
            <div data-slot="resource-library-art" aria-hidden="true">
              {#if r.image}
                <img data-slot="resource-library-image" alt="" draggable="false" decoding="async" src={r.image} />
              {/if}
              <i></i>
            </div>
            <small>{r.kind} · {r.meta}</small>
            <h3>
              <button type="button" onclick={() => controller.open(r.id)}>{r.title}</button>
            </h3>
            <p>{r.text}</p>
          </li>
        {/each}
      </ul>
    </TabsPanel>
  </Tabs>
</section>
