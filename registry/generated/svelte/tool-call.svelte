<script lang="ts">
  // Generated from registry/tool-call/tool-call.spec.mjs: edit the spec, then run `pnpm generate`.
  // What an agent wants to run, with its inputs, and a clear Allow or Deny. Once it runs it folds to one line you can open for the result.
  import { onMount, untrack } from 'svelte'
  import { createToolCall, type ToolCallStatus } from '@uispace/core/tool-call'

  let { name, status, summary, input, output, duration, allowAlways, onapprove, ondeny, class: className }: {
    name: string
    status: ToolCallStatus
    summary?: string
    input?: Record<string, unknown>
    output?: string
    duration?: number
    allowAlways?: boolean
    onapprove?: (event: { always: boolean }) => void
    ondeny?: (event: object) => void
    class?: string
  } = $props()

  const controller = createToolCall({
    name: untrack(() => name),
    status: untrack(() => status),
    summary: untrack(() => summary),
    input: untrack(() => input),
    output: untrack(() => output),
    duration: untrack(() => duration),
    allowAlways: untrack(() => allowAlways),
    onApprove: (event) => onapprove?.(event),
    onDeny: (event) => ondeny?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setName(name))
  $effect(() => controller.setStatus(status))
  $effect(() => controller.setSummary(summary))
  $effect(() => controller.setInput(input))
  $effect(() => controller.setOutput(output))
  $effect(() => controller.setDuration(duration))
  $effect(() => controller.setAllowAlways(allowAlways))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'tool-call', controller: controller, agent: {'actions':{'toggle':'Open or fold the details.','approve':'Let the tool run.','deny':'Refuse to let it run.'},'confirm':{'approve':'Let this tool run?'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="tool-call" data-us="" bind:this={root} data-status={view.status} data-open={view.open ? '' : undefined} class={className}>
  <button type="button" data-slot="tool-call-head" aria-expanded={view.open ? 'true' : 'false'} onclick={() => controller.toggle()}>
    <span data-slot="tool-call-mark" aria-hidden="true"></span>
    <code>{view.name}</code>
    <span data-slot="tool-call-word">{view.word}</span>
    {#if view.time}
      <small>{view.time}</small>
    {/if}
    <i data-slot="tool-call-caret" aria-hidden="true"></i>
  </button>
  <div data-slot="tool-call-panel" inert={view.open ? undefined : true}>
    <div data-slot="tool-call-body">
      {#if view.summary}
        <p>{view.summary}</p>
      {/if}
      <dl data-slot="tool-call-input">
        {#each view.rows as r (r.key)}
          <div><dt>{r.key}</dt><dd>{r.value}</dd></div>
        {/each}
      </dl>
      {#if view.output}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <pre data-slot="tool-call-output" tabindex="0" aria-label="Result">{view.output}</pre>
      {/if}
    </div>
  </div>
  <div data-slot="tool-call-ask" data-show={view.ask ? '' : undefined} inert={view.ask ? undefined : true}>
    <div>
      <button type="button" data-slot="tool-call-allow" data-agent-confirm="Let this tool run?" onclick={() => controller.approve(false)}>Allow once</button>
      {#if view.always}
        <button type="button" data-slot="tool-call-always" data-agent-confirm="Let this tool run?" onclick={() => controller.approve(true)}>Always allow</button>
      {/if}
      <button type="button" data-slot="tool-call-deny" onclick={() => controller.deny()}>Deny</button>
    </div>
  </div>
</section>
