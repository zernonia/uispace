<script lang="ts">
  // Generated from registry/phone-input/phone-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // A phone number field with a searchable country list. Numbers take their country’s spacing as you type, and pasting one with its + code finds the country.
  import { onMount, untrack } from 'svelte'
  import { createPhoneInput } from '@uispace/core/phone-input'

  import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/svelte/popover'

  let { value, country, preferred, label, disabled, onvaluechange, class: className }: {
    value?: string
    country?: string
    preferred?: string[]
    label?: string
    disabled?: boolean
    onvaluechange?: (event: { value: string; country: string; valid: boolean }) => void
    class?: string
  } = $props()

  const controller = createPhoneInput({
    value: untrack(() => value),
    country: untrack(() => country),
    preferred: untrack(() => preferred),
    label: untrack(() => label),
    disabled: untrack(() => disabled),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setCountry(country))
  $effect(() => controller.setPreferred(preferred))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setDisabled(disabled))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'phone-input', controller: controller, agent: {'actions':{'pick':'Choose the country: pass its two-letter code.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="phone-input" role="group" data-us="" bind:this={root} aria-label={view.label} data-valid={view.valid ? '' : undefined} data-disabled={view.disabled ? '' : undefined} class={className}>
  <Popover open={view.open} onOpenChange={($value: any) => controller.setOpen($value)}>
    <PopoverTrigger data-part="phone-input-country" aria-label={view.countryLabel} disabled={view.disabled}>
      <span data-slot="phone-input-flag" aria-hidden="true">{view.flag}</span>
      <span data-slot="phone-input-dial" aria-hidden="true">{view.dial}</span>
      <i data-slot="phone-input-arrow" aria-hidden="true"></i>
    </PopoverTrigger>
    <PopoverContent data-part="phone-input-picker" aria-label="Country" data-us="" side="bottom" align="start">
      <input data-slot="phone-input-search" type="search" placeholder="Search a country or code" autocomplete="off" role="combobox" aria-label="Search a country or code" aria-expanded="true" aria-controls="phone-input-countries" aria-autocomplete="list" aria-activedescendant={view.activeId} />
      <div data-slot="phone-input-list" id="phone-input-countries" role="listbox" aria-label="Countries">
        {#each view.options as c (c.id)}
          <div data-slot="phone-input-option" role="option" id={c.dom} aria-selected={c.on ? 'true' : 'false'} data-active={c.active ? '' : undefined} onclick={() => controller.pick(c.id)}>
            <span aria-hidden="true">{c.flag}</span>
            <b>{c.name}</b>
            <small>{c.dial}</small>
          </div>
        {/each}
      </div>
      {#if view.none}
        <p data-slot="phone-input-empty">No country matches.</p>
      {/if}
    </PopoverContent>
  </Popover>
  <input data-slot="phone-input-field" type="tel" autocomplete="tel-national" placeholder={view.hint} aria-label={view.label} disabled={view.disabled} />
  <span data-slot="phone-input-done" aria-hidden="true"></span>
</div>
