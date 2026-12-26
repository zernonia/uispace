<script lang="ts">
  // Generated from registry/photo-pile/photo-pile.spec.mjs: edit the spec, then run `pnpm generate`.
  // Prints scattered on a table. Pick one up, throw it and it slides to a stop; one press lays them all out in rows.
  import { onMount, untrack } from 'svelte'
  import { createPhotoPile, type PilePhoto } from '@uispace/core/photo-pile'

  let { photos, label, onpick, class: className }: {
    photos: PilePhoto[]
    label?: string
    onpick?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createPhotoPile({
    photos: untrack(() => photos),
    label: untrack(() => label),
    onPick: (event) => onpick?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setPhotos(photos))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-pile', controller: controller, agent: {'actions':{'toggle':'Lay the photos out in rows, or scatter them.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="photo-pile" role="group" data-us="" bind:this={root} aria-label={view.label} class={className}>
  <div data-slot="photo-pile-table">
    {#each view.photos as p (p.id)}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <figure data-slot="photo-pile-print" tabindex="0" role="group" data-id={p.id} aria-label={p.label} style:--i={p.i}>
        <img draggable="false" decoding="async" src={p.image} alt={p.alt} />
        {#if p.caption}
          <figcaption aria-hidden="true">{p.caption}</figcaption>
        {/if}
      </figure>
    {/each}
  </div>
  <button type="button" data-slot="photo-pile-tidy" onclick={() => controller.toggle()}>{view.tidy ? 'Scatter' : 'Tidy up'}</button>
</section>
