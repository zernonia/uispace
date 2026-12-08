<script lang="ts">
  // Generated from registry/cta-email/cta-email.spec.mjs: edit the spec, then run `pnpm generate`.
  // A call to action with an email field that checks the address, shakes when it is wrong and turns into a thank-you with a drawn check.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCtaEmail } from '@uiverse/core/blocks/cta-email'

  let { title, subtitle, placeholder, button, onsubscribe }: {
    title: string
    subtitle?: string
    placeholder?: string
    button?: string
    onsubscribe?: (event: { email: string }) => void
  } = $props()

  const controller = createCtaEmail({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    placeholder: untrack(() => placeholder),
    button: untrack(() => button),
    onSubscribe: (event) => onsubscribe?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setPlaceholder(placeholder))
  $effect(() => controller.setButton(button))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="cta-email" data-block bind:this={root} data-done={state.done ? '' : undefined}>
  <div data-slot="cta-email-panel">
    <h2>{state.title}</h2>
    <p>{state.subtitle}</p>
    {#if !state.done}
      <form data-slot="cta-email-form" novalidate>
        <input data-slot="cta-email-input" type="email" name="email" autocomplete="email" aria-label="Email address" placeholder={state.placeholder} aria-invalid={state.error ? 'true' : undefined} />
        <button type="submit" data-slot="button" data-variant="solid">{state.button}</button>
      </form>
    {:else}
      <p data-slot="cta-email-done" role="status">
        <span data-slot="cta-email-check" aria-hidden="true"></span>
        You’re on the list. We sent a confirmation to 
        <b>{state.email}</b>
        .
      </p>
    {/if}
    <p data-slot="cta-email-error" aria-live="polite">{state.error}</p>
  </div>
</section>
