<script lang="ts">
  // Generated from registry/number-ticker/number-ticker.spec.mjs: edit the spec, then run `pnpm generate`.
  // A number whose digits roll to their new value on a spring, place by place.
  import { onMount, untrack } from 'svelte'
  import { createNumberTicker } from '@uispace/core/number-ticker'

  let { value, format, class: className }: {
    value: number
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createNumberTicker({
    value: untrack(() => value),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'number-ticker', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="number-ticker" role="img" data-us="" bind:this={root} aria-label={view.label} class={className}>
  {#each view.chars as char (char.key)}
    <span data-slot="number-ticker-char" aria-hidden="true" data-digit={char.digit} style:--digit={char.digit ?? 0}>
      {#if char.digit !== null}
        <span data-slot="number-ticker-reel">
          {#each view.reel as n (n)}
            <span>{n}</span>
          {/each}
        </span>
      {:else}
        {char.char}
      {/if}
    </span>
  {/each}
</span>
