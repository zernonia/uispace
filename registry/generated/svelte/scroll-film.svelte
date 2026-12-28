<script lang="ts">
  // Generated from registry/scroll-film/scroll-film.spec.mjs: edit the spec, then run `pnpm generate`.
  // A product film played by scrolling: it turns, comes apart and goes back together frame by frame, with a line of text for each part.
  import { onMount, untrack } from 'svelte'
  import { createScrollFilm, type FilmCaption, type FilmDraw } from '@uispace/core/scroll-film'

  let { frames, draw, captions, screens, label, onprogress, class: className }: {
    frames?: string[]
    draw?: FilmDraw
    captions?: FilmCaption[]
    screens?: number
    label?: string
    onprogress?: (event: { progress: number }) => void
    class?: string
  } = $props()

  const controller = createScrollFilm({
    frames: untrack(() => frames),
    draw: untrack(() => draw),
    captions: untrack(() => captions),
    screens: untrack(() => screens),
    label: untrack(() => label),
    onProgress: (event) => onprogress?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setFrames(frames))
  $effect(() => controller.setDraw(draw))
  $effect(() => controller.setCaptions(captions))
  $effect(() => controller.setScreens(screens))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'scroll-film', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="scroll-film" data-us="" bind:this={root} class={className} style:--screens={view.tall}>
  <div data-slot="scroll-film-stage">
    <canvas data-slot="scroll-film-canvas" role="img" aria-label={view.label}></canvas>
    <div data-slot="scroll-film-captions">
      {#each view.captions as c (c.id)}
        <div data-slot="scroll-film-caption" data-on={c.on ? '' : undefined}>
          <b>{c.title}</b>
          {#if c.text}
            <p>{c.text}</p>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</section>
