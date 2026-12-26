<script lang="ts">
  // Generated from registry/faq-search/faq-search.spec.mjs: edit the spec, then run `pnpm generate`.
  // Questions with a search field: typing filters them and marks the words that matched; answers ease open and shut.
  import { onMount, untrack } from 'svelte'
  import { createFaqSearch, type FaqEntry } from '@uispace/core/blocks/faq-search'

  let { title, subtitle, items, placeholder, class: className }: {
    title: string
    subtitle?: string
    items: FaqEntry[]
    placeholder?: string
    class?: string
  } = $props()

  const controller = createFaqSearch({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
    placeholder: untrack(() => placeholder),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setPlaceholder(placeholder))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'faq-search', controller: controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.','clear':'Clear the search.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="faq-search" data-block="" data-us="" bind:this={root} class={className}>
  <header data-slot="block-head"><h2>{view.title}</h2><p>{view.subtitle}</p></header>
  <div data-slot="faq-search-body">
    <div data-slot="faq-search-field">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="7"></circle>
        <path d="m20 20-3.5-3.5"></path>
      </svg>
      <input type="search" data-slot="faq-search-input" aria-label="Search questions" autocomplete="off" placeholder={view.placeholder} />
      {#if view.query}
        <button type="button" data-slot="faq-search-clear" aria-label="Clear search" onclick={() => controller.clear()}>×</button>
      {/if}
    </div>
    <p data-slot="faq-search-count" role="status">{view.count}</p>
    <div data-slot="faq-search-list">
      {#each view.rows as f (f.id)}
        <div data-slot="faq-search-item" data-open={f.open ? '' : undefined} style:--i={f.index}>
          <h3>
            <button type="button" data-slot="faq-search-question" aria-expanded={f.open ? 'true' : 'false'} onclick={() => controller.toggle(f.id)}>
              <span>
                {#each f.question as p (p.id)}
                  <span data-hit={p.hit ? '' : undefined}>{p.text}</span>
                {/each}
              </span>
              <i aria-hidden="true"></i>
            </button>
          </h3>
          <div data-slot="faq-search-answer">
            <div>
              <p>
                {#each f.answer as p (p.id)}
                  <span data-hit={p.hit ? '' : undefined}>{p.text}</span>
                {/each}
              </p>
            </div>
          </div>
        </div>
      {/each}
    </div>
    {#if view.empty}
      <div data-slot="faq-search-empty">
        <p>No questions match “{view.query}”.</p>
        <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.clear()}>Clear search</button>
      </div>
    {/if}
  </div>
</section>
