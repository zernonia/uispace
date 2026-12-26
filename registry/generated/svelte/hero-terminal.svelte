<script lang="ts">
  // Generated from registry/hero-terminal/hero-terminal.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero with a terminal: the install command types itself out as the section comes into view, and a button copies it.
  import { onMount, untrack } from 'svelte'
  import { createHeroTerminal } from '@uispace/core/blocks/hero-terminal'

  let { badge, title, subtitle, command, output, primary, oncopy, onstart, class: className }: {
    badge?: string
    title: string
    subtitle?: string
    command: string
    output?: string
    primary?: string
    oncopy?: (event: { command: string }) => void
    onstart?: (event: { command: string }) => void
    class?: string
  } = $props()

  const controller = createHeroTerminal({
    badge: untrack(() => badge),
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    command: untrack(() => command),
    output: untrack(() => output),
    primary: untrack(() => primary),
    onCopy: (event) => oncopy?.(event),
    onStart: (event) => onstart?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBadge(badge))
  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setCommand(command))
  $effect(() => controller.setOutput(output))
  $effect(() => controller.setPrimary(primary))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-terminal', controller: controller, agent: {'actions':{'copy':'Copy the install command.','start':'Follow the Get started button.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-terminal" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-terminal-layout">
    <div data-slot="hero-terminal-copy">
      {#if view.badge}
        <p data-slot="hero-terminal-badge">{view.badge}</p>
      {/if}
      <h1>{view.title}</h1>
      <p data-slot="hero-terminal-subtitle">{view.subtitle}</p>
      <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.start()}>{view.primary}</button>
    </div>
    <div data-slot="hero-terminal-window">
      <div data-slot="hero-terminal-bar" aria-hidden="true"><i></i><i></i><i></i><span>zsh</span></div>
      <div data-slot="hero-terminal-line">
        <span data-slot="hero-terminal-prompt" aria-hidden="true">$</span>
        <code>
          <span aria-hidden="true">{view.typed}</span>
          <span data-slot="sr-only">{view.command}</span>
          <span data-slot="hero-terminal-caret" aria-hidden="true" data-done={view.done ? '' : undefined}></span>
        </code>
        <button type="button" data-slot="hero-terminal-copy-button" data-copied={view.copied ? '' : undefined} aria-label={view.copied ? 'Copied' : 'Copy command'} onclick={() => controller.copy()}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
        </button>
      </div>
      {#if view.done && view.output}
        <p data-slot="hero-terminal-output" aria-hidden="true">✓ {view.output}</p>
      {/if}
      <span data-slot="sr-only" role="status">{view.copied ? 'Copied to clipboard' : ''}</span>
    </div>
  </div>
</section>
