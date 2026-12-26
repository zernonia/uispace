<script lang="ts">
  // Generated from registry/relative-time/relative-time.spec.mjs: edit the spec, then run `pnpm generate`.
  // "3 minutes ago" that stays true: it updates only when the wording changes, and the new words slide in.
  import { onMount, untrack } from 'svelte'
  import { createRelativeTime } from '@uispace/core/relative-time'

  let { date, locale, class: className }: {
    date: string | number | Date
    locale?: string
    class?: string
  } = $props()

  const controller = createRelativeTime({
    date: untrack(() => date),
    locale: untrack(() => locale),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setDate(date))
  $effect(() => controller.setLocale(locale))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'relative-time', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<time data-slot="relative-time" data-us="" bind:this={root} datetime={view.iso} title={view.title} class={className}>{view.text}</time>
