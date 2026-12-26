<script lang="ts">
  // Generated from registry/mention-input/mention-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // A message box that knows @people and /commands: a list opens at the caret, and what you pick becomes a chip inside the text.
  import { onMount, untrack } from 'svelte'
  import { createMentionInput, type MentionTrigger, type Mention } from '@uispace/core/mention-input'

  let { triggers, value, placeholder, label, onvaluechange, class: className }: {
    triggers: MentionTrigger[]
    value?: string
    placeholder?: string
    label?: string
    onvaluechange?: (event: { value: string; mentions: Mention[] }) => void
    class?: string
  } = $props()

  const controller = createMentionInput({
    triggers: untrack(() => triggers),
    value: untrack(() => value),
    placeholder: untrack(() => placeholder),
    label: untrack(() => label),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTriggers(triggers))
  $effect(() => controller.setValue(value))
  $effect(() => controller.setPlaceholder(placeholder))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'mention-input', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="mention-input" data-us="" bind:this={root} class={className}>
  {#if view.empty}
    <span data-slot="mention-input-hint" aria-hidden="true">{view.placeholder}</span>
  {/if}
  <div data-slot="mention-input-field" role="textbox" tabindex="0" aria-multiline="true" aria-autocomplete="list" aria-haspopup="listbox" aria-label={view.label} aria-placeholder={view.placeholder} aria-controls={view.open ? 'mention-input-options' : undefined} aria-activedescendant={view.activeId}></div>
  {#if view.open}
    <div data-slot="mention-input-list" popover="manual" id="mention-input-options" role="listbox" aria-label={view.listLabel} data-up={view.up ? '' : undefined} style:--x={view.x} style:--y={view.y}>
      {#each view.items as m (m.id)}
        <div data-slot="mention-input-option" role="option" id={m.dom} aria-selected={m.active ? 'true' : 'false'} data-active={m.active ? '' : undefined} onpointermove={() => controller.hover(m.i)} onclick={() => controller.pick(m.id)}>
          {#if m.image}
            <img alt="" width="28" height="28" decoding="async" src={m.image} />
          {/if}
          {#if m.icon}
            <i aria-hidden="true">{m.icon}</i>
          {/if}
          <span>
            <b>{m.label}</b>
            {#if m.hint}
              <small>{m.hint}</small>
            {/if}
          </span>
        </div>
      {/each}
    </div>
  {/if}
</div>
