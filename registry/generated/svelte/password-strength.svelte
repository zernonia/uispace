<script lang="ts">
  // Generated from registry/password-strength/password-strength.spec.mjs: edit the spec, then run `pnpm generate`.
  // A new-password field scored as it is typed: a four-part meter fills and changes colour, and each rule ticks off once met.
  import { onMount, untrack } from 'svelte'
  import { createPasswordStrength } from '@uispace/core/password-strength'

  let { label, minLength, onscore, class: className }: {
    label?: string
    minLength?: number
    onscore?: (event: { score: number; strong: boolean; value: string }) => void
    class?: string
  } = $props()

  const controller = createPasswordStrength({
    label: untrack(() => label),
    minLength: untrack(() => minLength),
    onScore: (event) => onscore?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLabel(label))
  $effect(() => controller.setMinLength(minLength))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'password-strength', controller: controller, agent: {'actions':{'reveal':'Show or hide the password.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="password-strength" data-us="" bind:this={root} data-score={view.score} class={className}>
  <label data-slot="password-strength-label">
    {view.label}
    <span data-slot="password-strength-field">
      <input data-slot="password-strength-input" autocomplete="new-password" type={view.type} />
      <button type="button" data-slot="password-strength-reveal" aria-label={view.toggle} aria-pressed={view.shown ? 'true' : 'false'} onclick={() => controller.reveal()}></button>
    </span>
  </label>
  <div data-slot="password-strength-meter" aria-hidden="true">
    {#each view.segments as s (s.id)}
      <i data-on={s.on ? '' : undefined}></i>
    {/each}
  </div>
  <p data-slot="password-strength-word" aria-live="polite">{view.word}</p>
  <ul data-slot="password-strength-rules">
    {#each view.rules as r (r.id)}
      <li data-met={r.met ? '' : undefined} style:--i={r.i}>{r.text}</li>
    {/each}
  </ul>
</div>
