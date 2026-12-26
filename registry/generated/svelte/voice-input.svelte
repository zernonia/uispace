<script lang="ts">
  // Generated from registry/voice-input/voice-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // Talk instead of typing: the microphone opens into a live drawing of your voice, with the words arriving as you say them.
  import { onMount, untrack } from 'svelte'
  import { createVoiceInput } from '@uispace/core/voice-input'

  let { language, transcribe, text, placeholder, sample, onstart, onstop, oncancel, onerror, class: className }: {
    language?: string
    transcribe?: boolean
    text?: string
    placeholder?: string
    sample?: string
    onstart?: (event: object) => void
    onstop?: (event: { text: string; seconds: number }) => void
    oncancel?: (event: object) => void
    onerror?: (event: { reason: 'blocked' | 'missing' }) => void
    class?: string
  } = $props()

  const controller = createVoiceInput({
    language: untrack(() => language),
    transcribe: untrack(() => transcribe),
    text: untrack(() => text),
    placeholder: untrack(() => placeholder),
    sample: untrack(() => sample),
    onStart: (event) => onstart?.(event),
    onStop: (event) => onstop?.(event),
    onCancel: (event) => oncancel?.(event),
    onError: (event) => onerror?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLanguage(language))
  $effect(() => controller.setTranscribe(transcribe))
  $effect(() => controller.setText(text))
  $effect(() => controller.setPlaceholder(placeholder))
  $effect(() => controller.setSample(sample))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'voice-input', controller: controller, agent: {'actions':{'finish':'Stop listening and keep the words.','cancel':'Stop and throw the words away.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="voice-input" role="group" aria-label="Voice input" data-us="" bind:this={root} data-phase={view.phase} class={className}>
  <p data-slot="voice-input-words" aria-live="polite">
    {#if view.error}
      <span data-slot="voice-input-error">{view.error}</span>
    {:else}
      <span>
        {#if view.text}
          <span>{view.said} <i>{view.next}</i></span>
        {:else}
          <span data-slot="voice-input-hint">{view.on ? 'Listening…' : view.hint}</span>
        {/if}
      </span>
    {/if}
  </p>
  <div data-slot="voice-input-bar">
    <button type="button" data-slot="voice-input-cancel" aria-label="Cancel" inert={view.on ? undefined : true} onclick={() => controller.cancel()}></button>
    <canvas data-slot="voice-input-wave" aria-hidden="true"></canvas>
    <time data-slot="voice-input-time">{view.time}</time>
    <button type="button" data-slot="voice-input-button" aria-label={view.label} aria-pressed={view.on ? 'true' : 'false'} aria-busy={view.wait ? 'true' : 'false'} onclick={() => controller.toggle()}><i aria-hidden="true"></i></button>
  </div>
</div>
