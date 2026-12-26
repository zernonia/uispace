<script lang="ts">
  // Generated from registry/ai-research/ai-research.spec.mjs: edit the spec, then run `pnpm generate`.
  // Research with an assistant: ask, watch the reasoning stream, then read the answer and its sources.
  import { onMount, untrack } from 'svelte'
  import { createAiResearch, type Source, type PromptModel } from '@uispace/core/blocks/ai-research'
  import PromptInput from './prompt-input.svelte'
  import Reasoning from './reasoning.svelte'
  import Sources from './sources.svelte'

  let { heading, subheading, thought, answer, sources, placeholder, models, onask, class: className }: {
    heading?: string
    subheading?: string
    thought: string
    answer: string
    sources: Source[]
    placeholder?: string
    models?: PromptModel[]
    onask?: (event: { text: string }) => void
    class?: string
  } = $props()

  const controller = createAiResearch({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    thought: untrack(() => thought),
    answer: untrack(() => answer),
    sources: untrack(() => sources),
    placeholder: untrack(() => placeholder),
    models: untrack(() => models),
    onAsk: (event) => onask?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setThought(thought))
  $effect(() => controller.setAnswer(answer))
  $effect(() => controller.setSources(sources))
  $effect(() => controller.setPlaceholder(placeholder))
  $effect(() => controller.setModels(models))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ai-research', controller: controller, agent: {'actions':{'ask':'Ask a research question: pass the text. The reasoning streams, then the answer and its sources.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="ai-research" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="ai-research-body">
    <PromptInput placeholder={view.placeholder} loading={view.streaming} models={view.models} onsend={($event) => controller.ask($event.text)} />
    {#if view.asked}
      <div data-slot="ai-research-run">
        <p data-slot="ai-research-question">{view.question}</p>
        <Reasoning text={view.thought} streaming={view.streaming} />
        {#if view.done}
          <div data-slot="ai-research-answer" aria-live="polite"><p>{view.answer}</p><Sources items={view.sources} /></div>
        {/if}
      </div>
    {/if}
  </div>
</section>
