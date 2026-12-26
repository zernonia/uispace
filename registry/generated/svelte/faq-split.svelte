<script lang="ts">
  // Generated from registry/faq-split/faq-split.spec.mjs: edit the spec, then run `pnpm generate`.
  // A heading on one side and questions on the other; one answer opens at a time, its height easing open.
  import { onMount, untrack } from 'svelte'
  import { createFaqSplit, type Faq } from '@uispace/core/blocks/faq-split'

  let { title, subtitle, items, open, class: className }: {
    title: string
    subtitle?: string
    items: Faq[]
    open?: string
    class?: string
  } = $props()

  const controller = createFaqSplit({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
    open: untrack(() => open),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setOpen(open))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'faq-split', controller: controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="faq-split" data-block="" data-us="" bind:this={root} class={className}>
  <div data-slot="faq-split-layout">
    <header data-slot="faq-split-head"><h2>{view.title}</h2><p>{view.subtitle}</p></header>
    <div data-slot="faq-split-list">
      {#each view.rows as f (f.id)}
        <div data-slot="faq-split-item" data-open={f.open ? '' : undefined}>
          <h3>
            <button type="button" data-slot="faq-split-question" aria-expanded={f.open ? 'true' : 'false'} onclick={() => controller.toggle(f.id)}><span>{f.question}</span><i aria-hidden="true"></i></button>
          </h3>
          <div data-slot="faq-split-answer"><div><p>{f.answer}</p></div></div>
        </div>
      {/each}
    </div>
  </div>
</section>
