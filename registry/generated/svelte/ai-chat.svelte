<script lang="ts">
  // Generated from registry/ai-chat/ai-chat.spec.mjs: edit the spec, then run `pnpm generate`.
  // An assistant chat: send a message and it answers after a moment of typing, with its sources listed beside the conversation.
  import { onMount, untrack } from 'svelte'
  import { createAiChat, type ChatMessage, type Source } from '@uispace/core/blocks/ai-chat'
  import Chat from './chat.svelte'
  import Sources from './sources.svelte'

  let { heading, subheading, messages, replies, sources, onsend, class: className }: {
    heading?: string
    subheading?: string
    messages: ChatMessage[]
    replies?: string[]
    sources?: Source[]
    onsend?: (event: { text: string }) => void
    class?: string
  } = $props()

  const controller = createAiChat({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    messages: untrack(() => messages),
    replies: untrack(() => replies),
    sources: untrack(() => sources),
    onSend: (event) => onsend?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setMessages(messages))
  $effect(() => controller.setReplies(replies))
  $effect(() => controller.setSources(sources))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ai-chat', controller: controller, agent: {'actions':{'send':'Send a message to the assistant: pass the text.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="ai-chat" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="ai-chat-grid">
    <Chat messages={view.messages} typing={view.typing} onsend={($event) => controller.send($event.text)} />
    <article data-slot="block-panel" data-panel="sources">
      <header data-slot="block-panel-head">
        <h3>Sources</h3>
        <span data-slot="block-note">{view.count}</span>
      </header>
      <Sources items={view.sources} open={true} />
    </article>
  </div>
</section>
