<script lang="ts">
  // Generated from registry/settings-developer/settings-developer.spec.mjs: edit the spec, then run `pnpm generate`.
  // Developer settings: the API key (rotating it updates the example request), usage on the plan and a first request to copy.
  import { onMount, untrack } from 'svelte'
  import { createSettingsDeveloper, type Usage } from '@uispace/core/blocks/settings-developer'
  import ApiKey from './api-key.svelte'
  import CodeBlock from './code-block.svelte'
  import UsageMeter from './usage-meter.svelte'

  let { heading, subheading, apiKey, usage, endpoint, plan, onrotate, class: className }: {
    heading?: string
    subheading?: string
    apiKey: string
    usage: Usage[]
    endpoint?: string
    plan?: string
    onrotate?: (event: { previous: string }) => void
    class?: string
  } = $props()

  const controller = createSettingsDeveloper({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    apiKey: untrack(() => apiKey),
    usage: untrack(() => usage),
    endpoint: untrack(() => endpoint),
    plan: untrack(() => plan),
    onRotate: (event) => onrotate?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setApiKey(apiKey))
  $effect(() => controller.setUsage(usage))
  $effect(() => controller.setEndpoint(endpoint))
  $effect(() => controller.setPlan(plan))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-developer', controller: controller, agent: {'actions':[],'secret':['key','code']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="settings-developer" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="settings-developer-grid">
    <div data-slot="settings-developer-key" data-agent-secret="">
      <ApiKey name="Production" value={view.key} onrotate={($event) => controller.rotate($event.previous)} />
      <CodeBlock filename="request.sh" code={view.code} />
    </div>
    <UsageMeter items={view.usage} plan={view.plan} />
  </div>
</section>
