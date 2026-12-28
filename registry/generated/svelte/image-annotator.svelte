<script lang="ts">
  // Generated from registry/image-annotator/image-annotator.spec.mjs: edit the spec, then run `pnpm generate`.
  // Comments pinned to a picture: press anywhere to leave one, drag it to point better, answer, and settle it when it’s dealt with. For design reviews, repairs and proofs.
  import { onMount, untrack } from 'svelte'
  import { createImageAnnotator, type AnnotatorPin } from '@uispace/core/image-annotator'

  import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/svelte/popover'

  let { src, pins, me, alt, readonly, onchange, class: className }: {
    src: string
    pins: AnnotatorPin[]
    me: { name: string; image?: string }
    alt?: string
    readonly?: boolean
    onchange?: (event: { pins: AnnotatorPin[]; pin: AnnotatorPin; action: 'add' | 'reply' | 'move' | 'resolve' | 'reopen' }) => void
    class?: string
  } = $props()

  const controller = createImageAnnotator({
    src: untrack(() => src),
    pins: untrack(() => pins),
    me: untrack(() => me),
    alt: untrack(() => alt),
    readonly: untrack(() => readonly),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSrc(src))
  $effect(() => controller.setPins(pins))
  $effect(() => controller.setMe(me))
  $effect(() => controller.setAlt(alt))
  $effect(() => controller.setReadonly(readonly))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'image-annotator', controller: controller, agent: {'actions':{'setOpen':'Open or close a comment: pass its id, and true or false.','settle':'Mark a comment as dealt with, or open it again: pass its id.','toggleSettled':'Show or hide the settled ones.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="image-annotator" data-us="" bind:this={root} aria-label={view.alt || 'Picture with comments'} data-writable={view.writable ? '' : undefined} class={className}>
  <div data-slot="image-annotator-photo">
    <img draggable="false" src={view.src} alt={view.alt} />
    {#each view.pins as p (p.id)}
      <span data-slot="image-annotator-spot" data-open={p.open ? '' : undefined} data-resolved={p.resolved ? '' : undefined} data-new={p.isNew ? '' : undefined} data-moving={p.moving ? '' : undefined} style:--x={p.x} style:--y={p.y}>
        <Popover open={p.open} onOpenChange={($value: any) => controller.setOpen(p.id, $value)}>
          <PopoverTrigger data-part="image-annotator-pin" data-pin={p.id} aria-label={p.label}>
            {#if p.face}
              <img alt="" draggable="false" decoding="async" src={p.face} />
            {/if}
            <b aria-hidden="true">{p.n}</b>
          </PopoverTrigger>
          <PopoverContent data-part="image-annotator-panel" data-us="" data-pin={p.id} aria-label={p.title} side="right" align="start">
            <header>
              <b>{p.title}</b>
              {#if !p.isNew && view.writable}
                <button type="button" onclick={() => controller.settle(p.id)}>{p.settle}</button>
              {/if}
            </header>
            {#each p.notes as x (x.id)}
              <div data-slot="image-annotator-note">
                {#if x.image}
                  <img alt="" draggable="false" decoding="async" src={x.image} />
                {:else}
                  <i aria-hidden="true">{x.initial}</i>
                {/if}
                <div>
                  <span><b>{x.author}</b><small>{x.time}</small></span>
                  <p>{x.text}</p>
                </div>
              </div>
            {/each}
            {#if view.writable}
              <div data-slot="image-annotator-write">
                <textarea placeholder={p.hint} aria-label={p.hint}></textarea>
                <button type="button" data-slot="button" data-variant="solid" data-size="sm" onclick={() => controller.send(p.id)}>{p.send}</button>
              </div>
            {/if}
          </PopoverContent>
        </Popover>
      </span>
    {/each}
  </div>
  <footer data-slot="image-annotator-foot">
    <span role="status">{view.count}</span>
    {#if view.done > 0}
      <button type="button" data-slot="image-annotator-link" aria-pressed={view.settled ? 'true' : 'false'} onclick={() => controller.toggleSettled()}>{view.doneLabel}</button>
    {/if}
    {#if view.writable}
      <button type="button" data-slot="button" data-variant="outline" data-size="sm" onclick={() => controller.add()}>Add a comment</button>
    {/if}
  </footer>
</section>
