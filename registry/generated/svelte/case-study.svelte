<script lang="ts">
  // Generated from registry/case-study/case-study.spec.mjs: edit the spec, then run `pnpm generate`.
  // A customer story: the quote and who said it beside the results, as figures that count up when the section scrolls in.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCaseStudy, type CaseMetric } from '@uiverse/core/blocks/case-study'

  let { company, quote, author, byline, metrics, hue, link, onread }: {
    company: string
    quote: string
    author: string
    byline?: string
    metrics: CaseMetric[]
    hue?: number
    link?: string
    onread?: (event: Record<string, never>) => void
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
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setCompany(company))
  $effect(() => controller.setQuote(quote))
  $effect(() => controller.setAuthor(author))
  $effect(() => controller.setByline(byline))
  $effect(() => controller.setMetrics(metrics))
  $effect(() => controller.setHue(hue))
  $effect(() => controller.setLink(link))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="case-study" data-block bind:this={root} data-visible={state.visible ? '' : undefined} style:--hue={state.hue}>
  <div data-slot="case-study-card">
    <figure data-slot="case-study-quote">
      <p data-slot="case-study-company"><i aria-hidden="true">{state.mark}</i>{state.company}</p>
      <blockquote><p>{state.quote}</p></blockquote>
      <figcaption>
        <span aria-hidden="true">{state.initials}</span>
        <b>{state.author}</b>
        <small>{state.byline}</small>
      </figcaption>
      <button type="button" data-slot="case-study-link" onclick={() => controller.read()}>{state.link}<i aria-hidden="true">→</i></button>
    </figure>
    <dl data-slot="case-study-metrics">
      {#each state.metrics as m (m.id)}
        <div data-slot="case-study-metric" style:--i={m.i} style:--n={m.n}>
          <dt>{m.label}</dt>
          <dd aria-label={m.spoken}><span aria-hidden="true">{m.prefix}<b></b>{m.suffix}</span></dd>
        </div>
      {/each}
    </dl>
  </div>
</section>
