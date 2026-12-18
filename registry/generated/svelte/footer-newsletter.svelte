<script lang="ts">
  // Generated from registry/footer-newsletter/footer-newsletter.spec.mjs: edit the spec, then run `pnpm generate`.
  // A footer led by a newsletter sign-up that shakes on a bad address and thanks you on a good one, then link columns and a back-to-top button.
  import { onMount, untrack } from 'svelte'
  import { createFooterNewsletter, type FooterColumn } from '@uispace/core/blocks/footer-newsletter'

  let { brand, tagline, columns, note, onsubscribe, onnavigate, class: className }: {
    brand: string
    tagline?: string
    columns: FooterColumn[]
    note?: string
    onsubscribe?: (event: { email: string }) => void
    onnavigate?: (event: { label: string }) => void
    class?: string
  } = $props()

  const controller = createFooterNewsletter({
    brand: untrack(() => brand),
    tagline: untrack(() => tagline),
    columns: untrack(() => columns),
    note: untrack(() => note),
    onSubscribe: (event) => onsubscribe?.(event),
    onNavigate: (event) => onnavigate?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBrand(brand))
  $effect(() => controller.setTagline(tagline))
  $effect(() => controller.setColumns(columns))
  $effect(() => controller.setNote(note))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'footer-newsletter', controller: controller, agent: {'actions':{'navigate':'Follow a footer link: pass its label.','top':'Scroll back to the top of the page.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<footer data-slot="footer-newsletter" data-block="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="footer-newsletter-signup">
    <div>
      <h2>Get the monthly drop</h2>
      <p>
        New components, blocks and the stories behind them. One email a month.
      </p>
    </div>
    {#if !view.done}
      <form data-slot="footer-newsletter-form" novalidate>
        <input type="email" name="email" autocomplete="email" placeholder="you@company.com" aria-label="Email address" aria-invalid={view.error ? 'true' : undefined} />
        <button type="submit" data-slot="button" data-variant="solid">Subscribe</button>
        <small aria-live="polite">{view.error}</small>
      </form>
    {:else}
      <p data-slot="footer-newsletter-thanks" role="status">
        <i aria-hidden="true"></i>
        Thanks! Check your inbox to confirm.
      </p>
    {/if}
  </div>
  <div data-slot="footer-newsletter-links">
    <div data-slot="footer-newsletter-brand">
      <p><i aria-hidden="true">{view.mark}</i><b>{view.brand}</b></p>
      <p>{view.tagline}</p>
    </div>
    {#each view.columns as c (c.id)}
      <nav aria-label={c.title} style:--i={c.i}>
        <h3>{c.title}</h3>
        <ul>
          {#each c.links as l (l.id)}
            <li>
              <button type="button" onclick={() => controller.navigate(l.t)}>{l.t}</button>
            </li>
          {/each}
        </ul>
      </nav>
    {/each}
  </div>
  <div data-slot="footer-newsletter-bottom">
    <small>
      © 
      {view.year}

      {view.brand}
      {#if view.note}
        <span> · {view.note}</span>
      {/if}
    </small>
    <button type="button" data-slot="footer-newsletter-top" onclick={() => controller.top()}>Back to top<i aria-hidden="true"></i></button>
  </div>
</footer>
