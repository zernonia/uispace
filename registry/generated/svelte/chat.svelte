<script lang="ts">
  // Generated from registry/chat/chat.spec.mjs: edit the spec, then run `pnpm generate`.
  // Message bubbles grouped by sender, a typing indicator, and new messages that spring in from their side.
  import { onMount, untrack } from 'svelte'
  import { createChat, type ChatMessage } from '@uispace/core/chat'

  let { messages, typing, onsend, class: className }: {
    messages: ChatMessage[]
    typing?: boolean
    onsend?: (event: { text: string }) => void
    class?: string
  } = $props()

  const controller = createChat({
    messages: untrack(() => messages),
    typing: untrack(() => typing),
    onSend: (event) => onsend?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setMessages(messages))
  $effect(() => controller.setTyping(typing))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'chat', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="chat" data-us="" bind:this={root} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="chat-list" role="log" aria-live="polite" aria-label="Messages" tabindex="0">
    {#each view.rows as row (row.id)}
      <div data-slot="chat-message" data-from={row.from} data-first={row.first ? '' : undefined} data-last={row.last ? '' : undefined}>
        <span data-slot="chat-bubble">{row.text}</span>
        {#if row.last && row.time}
          <span data-slot="chat-time">{row.time ?? ''}</span>
        {/if}
      </div>
    {/each}
    {#if view.typing}
      <div data-slot="chat-message" data-from="them" data-first="" data-last="">
        <span data-slot="chat-typing" role="img" aria-label="Typing"><i></i><i></i><i></i></span>
      </div>
    {/if}
  </div>
  <form data-slot="chat-form">
    <input data-slot="chat-input" placeholder="Message…" aria-label="Message" autocomplete="off" />
    <button type="submit" data-slot="chat-send" aria-label="Send">↑</button>
  </form>
</div>
