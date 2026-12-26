<script lang="ts">
  // Generated from registry/support-chat/support-chat.spec.mjs: edit the spec, then run `pnpm generate`.
  // Support chat: who is online, the conversation, and quick replies that send themselves.
  import { onMount, untrack } from 'svelte'
  import { createSupportChat, type ChatMessage, type Avatar } from '@uispace/core/blocks/support-chat'
  import AvatarStack from './avatar-stack.svelte'
  import Status from './status.svelte'
  import Chat from './chat.svelte'

  let { heading, subheading, messages, agents, quick, answers, onsend, class: className }: {
    heading?: string
    subheading?: string
    messages: ChatMessage[]
    agents: Avatar[]
    quick?: string[]
    answers?: Record<string, string>
    onsend?: (event: { text: string }) => void
    class?: string
  } = $props()

  const controller = createSupportChat({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    messages: untrack(() => messages),
    agents: untrack(() => agents),
    quick: untrack(() => quick),
    answers: untrack(() => answers),
    onSend: (event) => onsend?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setMessages(messages))
  $effect(() => controller.setAgents(agents))
  $effect(() => controller.setQuick(quick))
  $effect(() => controller.setAnswers(answers))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'support-chat', controller: controller, agent: {'actions':{'send':'Send a message to support: pass the text.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="support-chat" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="support-chat-card">
    <header>
      <AvatarStack items={view.agents} max={3} />
      <div><b>Support</b><small>{view.reply}</small></div>
      <Status status="online" label="Online" />
    </header>
    <Chat messages={view.messages} typing={view.typing} onsend={($event) => controller.send($event.text)} />
    <div data-slot="support-chat-quick">
      {#each view.quick as x (x.id)}
        <button type="button" onclick={() => controller.send(x.q)}>{x.q}</button>
      {/each}
    </div>
  </div>
</section>
