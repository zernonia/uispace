<script lang="ts">
  // Generated from registry/contact-form/contact-form.spec.mjs: edit the spec, then run `pnpm generate`.
  // Contact details beside a form that checks each field on submit, shows what to fix, and thanks the sender when it is sent.
  import { onMount, untrack } from 'svelte'
  import { createContactForm, type ContactDetail } from '@uispace/core/blocks/contact-form'

  let { title, subtitle, details, onsend, class: className }: {
    title: string
    subtitle?: string
    details?: ContactDetail[]
    onsend?: (event: { name: string; email: string; message: string }) => void
    class?: string
  } = $props()

  const controller = createContactForm({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    details: untrack(() => details),
    onSend: (event) => onsend?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setDetails(details))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'contact-form', controller: controller, agent: {'actions':{'reset':'Clear the form to send another message.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="contact-form" data-block="" data-us="" bind:this={root} class={className}>
  <div data-slot="contact-form-layout">
    <div data-slot="contact-form-info">
      <h2>{view.title}</h2>
      <p>{view.subtitle}</p>
      <dl>
        {#each view.details as d (d.id)}
          <div><dt>{d.label}</dt><dd>{d.value}</dd></div>
        {/each}
      </dl>
    </div>
    {#if !view.sent}
      <form data-slot="contact-form-form" novalidate>
        <label data-slot="contact-form-field">
          <span>Name</span>
          <input name="name" autocomplete="name" data-slot="input" aria-invalid={view.errors.name ? 'true' : undefined} />
          <small>{view.errors.name}</small>
        </label>
        <label data-slot="contact-form-field">
          <span>Email</span>
          <input name="email" type="email" autocomplete="email" data-slot="input" aria-invalid={view.errors.email ? 'true' : undefined} />
          <small>{view.errors.email}</small>
        </label>
        <label data-slot="contact-form-field">
          <span>Message</span>
          <textarea name="message" data-slot="textarea" aria-invalid={view.errors.message ? 'true' : undefined}></textarea>
          <small>{view.errors.message}</small>
        </label>
        <button type="submit" data-slot="button" data-variant="solid" disabled={view.sending}>{view.sending ? 'Sending…' : 'Send message'}</button>
      </form>
    {:else}
      <div data-slot="contact-form-sent" role="status">
        <span data-slot="cta-email-check" aria-hidden="true"></span>
        <b>Message sent</b>
        <p>Thanks for writing. We reply within one working day.</p>
        <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.reset()}>Send another</button>
      </div>
    {/if}
  </div>
</section>
