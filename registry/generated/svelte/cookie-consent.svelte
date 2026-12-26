<script lang="ts">
  // Generated from registry/cookie-consent/cookie-consent.spec.mjs: edit the spec, then run `pnpm generate`.
  // A cookie notice: accept, reject, or open the choices and switch each kind on or off; once decided the card drops away.
  import { onMount, untrack } from 'svelte'
  import { createCookieConsent, type CookieKind } from '@uispace/core/blocks/cookie-consent'

  let { title, text, kinds, ondecide, class: className }: {
    title: string
    text: string
    kinds: CookieKind[]
    ondecide?: (event: { accepted: string[] }) => void
    class?: string
  } = $props()

  const controller = createCookieConsent({
    title: untrack(() => title),
    text: untrack(() => text),
    kinds: untrack(() => kinds),
    onDecide: (event) => ondecide?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setText(text))
  $effect(() => controller.setKinds(kinds))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cookie-consent', controller: controller, agent: {'actions':{'customize':'Open the choices per kind of cookie.','flip':'Switch one kind of cookie on or off: pass its id.','acceptAll':'Accept every cookie.','rejectAll':'Reject every optional cookie.','save':'Save the choices as they are.','reopen':'Show the notice again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="cookie-consent" data-block="" data-us="" bind:this={root} class={className}>
  {#if !view.decided}
    <div data-slot="cookie-consent-card" role="region" aria-label={view.title} data-leaving={view.leaving ? '' : undefined} data-open={view.open ? '' : undefined}>
      <h2>{view.title}</h2>
      <p>{view.text}</p>
      <div data-slot="cookie-consent-choices">
        <div>
          {#each view.kinds as k (k.id)}
            <div data-slot="cookie-consent-kind">
              <span><strong>{k.label}</strong><span>{k.text}</span></span>
              <button type="button" role="switch" data-slot="cookie-consent-switch" aria-checked={k.on ? 'true' : 'false'} aria-disabled={k.required ? 'true' : undefined} aria-label={k.label} onclick={() => controller.flip(k.id)}><span aria-hidden="true"></span></button>
            </div>
          {/each}
        </div>
      </div>
      <div data-slot="cookie-consent-actions">
        <button type="button" data-slot="button" data-variant="ghost" aria-expanded={view.open ? 'true' : 'false'} onclick={() => controller.customize()}>{view.open ? 'Hide choices' : 'Customize'}</button>
        <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.rejectAll()}>Reject all</button>
        {#if view.open}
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
