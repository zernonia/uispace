<script lang="ts">
  // Generated from registry/not-found/not-found.spec.mjs: edit the spec, then run `pnpm generate`.
  // A 404 page with big digits that lean toward the pointer, a search field and a few places to go instead.
  import { onMount, untrack } from 'svelte'
  import { createNotFound, type PageLink } from '@uispace/core/blocks/not-found'

  let { code, title, subtitle, links, placeholder, onfind, onnavigate, class: className }: {
    code?: string
    title: string
    subtitle?: string
    links?: PageLink[]
    placeholder?: string
    onfind?: (event: { query: string }) => void
    onnavigate?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createNotFound({
    code: untrack(() => code),
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    links: untrack(() => links),
    placeholder: untrack(() => placeholder),
    onFind: (event) => onfind?.(event),
    onNavigate: (event) => onnavigate?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setCode(code))
  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setLinks(links))
  $effect(() => controller.setPlaceholder(placeholder))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'not-found', controller: controller, agent: {'actions':{'navigate':'Go to one of the suggested places: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="not-found" data-block="" data-us="" bind:this={root} class={className}>
  <div data-slot="not-found-layout">
    <p data-slot="not-found-code">
      <span data-slot="sr-only">{'Error ' + view.code}</span>
      {#each view.digits as d (d.id)}
        <span data-slot="not-found-digit" aria-hidden="true" style:--i={d.index}>{d.d}</span>
      {/each}
    </p>
    <h1>{view.title}</h1>
    <p data-slot="not-found-subtitle">{view.subtitle}</p>
    <form data-slot="not-found-search" role="search">
      <input type="search" name="q" aria-label="Search the site" placeholder={view.placeholder} />
      <button type="submit" data-slot="button" data-variant="solid">Search</button>
    </form>
    {#if view.links.length}
      <ul data-slot="not-found-links">
        {#each view.links as l (l.id)}
          <li>
            <button type="button" data-slot="not-found-link" onclick={() => controller.navigate(l.id)}><strong>{l.label}</strong><span>{l.text}</span></button>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</section>
