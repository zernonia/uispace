<script lang="ts">
  // Generated from registry/hero-terminal/hero-terminal.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero with a terminal: the install command types itself out as the section comes into view, and a button copies it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHeroTerminal } from '@uiverse/core/blocks/hero-terminal'

  let { badge, title, subtitle, command, primary, oncopy, onstart }: {
    badge?: string
    title: string
    subtitle?: string
    command: string
    primary?: string
    oncopy?: (event: { command: string }) => void
    onstart?: (event: { command: string }) => void
  } = $props()

  const controller = createHeroTerminal({
    badge: untrack(() => badge),
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    command: untrack(() => command),
    primary: untrack(() => primary),
    onCopy: (event) => oncopy?.(event),
    onStart: (event) => onstart?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBadge(badge))
  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setCommand(command))
  $effect(() => controller.setPrimary(primary))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-terminal" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="hero-terminal-layout">
    <div data-slot="hero-terminal-copy">
      {#if state.badge}
        <p data-slot="hero-terminal-badge">{state.badge}</p>
      {/if}
      <h1>{state.title}</h1>
      <p data-slot="hero-terminal-subtitle">{state.subtitle}</p>
      <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.start()}>{state.primary}</button>
    </div>
    <div data-slot="hero-terminal-window">
      <div data-slot="hero-terminal-bar" aria-hidden="true"><i></i><i></i><i></i><span>zsh</span></div>
      <div data-slot="hero-terminal-line">
        <span data-slot="hero-terminal-prompt" aria-hidden="true">$</span>
        <code>
          <span aria-hidden="true">{state.typed}</span>
          <span data-slot="sr-only">{state.command}</span>
          <span data-slot="hero-terminal-caret" aria-hidden="true" data-done={state.done ? '' : undefined}></span>
        </code>
        <button type="button" data-slot="hero-terminal-copy-button" data-copied={state.copied ? '' : undefined} aria-label={state.copied ? 'Copied' : 'Copy command'} onclick={() => controller.copy()}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
        </button>
      </div>
      {#if state.done}
        <p data-slot="hero-terminal-output" aria-hidden="true">✓ Ready. Import a component and press save.</p>
      {/if}
      <span data-slot="sr-only" role="status">{state.copied ? 'Copied to clipboard' : ''}</span>
    </div>
  </div>
</section>
