<script lang="ts">
  // Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
  // The prompt input as parts: a form that holds the text, files and model, and reports `send`, `stop` and the changes. Put a Textarea and a Submit inside, and the rest where you like.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPromptInput, type PromptModel } from '@uispace/core/prompt-input'
  import { setPromptInputContext } from './prompt-input-context'

  let { value, placeholder, loading, models, model, onsend, onstop, onvaluechange, onmodelchange, children, class: className }: {
    value?: string
    placeholder?: string
    loading?: boolean
    models?: PromptModel[]
    model?: string
    onsend?: (event: { text: string; model: string; files: string[] }) => void
    onstop?: (event: { value: string }) => void
    onvaluechange?: (event: { value: string }) => void
    onmodelchange?: (event: { model: string }) => void
    children?: Snippet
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
  setPromptInputContext({ controller, get state() { return (view) } })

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
  {@render children?.()}
  <input type="file" multiple data-slot="prompt-input-file" tabindex="-1" />
</form>
