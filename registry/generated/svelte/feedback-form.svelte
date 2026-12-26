<script lang="ts">
  // Generated from registry/feedback-form/feedback-form.spec.mjs: edit the spec, then run `pnpm generate`.
  // A feedback form: five faces for how it felt, topics, a note and Send; it thanks you once sent.
  import { onMount, untrack } from 'svelte'
  import { createFeedbackForm, type ToggleOption } from '@uispace/core/blocks/feedback-form'
  import ToggleGroup from './toggle-group.svelte'
  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { heading, subheading, topics, onsend, class: className }: {
    heading?: string
    subheading?: string
    topics: ToggleOption[]
    onsend?: (event: { mood: number; topics: string[]; note: string }) => void
    class?: string
  } = $props()

  const controller = createFeedbackForm({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    topics: untrack(() => topics),
    onSend: (event) => onsend?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setTopics(topics))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'feedback-form', controller: controller, agent: {'actions':{'mood':'Choose how it felt by the face’s index, 0 (worst) to 4 (best).','topics':'Set the chosen topics: pass a list of their values.','send':'Send the feedback: pass the note text.','again':'Clear the form to send more feedback.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="feedback-form" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="feedback-form-card">
    {#if view.sent}
      <div data-slot="feedback-form-thanks" role="status">
        <b>Thank you!</b>
        <p>We read every note.</p>
        <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.again()}>Send another</button>
      </div>
    {:else}
      <form>
        <p data-slot="feedback-form-label">How was it? <small>{view.moodText}</small></p>
        <RadioGroup data-part="feedback-form-moods" data-variant="tiles" aria-label="How was it?" value={view.moodPick} onValueChange={($value: any) => controller.mood($value)}>
          {#each view.moods as m (m.id)}
            <Radio aria-label={m.label} value={m.id}>{m.e}</Radio>
          {/each}
        </RadioGroup>
        <p data-slot="feedback-form-label">What about?</p>
        <ToggleGroup items={view.topics} value={view.picked} multiple={true} onvaluechange={($event) => controller.topics($event.value)} />
        <textarea data-slot="textarea" name="note" placeholder="Anything else? (optional)" aria-label="Note"></textarea>
        <button type="submit" data-slot="button" data-variant="solid" disabled={!view.canSend}>Send feedback</button>
      </form>
    {/if}
  </div>
</section>
