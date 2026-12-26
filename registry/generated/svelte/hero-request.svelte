<script lang="ts">
  // Generated from registry/hero-request/hero-request.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero with a request to try: real code beside the promise, a choice of who it goes to, and each step of the delivery landing one by one until the message arrives on a phone.
  import { onMount, untrack } from 'svelte'
  import { createHeroRequest, type RequestSample, type RequestCase } from '@uispace/core/blocks/hero-request'

  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'
  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { heading, subheading, primary, secondary, note, samples, cases, sender, message, button, onaction, onsend, class: className }: {
    heading: string
    subheading?: string
    primary?: string
    secondary?: string
    note?: string
    samples: RequestSample[]
    cases: RequestCase[]
    sender?: string
    message?: string
    button?: string
    onaction?: (event: { action: 'primary' | 'secondary' }) => void
    onsend?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createHeroRequest({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    note: untrack(() => note),
    samples: untrack(() => samples),
    cases: untrack(() => cases),
    sender: untrack(() => sender),
    message: untrack(() => message),
    button: untrack(() => button),
    onAction: (event) => onaction?.(event),
    onSend: (event) => onsend?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setSecondary(secondary))
  $effect(() => controller.setNote(note))
  $effect(() => controller.setSamples(samples))
  $effect(() => controller.setCases(cases))
  $effect(() => controller.setSender(sender))
  $effect(() => controller.setMessage(message))
  $effect(() => controller.setButton(button))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-request', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.','choose':'Choose who the message goes to and send it: pass the case’s id.','language':'Show the code in another language: pass the sample’s id.','dispatch':'Send the example request again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-request" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-request-layout">
    <div data-slot="hero-request-copy">
      <h1>{view.heading}</h1>
      {#if view.subheading}
        <p data-slot="hero-request-subheading">{view.subheading}</p>
      {/if}
      <div data-slot="hero-request-actions">
        <button type="button" data-slot="button" data-variant="solid" data-size="lg" onclick={() => controller.act('primary')}>{view.primary}</button>
        {#if view.secondary}
          <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onclick={() => controller.act('secondary')}>{view.secondary}</button>
        {/if}
      </div>
      {#if view.note}
        <p data-slot="hero-request-note">{view.note}</p>
      {/if}
    </div>
    <div data-slot="hero-request-panel">
      <div data-slot="hero-request-bar">
        <SegmentedControl data-part="hero-request-languages" aria-label="Language" value={view.sample} onValueChange={($value: any) => controller.language($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          {#each view.samples as s (s.id)}
            <SegmentedControlItem value={s.id}>{s.label}</SegmentedControlItem>
          {/each}
        </SegmentedControl>
      </div>
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <pre data-slot="hero-request-code" tabindex="0" aria-label="The request">
        <code>
          {#each view.lines as l (l.id)}
            <span data-slot="hero-request-line">
              {#each l.tokens as t (t.id)}
                <span data-kind={t.kind}>{t.text}</span>
              {/each}
            </span>
          {/each}
        </code>
      </pre>
      <div data-slot="hero-request-try">
        <RadioGroup data-variant="chips" data-part="hero-request-cases" aria-label="Send it to" value={view.pick} onValueChange={($value: any) => controller.choose($value)}>
          {#each view.cases as c (c.id)}
            <Radio value={c.id}>{c.label}</Radio>
          {/each}
        </RadioGroup>
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={view.running} onclick={() => controller.dispatch()}>{view.sendLabel}</button>
      </div>
      <div data-slot="hero-request-result">
        <ol data-slot="hero-request-steps">
          {#each view.steps as x (x.id)}
            <li data-state={x.state} data-shown={x.shown ? '' : undefined}>
              <i aria-hidden="true">
                {#if x.state === 'ok'}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                {:else}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path></svg>
                {/if}
              </i>
              <span><b>{x.label}</b><small>{x.text}</small></span>
              {#if x.time}
                <time>{x.time}</time>
              {/if}
            </li>
          {/each}
        </ol>
        <div data-slot="hero-request-phone" aria-hidden="true" data-arrived={view.arrived ? '' : undefined}>
          <div data-slot="hero-request-message">
            <p><b>{view.sender}</b><small>{view.app}</small></p>
            <p>{view.message}</p>
          </div>
        </div>
      </div>
      <p data-slot="hero-request-status" role="status">{view.status}</p>
    </div>
  </div>
</section>
