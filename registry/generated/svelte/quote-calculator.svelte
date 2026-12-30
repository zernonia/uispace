<script lang="ts">
  // Generated from registry/quote-calculator/quote-calculator.spec.mjs: edit the spec, then run `pnpm generate`.
  // A price people work out themselves: sliders, choices and extras, with the total rolling along and a bar that shows what it is made of.
  import { onMount, untrack } from 'svelte'
  import { createQuoteCalculator, type QuoteField, type QuoteResult } from '@uispace/core/blocks/quote-calculator'
  import NumberTicker from './number-ticker.svelte'
  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { heading, subheading, fields, base, baseLabel, currency, totalLabel, note, cta, onchange, onsend, class: className }: {
    heading?: string
    subheading?: string
    fields: QuoteField[]
    base?: number
    baseLabel?: string
    currency?: string
    totalLabel?: string
    note?: string
    cta?: string
    onchange?: (event: QuoteResult) => void
    onsend?: (event: QuoteResult) => void
    class?: string
  } = $props()

  const controller = createQuoteCalculator({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    fields: untrack(() => fields),
    base: untrack(() => base),
    baseLabel: untrack(() => baseLabel),
    currency: untrack(() => currency),
    totalLabel: untrack(() => totalLabel),
    note: untrack(() => note),
    cta: untrack(() => cta),
    onChange: (event) => onchange?.(event),
    onSend: (event) => onsend?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setFields(fields))
  $effect(() => controller.setBase(base))
  $effect(() => controller.setBaseLabel(baseLabel))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setTotalLabel(totalLabel))
  $effect(() => controller.setNote(note))
  $effect(() => controller.setCta(cta))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'quote-calculator', controller: controller, agent: {'actions':{'answer':'Answer one question: pass its id and a number, an option’s value, or true or false.','send':'Send the quote.'},'confirm':{'send':'Send this quote request.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="quote-calculator" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="quote-calculator-card">
    <div data-slot="quote-calculator-form">
      {#each view.fields as f (f.id)}
        <div data-slot="quote-calculator-field" style:--c={f.color}>
          {#if f.range}
            <div data-slot="quote-calculator-slide">
              <p><b>{f.label}</b><output>{f.said}</output></p>
              <input type="range" data-slot="quote-calculator-range" data-id={f.id} min={f.min} max={f.max} step={f.step} value={f.number} aria-label={f.label} aria-valuetext={f.said} style:--fill={f.fill} />
            </div>
          {/if}
          {#if f.choice}
            <div data-slot="quote-calculator-choice">
              <p><b>{f.label}</b></p>
              <RadioGroup data-part="quote-calculator-options" data-variant="tiles" aria-label={f.label} value={f.pick} onValueChange={($value: any) => controller.answer(f.id, $value)}>
                {#each f.options as o (o.value)}
                  <Radio value={o.value}>
                    <b>{o.label}</b>
                    <small>{o.note}</small>
                    <span>{o.price}</span>
                  </Radio>
                {/each}
              </RadioGroup>
            </div>
          {/if}
          {#if f.extra}
            <button type="button" data-slot="quote-calculator-extra" role="switch" aria-checked={f.on ? 'true' : 'false'} onclick={() => controller.flip(f.id)}>
              <span><b>{f.label}</b><small>{f.note}</small></span>
              <em>{f.price}</em>
              <i aria-hidden="true"></i>
            </button>
          {/if}
        </div>
      {/each}
    </div>
    <aside data-slot="quote-calculator-sum">
      <small>{view.totalLabel}</small>
      <p data-slot="quote-calculator-total"><NumberTicker value={view.total} format={view.format} /></p>
      <div data-slot="quote-calculator-bar" aria-hidden="true">
        {#each view.parts as p (p.id)}
          <i style:--c={p.color} style:--w={p.share}></i>
        {/each}
      </div>
      <ul data-slot="quote-calculator-lines">
        {#each view.lines as l (l.id)}
          <li style:--c={l.color}>
            <i aria-hidden="true"></i>
            <span>{l.label}</span>
            <b>{l.money}</b>
          </li>
        {/each}
      </ul>
      <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Send this quote request." onclick={() => controller.send()}>{view.cta}</button>
      {#if view.note}
        <small data-slot="quote-calculator-note">{view.note}</small>
      {/if}
    </aside>
  </div>
</section>
