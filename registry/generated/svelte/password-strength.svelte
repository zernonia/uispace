<script lang="ts">
  // Generated from registry/password-strength/password-strength.spec.mjs: edit the spec, then run `pnpm generate`.
  // A new-password field scored as it is typed: a four-part meter fills and changes colour, and each rule ticks off once met.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPasswordStrength } from '@uiverse/core/password-strength'

  let { label, minLength, onchange }: {
    label?: string
    minLength?: number
    onchange?: (event: { score: number; strong: boolean }) => void
  } = $props()

  const controller = createPasswordStrength({
    label: untrack(() => label),
    minLength: untrack(() => minLength),
    onChange: (event) => onchange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLabel(label))
  $effect(() => controller.setMinLength(minLength))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="password-strength" bind:this={root} data-score={state.score}>
  <label data-slot="password-strength-label">
    {state.label}
    <span data-slot="password-strength-field">
      <input data-slot="password-strength-input" autocomplete="new-password" type={state.type} />
      <button type="button" data-slot="password-strength-reveal" aria-label={state.toggle} aria-pressed={state.shown ? 'true' : 'false'} onclick={() => controller.reveal()}></button>
    </span>
  </label>
  <div data-slot="password-strength-meter" aria-hidden="true">
    {#each state.segments as s (s.id)}
      <i data-on={s.on ? '' : undefined}></i>
    {/each}
  </div>
  <p data-slot="password-strength-word" aria-live="polite">{state.word}</p>
  <ul data-slot="password-strength-rules">
    {#each state.rules as r (r.id)}
      <li data-met={r.met ? '' : undefined} style:--i={r.i}>{r.text}</li>
    {/each}
  </ul>
</div>
