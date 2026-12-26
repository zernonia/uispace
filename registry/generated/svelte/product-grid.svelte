<script lang="ts">
  // Generated from registry/product-grid/product-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // A shop grid with category chips and a sort; cards lift with a quick-add sliding up and a heart to save, and settle into place when sorted.
  import { onMount, untrack } from 'svelte'
  import { createProductGrid, type ShopItem } from '@uispace/core/blocks/product-grid'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { heading, subheading, items, currency, onadd, class: className }: {
    heading: string
    subheading?: string
    items: ShopItem[]
    currency?: string
    onadd?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createProductGrid({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    items: untrack(() => items),
    currency: untrack(() => currency),
    onAdd: (event) => onadd?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-grid', controller: controller, agent: {'actions':{'cat':'Show one category: pass its id.','sort':'Sort by \'featured\', \'low\' (price, low to high) or \'high\'.','save':'Save a product, or take it off the saved list: pass its id.','add':'Add a product to the cart: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="product-grid" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="product-grid-head">
    <div><h2>{view.heading}</h2><p>{view.subheading}</p></div>
    <RadioGroup data-part="product-grid-sort" data-variant="chips" aria-label="Sort" value={view.sortPick} onValueChange={($value: any) => controller.sort($value)}>
      {#each view.sorts as s (s.id)}
        <Radio value={s.id}>{s.label}</Radio>
      {/each}
    </RadioGroup>
  </header>
  <div data-slot="product-grid-bar">
    <RadioGroup data-part="product-grid-cats" data-variant="chips" aria-label="Category" value={view.catPick} onValueChange={($value: any) => controller.cat($value)}>
      {#each view.cats as c (c.id)}
        <Radio value={c.id}>{c.label}</Radio>
      {/each}
    </RadioGroup>
    <small aria-live="polite">{view.count}</small>
  </div>
  <ul data-slot="product-grid-list">
    {#each view.items as x (x.key)}
      <li data-slot="product-grid-card" style:--i={x.i} style:--hue={x.hue}>
        <div data-slot="product-grid-media">
          {#if x.image}
            <img data-slot="product-grid-image" alt="" draggable="false" decoding="async" src={x.image} />
          {/if}
          <i aria-hidden="true"></i>
          {#if x.badge}
            <span data-slot="product-grid-badge">{x.badge}</span>
          {/if}
          <button type="button" data-slot="product-grid-save" aria-pressed={x.saved ? 'true' : 'false'} aria-label={x.saveLabel} onclick={() => controller.save(x.id)}></button>
          <button type="button" data-slot="product-grid-add" data-added={x.added ? '' : undefined} onclick={() => controller.add(x.id)}>{x.addLabel}</button>
        </div>
        <div data-slot="product-grid-body">
          <span>
            <b>{x.name}</b>
            <small>
              {x.category}
              {#if x.stars}
                <span> · {x.stars}</span>
              {/if}
            </small>
          </span>
          <b>{x.money}</b>
        </div>
      </li>
    {/each}
  </ul>
</section>
