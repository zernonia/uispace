<script lang="ts">
  // Generated from registry/wheel-picker/wheel-picker.spec.mjs: edit the spec, then run `pnpm generate`.
  // Values on a drum, like a phone’s time picker: flick a column and it lands where the throw carries it. For times, dates, sizes or anything in columns.
  import { onMount, untrack } from 'svelte'
  import { createWheelPicker, type WheelColumn } from '@uispace/core/wheel-picker'

  let { columns, value, label, onvaluechange, class: className }: {
    columns: WheelColumn[]
    value?: string[]
    label?: string
    onvaluechange?: (event: { value: string[] }) => void
    class?: string
  } = $props()

  const controller = createWheelPicker({
    columns: untrack(() => columns),
    value: untrack(() => value),
    label: untrack(() => label),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColumns(columns))
  $effect(() => controller.setValue(value))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'wheel-picker', controller: controller, agent: {'actions':{'pick':'Turn a column to a value: pass the column id and the value.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="wheel-picker" role="group" data-us="" bind:this={root} aria-label={view.label} class={className}>
  {#each view.columns as c (c.id)}
    <div data-slot="wheel-picker-column" role="spinbutton" tabindex="0" aria-valuemin="0" data-id={c.id} aria-label={c.label} aria-valuenow={c.index} aria-valuemax={c.last} aria-valuetext={c.text}>
      <div data-slot="wheel-picker-drum" aria-hidden="true">
        {#each c.options as o (o.id)}
          <span data-slot="wheel-picker-option" data-active={o.on ? '' : undefined} style:--i={o.i}>{o.label}</span>
        {/each}
      </div>
    </div>
  {/each}
</div>
