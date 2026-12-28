<script lang="ts">
  // Generated from registry/photo-sphere/photo-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
  // Photographs all round a globe. Flick it and it spins on; press one and it comes to the front with its name.
  import { onMount, untrack } from 'svelte'
  import { createPhotoSphere, type SpherePhoto } from '@uispace/core/photo-sphere'

  let { items, spin, label, onselect, class: className }: {
    items: SpherePhoto[]
    spin?: number
    label?: string
    onselect?: (event: { item: SpherePhoto }) => void
    class?: string
  } = $props()

  const controller = createPhotoSphere({
    items: untrack(() => items),
    spin: untrack(() => spin),
    label: untrack(() => label),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setSpin(spin))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-sphere', controller: controller, agent: {'actions':{'pick':'Bring a photo to the front: pass its id.','clear':'Put it back.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="photo-sphere" role="group" data-us="" bind:this={root} aria-label={view.label} data-picked={view.picked ? '' : undefined} class={className}>
  <div data-slot="photo-sphere-ball">
    {#each view.tiles as t (t.key)}
      <button type="button" data-slot="photo-sphere-tile" data-at={t.at} tabindex={t.real ? 0 : -1} aria-hidden={t.real ? undefined : 'true'} aria-label={t.label} data-on={t.on ? '' : undefined} onclick={() => controller.pick(t.id, t.at)} style:--lon={t.lon} style:--lat={t.lat}>
        <img alt="" draggable="false" decoding="async" src={t.image} />
      </button>
    {/each}
  </div>
  <p data-slot="photo-sphere-label" role="status">{view.picked}</p>
</div>
