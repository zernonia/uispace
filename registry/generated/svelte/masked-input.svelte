<script lang="ts">
  // Generated from registry/masked-input/masked-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // A field that shapes what you type: card numbers, dates, licence keys and money, with the caret always where you left it.
  import { onMount, untrack } from 'svelte'
  import { createMaskedInput, type MaskPreset } from '@uispace/core/masked-input'

  let { value, mask, preset, currency, locale, placeholder, label, onvaluechange, class: className }: {
    value?: string
    mask?: string
    preset?: MaskPreset
    currency?: string
    locale?: string
    placeholder?: string
    label?: string
    onvaluechange?: (event: { value: string; raw: string; complete: boolean }) => void
    class?: string
  } = $props()

  const controller = createMaskedInput({
    value: untrack(() => value),
    mask: untrack(() => mask),
    preset: untrack(() => preset),
    currency: untrack(() => currency),
    locale: untrack(() => locale),
    placeholder: untrack(() => placeholder),
    label: untrack(() => label),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setMask(mask))
  $effect(() => controller.setPreset(preset))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setLocale(locale))
  $effect(() => controller.setPlaceholder(placeholder))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'masked-input', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="masked-input" data-us="" bind:this={root} data-complete={view.complete ? '' : undefined} class={className}>
  {#if view.before}
    <span data-slot="masked-input-unit" aria-hidden="true">{view.before}</span>
  {/if}
  <div data-slot="masked-input-box">
    <span data-slot="masked-input-ghost" aria-hidden="true"><i>{view.value}</i>{view.rest}</span>
    <input data-slot="masked-input-field" type="text" inputmode={view.mode} autocomplete={view.auto} placeholder={view.hint} aria-label={view.label} />
  </div>
  {#if view.after}
    <span data-slot="masked-input-unit" aria-hidden="true">{view.after}</span>
  {/if}
  <span data-slot="masked-input-done" aria-hidden="true"></span>
</div>
