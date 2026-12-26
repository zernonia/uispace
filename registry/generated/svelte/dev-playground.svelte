<script lang="ts">
  // Generated from registry/dev-playground/dev-playground.spec.mjs: edit the spec, then run `pnpm generate`.
  // A code playground: the file beside a terminal; Run plays the output into the terminal.
  import { onMount, untrack } from 'svelte'
  import { createDevPlayground, type TerminalLine } from '@uispace/core/blocks/dev-playground'
  import CodeBlock from './code-block.svelte'
  import Terminal from './terminal.svelte'

  let { heading, subheading, code, filename, output, onrun, class: className }: {
    heading?: string
    subheading?: string
    code: string
    filename?: string
    output: TerminalLine[]
    onrun?: (event: { runs: number }) => void
    class?: string
  } = $props()

  const controller = createDevPlayground({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    code: untrack(() => code),
    filename: untrack(() => filename),
    output: untrack(() => output),
    onRun: (event) => onrun?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setCode(code))
  $effect(() => controller.setFilename(filename))
  $effect(() => controller.setOutput(output))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-playground', controller: controller, agent: {'actions':{'run':'Run the code and play its output into the terminal.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dev-playground" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="dev-playground-grid">
    <article data-slot="block-panel" data-panel="code">
      <header data-slot="block-panel-head">
        <h3>Editor</h3>
        <button type="button" data-slot="button" data-variant="solid" disabled={view.running} onclick={() => controller.run()}>{view.runLabel}</button>
      </header>
      <CodeBlock code={view.code} filename={view.filename} />
    </article>
    <article data-slot="block-panel" data-panel="output">
      <header data-slot="block-panel-head"><h3>Output</h3></header>
      <Terminal heading="zsh — playground" lines={view.lines} />
      {#if view.empty}
        <p data-slot="block-note">Press Run to see the output.</p>
      {/if}
    </article>
  </div>
</section>
