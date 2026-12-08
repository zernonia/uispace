<script lang="ts">
  // Generated from registry/cookie-consent/cookie-consent.spec.mjs: edit the spec, then run `pnpm generate`.
  // A cookie notice: accept, reject, or open the choices and switch each kind on or off; once decided the card drops away.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCookieConsent, type CookieKind } from '@uiverse/core/blocks/cookie-consent'

  let { title, text, kinds, ondecide }: {
    title: string
    text: string
    kinds: CookieKind[]
    ondecide?: (event: { accepted: string[] }) => void
  } = $props()

  const controller = createCookieConsent({
    title: untrack(() => title),
    text: untrack(() => text),
    kinds: untrack(() => kinds),
    onDecide: (event) => ondecide?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setText(text))
  $effect(() => controller.setKinds(kinds))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="cookie-consent" data-block bind:this={root}>
  {#if !state.decided}
    <div data-slot="cookie-consent-card" role="region" aria-label={state.title} data-leaving={state.leaving ? '' : undefined} data-open={state.open ? '' : undefined}>
      <h2>{state.title}</h2>
      <p>{state.text}</p>
      <div data-slot="cookie-consent-choices">
        <div>
          {#each state.kinds as k (k.id)}
            <div data-slot="cookie-consent-kind">
              <span><strong>{k.label}</strong><span>{k.text}</span></span>
              <button type="button" role="switch" data-slot="cookie-consent-switch" aria-checked={k.on ? 'true' : 'false'} aria-disabled={k.required ? 'true' : undefined} aria-label={k.label} onclick={() => controller.flip(k.id)}><span aria-hidden="true"></span></button>
            </div>
          {/each}
        </div>
      </div>
      <div data-slot="cookie-consent-actions">
        <button type="button" data-slot="button" data-variant="ghost" aria-expanded={state.open ? 'true' : 'false'} onclick={() => controller.customize()}>{state.open ? 'Hide choices' : 'Customize'}</button>
        <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.rejectAll()}>Reject all</button>
        {#if state.open}
          <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.save()}>Save choices</button>
        {:else}
          <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.acceptAll()}>Accept all</button>
        {/if}
      </div>
    </div>
  {:else}
    <p data-slot="cookie-consent-saved" role="status">
      Your cookie choices are saved. 
      <button type="button" onclick={() => controller.reopen()}>Change them</button>
    </p>
  {/if}
</section>
