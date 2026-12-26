<script lang="ts">
  // Generated from registry/case-study/case-study.spec.mjs: edit the spec, then run `pnpm generate`.
  // A customer story: the quote and who said it beside the results, as figures that count up when the section scrolls in.
  import { onMount, untrack } from 'svelte'
  import { createCaseStudy, type CaseMetric } from '@uispace/core/blocks/case-study'

  let { company, quote, author, byline, metrics, hue, link, onread, class: className }: {
    company: string
    quote: string
    author: string
    byline?: string
    metrics: CaseMetric[]
    hue?: number
    link?: string
    onread?: (event: Record<string, never>) => void
    class?: string
  } = $props()

  const controller = createCaseStudy({
    company: untrack(() => company),
    quote: untrack(() => quote),
    author: untrack(() => author),
    byline: untrack(() => byline),
    metrics: untrack(() => metrics),
    hue: untrack(() => hue),
    link: untrack(() => link),
    onRead: (event) => onread?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setCompany(company))
  $effect(() => controller.setQuote(quote))
  $effect(() => controller.setAuthor(author))
  $effect(() => controller.setByline(byline))
  $effect(() => controller.setMetrics(metrics))
  $effect(() => controller.setHue(hue))
  $effect(() => controller.setLink(link))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'case-study', controller: controller, agent: {'actions':{'read':'Open the full story.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="case-study" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className} style:--hue={view.hue}>
  <div data-slot="case-study-card">
    <div data-slot="case-study-quote">
      <p data-slot="case-study-company"><i aria-hidden="true">{view.mark}</i>{view.company}</p>
      <blockquote><p>{view.quote}</p></blockquote>
      <div data-slot="case-study-author">
        <span aria-hidden="true">{view.initials}</span>
        <b>{view.author}</b>
        <small>{view.byline}</small>
      </div>
      <button type="button" data-slot="case-study-link" onclick={() => controller.read()}>{view.link}<i aria-hidden="true">→</i></button>
    </div>
    <dl data-slot="case-study-metrics">
      {#each view.metrics as m (m.id)}
        <div data-slot="case-study-metric" style:--i={m.i} style:--n={m.n}>
          <dt>{m.label}</dt>
          <dd>
            <span aria-hidden="true">{m.prefix}<b></b>{m.suffix}</span>
            <span data-slot="sr-only">{m.spoken}</span>
          </dd>
        </div>
      {/each}
    </dl>
  </div>
</section>
