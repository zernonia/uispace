<script lang="ts">
  // Generated from registry/contact-split/contact-split.spec.mjs: edit the spec, then run `pnpm generate`.
  // Contact in two halves: ways to reach the team over a map with a bouncing pin, and a form with topic chips that turns into a thank-you once sent.
  import { onMount, untrack } from 'svelte'
  import { createContactSplit, type ContactWay } from '@uispace/core/blocks/contact-split'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { heading, subheading, ways, topics, city, onsend, class: className }: {
    heading: string
    subheading?: string
    ways: ContactWay[]
    topics?: string[]
    city?: string
    onsend?: (event: { topic: string; name: string; email: string; message: string }) => void
    class?: string
  } = $props()

  const controller = createContactSplit({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    ways: untrack(() => ways),
    topics: untrack(() => topics),
    city: untrack(() => city),
    onSend: (event) => onsend?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setWays(ways))
  $effect(() => controller.setTopics(topics))
  $effect(() => controller.setCity(city))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'contact-split', controller: controller, agent: {'actions':{'topic':'Choose a topic chip: pass its text.','again':'Clear the form to send another message.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="contact-split" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="contact-split-card">
    <div data-slot="contact-split-info">
      <h2>{view.heading}</h2>
      <p>{view.subheading}</p>
      <dl>
        {#each view.ways as w (w.id)}
          <div data-way={w.id} style:--i={w.i}><dt>{w.label}</dt><dd>{w.value}</dd></div>
        {/each}
      </dl>
      <div data-slot="contact-split-map" aria-hidden="true">
        <i></i>
        {#if view.city}
          <span>{view.city}</span>
        {/if}
      </div>
    </div>
    <div data-slot="contact-split-side">
      {#if !view.done}
        <form data-slot="contact-split-form" novalidate>
          <RadioGroup data-part="contact-split-topics" data-variant="chips" aria-label="Topic" value={view.topicPick} onValueChange={($value: any) => controller.topic($value)}>
            {#each view.topics as t (t.id)}
              <Radio value={t.id}>{t.t}</Radio>
            {/each}
          </RadioGroup>
          <label><span>Name</span><input name="name" autocomplete="name" /></label>
          <label>
            <span>Email</span>
            <input name="email" type="email" autocomplete="email" />
          </label>
          <label><span>Message</span><textarea name="message"></textarea></label>
          <p data-slot="contact-split-error" aria-live="polite">{view.error}</p>
          <button type="submit" data-slot="button" data-variant="solid" disabled={view.busy}>
            {#if view.busy}
              <span>Sending…</span>
            {:else}
              <span>Send message</span>
            {/if}
          </button>
        </form>
      {:else}
        <div data-slot="contact-split-done" role="status">
          <span data-slot="contact-split-plane" aria-hidden="true"></span>
          <h3>Thanks, {view.name}!</h3>
          <p>We usually reply within a working day.</p>
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" onclick={() => controller.again()}>Send another</button>
        </div>
      {/if}
    </div>
  </div>
</section>
