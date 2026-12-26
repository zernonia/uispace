<script lang="ts">
  // Generated from registry/footer-columns/footer-columns.spec.mjs: edit the spec, then run `pnpm generate`.
  // A footer with the brand and a line about it, columns of links, and a bottom row with the legal line and social links.
  import { onMount, untrack } from 'svelte'
  import { createFooterColumns, type FooterColumn } from '@uispace/core/blocks/footer-columns'

  let { brand, tagline, columns, legal, social, class: className }: {
    brand: string
    tagline?: string
    columns: FooterColumn[]
    legal?: string
    social?: string[]
    class?: string
  } = $props()

  const controller = createFooterColumns({
    brand: untrack(() => brand),
    tagline: untrack(() => tagline),
    columns: untrack(() => columns),
    legal: untrack(() => legal),
    social: untrack(() => social),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBrand(brand))
  $effect(() => controller.setTagline(tagline))
  $effect(() => controller.setColumns(columns))
  $effect(() => controller.setLegal(legal))
  $effect(() => controller.setSocial(social))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'footer-columns', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<footer data-slot="footer-columns" data-block="" data-us="" bind:this={root} class={className}>
  <div data-slot="footer-columns-top">
    <div data-slot="footer-columns-brand">
      <b><i aria-hidden="true"></i>{view.brand}</b>
      <p>{view.tagline}</p>
    </div>
    {#each view.columns as c (c.id)}
      <nav data-slot="footer-columns-column" aria-label={c.title}>
        <h3>{c.title}</h3>
        <ul>
          {#each c.links as l (l)}
            <li>
              <a href={'#' + l.toLowerCase().replace(/\s+/g, '-')}>{l}</a>
            </li>
          {/each}
        </ul>
      </nav>
    {/each}
  </div>
  <div data-slot="footer-columns-bottom">
    <small>{view.legal}</small>
    <span data-slot="footer-columns-social">
      {#each view.social as n (n)}
        <a href={'#' + n.toLowerCase()} aria-label={n} data-icon={n.toLowerCase()}></a>
      {/each}
    </span>
  </div>
</footer>
