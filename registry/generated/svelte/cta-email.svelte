<script lang="ts">
  // Generated from registry/cta-email/cta-email.spec.mjs: edit the spec, then run `pnpm generate`.
  // A call to action with an email field that checks the address, shakes when it is wrong and turns into a thank-you with a drawn check.
  import { onMount, untrack } from 'svelte'
  import { createCtaEmail } from '@uispace/core/blocks/cta-email'

  let { title, subtitle, placeholder, button, onsubscribe, class: className }: {
    title: string
    subtitle?: string
    placeholder?: string
    button?: string
    onsubscribe?: (event: { email: string }) => void
    class?: string
  } = $props()

  const controller = createCtaEmail({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    placeholder: untrack(() => placeholder),
    button: untrack(() => button),
    onSubscribe: (event) => onsubscribe?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setPlaceholder(placeholder))
  $effect(() => controller.setButton(button))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-email', controller: controller, agent: {'actions':{'reset':'Clear the form to enter another address.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="cta-email" data-block="" data-us="" bind:this={root} data-done={view.done ? '' : undefined} class={className}>
  <div data-slot="cta-email-panel">
    <h2>{view.title}</h2>
    <p>{view.subtitle}</p>
    {#if !view.done}
      <form data-slot="cta-email-form" novalidate>
        <input data-slot="cta-email-input" type="email" name="email" autocomplete="email" aria-label="Email address" placeholder={view.placeholder} aria-invalid={view.error ? 'true' : undefined} />
        <button type="submit" data-slot="button" data-variant="solid">{view.button}</button>
      </form>
    {:else}
      <p data-slot="cta-email-done" role="status">
        <span data-slot="cta-email-check" aria-hidden="true"></span>
        You’re on the list. We sent a confirmation to 
        <b>{view.email}</b>
        .
      </p>
    {/if}
    <p data-slot="cta-email-error" aria-live="polite">{view.error}</p>
  </div>
</section>
