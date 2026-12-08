<script lang="ts">
  // Generated from registry/relative-time/relative-time.spec.mjs: edit the spec, then run `pnpm generate`.
  // "3 minutes ago" that stays true: it updates only when the wording changes, and the new words slide in.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createRelativeTime } from '@uiverse/core/relative-time'

  let { date, locale }: {
    date: string | number | Date
    locale?: string
  } = $props()

  const controller = createRelativeTime({
    date: untrack(() => date),
    locale: untrack(() => locale),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setDate(date))
  $effect(() => controller.setLocale(locale))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<time data-slot="relative-time" bind:this={root} datetime={state.iso} title={state.title}>{state.text}</time>
