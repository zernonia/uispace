<script lang="ts">
  // Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // The message box of an AI chat: it grows as you write, Enter sends, files show as chips, a model picker, and Stop while a reply streams.
  import { onMount, untrack } from 'svelte'
  import { createPromptInput, type PromptModel } from '@uispace/core/prompt-input'

  let { value, placeholder, loading, models, model, onsend, onstop, onvaluechange, onmodelchange, class: className }: {
    value?: string
    placeholder?: string
    loading?: boolean
    models?: PromptModel[]
    model?: string
    onsend?: (event: { text: string; model: string; files: string[] }) => void
    onstop?: (event: { value: string }) => void
    onvaluechange?: (event: { value: string }) => void
    onmodelchange?: (event: { model: string }) => void
    class?: string
  } = $props()

  const controller = createPromptInput({
    value: untrack(() => value),
    placeholder: untrack(() => placeholder),
    loading: untrack(() => loading),
    models: untrack(() => models),
    model: untrack(() => model),
    onSend: (event) => onsend?.(event),
    onStop: (event) => onstop?.(event),
    onValueChange: (event) => onvaluechange?.(event),
    onModelChange: (event) => onmodelchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setPlaceholder(placeholder))
  $effect(() => controller.setLoading(loading))
  $effect(() => controller.setModels(models))
  $effect(() => controller.setModel(model))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'prompt-input', controller: controller, agent: {'actions':{'detach':'Take an attached file off the message: pass its id.','submit':'Send the message as written.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<form data-slot="prompt-input" data-us="" bind:this={root} data-loading={view.loading ? '' : undefined} class={className}>
  {#if view.files.length > 0}
    <ul data-slot="prompt-input-files">
      {#each view.files as file (file.id)}
        <li data-slot="prompt-input-chip">
          <span>{file.name}</span>
          <button type="button" aria-label={'Remove ' + file.name} onclick={() => controller.detach(file.id)}></button>
        </li>
      {/each}
    </ul>
  {/if}
  <textarea data-slot="prompt-input-field" aria-label="Message" placeholder={view.placeholder}></textarea>
  <div data-slot="prompt-input-bar">
    <button type="button" data-slot="prompt-input-attach" aria-label="Attach files" onclick={() => controller.browse()}></button>
    <input type="file" multiple data-slot="prompt-input-file" tabindex="-1" />
    {#if view.models.length > 0}
      <select data-slot="prompt-input-model" aria-label="Model">
        {#each view.models as m (m.id)}
          <option value={m.id}>{m.label}</option>
        {/each}
      </select>
    {/if}
    <button type="submit" data-slot="prompt-input-send" aria-label={view.loading ? 'Stop' : 'Send'} disabled={!view.loading && !view.canSend}></button>
  </div>
</form>
