<script lang="ts">
  // Generated from registry/hero-answer/hero-answer.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero for an assistant that shows its work: pick a question and the answer arrives sentence by sentence, each number opening the source and the line behind it.
  import { onMount, untrack } from 'svelte'
  import { createHeroAnswer, type AnswerQuestion } from '@uispace/core/blocks/hero-answer'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { heading, subheading, primary, secondary, note, questions, questionsLabel, sourcesLabel, onaction, onsource, class: className }: {
    heading: string
    subheading?: string
    primary?: string
    secondary?: string
    note?: string
    questions: AnswerQuestion[]
    questionsLabel?: string
    sourcesLabel?: string
    onaction?: (event: { action: 'primary' | 'secondary' }) => void
    onsource?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createHeroAnswer({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    note: untrack(() => note),
    questions: untrack(() => questions),
    questionsLabel: untrack(() => questionsLabel),
    sourcesLabel: untrack(() => sourcesLabel),
    onAction: (event) => onaction?.(event),
    onSource: (event) => onsource?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setSecondary(secondary))
  $effect(() => controller.setNote(note))
  $effect(() => controller.setQuestions(questions))
  $effect(() => controller.setQuestionsLabel(questionsLabel))
  $effect(() => controller.setSourcesLabel(sourcesLabel))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-answer', controller: controller, agent: {'actions':{'choose':'Ask one of the questions: pass its id.','cite':'Light up a source: pass its id.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-answer" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-answer-copy">
    <h1>{view.heading}</h1>
    {#if view.subheading}
      <p data-slot="hero-answer-subheading">{view.subheading}</p>
    {/if}
    <div data-slot="hero-answer-actions">
      <button type="button" data-slot="button" data-variant="solid" data-size="lg" onclick={() => controller.act('primary')}>{view.primary}</button>
      {#if view.secondary}
        <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onclick={() => controller.act('secondary')}>{view.secondary}</button>
      {/if}
    </div>
    {#if view.note}
      <p data-slot="hero-answer-note">{view.note}</p>
    {/if}
  </div>
  <div data-slot="hero-answer-panel">
    <RadioGroup data-variant="chips" data-part="hero-answer-questions" aria-label={view.questionsLabel} value={view.pick} onValueChange={($value: any) => controller.choose($value)}>
      {#each view.chips as c (c.id)}
        <Radio value={c.id}>{c.label}</Radio>
      {/each}
    </RadioGroup>
    <div data-slot="hero-answer-body">
      <div data-slot="hero-answer-text">
        <h2>{view.question}</h2>
        <p>
          {#each view.sentences as s (s.id)}
            <span data-slot="hero-answer-sentence" data-shown={s.shown ? '' : undefined} data-on={s.on ? '' : undefined}>
              {s.text}
              {#if s.n}
                <button type="button" data-slot="hero-answer-cite" data-source={s.source} aria-label={s.label} onclick={() => controller.cite(s.source)}>{s.n}</button>
              {/if}
            </span>
          {/each}
        </p>
        <p data-slot="hero-answer-work" role="status" data-done={view.done ? '' : undefined}>{view.done ? view.work : ''}</p>
      </div>
      <div data-slot="hero-answer-sources">
        <h3>{view.sourcesLabel}</h3>
        <ol>
          {#each view.sources as x (x.id)}
            <li data-shown={x.shown ? '' : undefined} data-on={x.on ? '' : undefined}>
              <i aria-hidden="true">{x.n}</i>
              <div><b>{x.title}</b><small>{x.from}</small><q>{x.quote}</q></div>
            </li>
          {/each}
        </ol>
      </div>
    </div>
  </div>
</section>
