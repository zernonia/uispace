<script lang="ts">
  // Generated from registry/log-viewer/log-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
  // A log viewer that follows new lines as they stream in until you scroll up, filtered by level and search with the matches marked.
  import { onMount, untrack } from 'svelte'
  import { createLogViewer, type LogLine } from '@uispace/core/log-viewer'

  let { lines, heading, class: className }: {
    lines: LogLine[]
    heading?: string
    class?: string
  } = $props()

  const controller = createLogViewer({
    lines: untrack(() => lines),
    heading: untrack(() => heading),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLines(lines))
  $effect(() => controller.setHeading(heading))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'log-viewer', controller: controller, agent: {'actions':{'filter':'Show one level: pass \'all\', \'info\', \'warn\' or \'error\'.','search':'Filter the lines: pass the search text.','resume':'Follow new lines again after scrolling up.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="log-viewer" data-us="" bind:this={root} class={className}>
  <header data-slot="log-viewer-head">
    <b>{view.heading}</b>
    <div data-slot="log-viewer-levels" role="group" aria-label="Level">
      {#each view.levels as v (v.id)}
        <button type="button" data-level={v.id} aria-pressed={v.on ? 'true' : 'false'} onclick={() => controller.filter(v.id)}>{v.label}</button>
      {/each}
    </div>
    <input type="search" data-slot="log-viewer-search" placeholder="Search logs" aria-label="Search logs" />
  </header>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <ol data-slot="log-viewer-lines" tabindex="0" aria-live="polite">
    {#each view.lines as ln (ln.id)}
      <li data-slot="log-viewer-line" data-level={ln.level}>
        <time>{ln.time}</time>
        <span data-slot="log-viewer-level">{ln.level}</span>
        <span>{ln.before}<mark>{ln.hit}</mark>{ln.after}</span>
      </li>
    {/each}
  </ol>
  {#if view.none}
    <p data-slot="log-viewer-empty">No lines match.</p>
  {/if}
  {#if view.paused}
    <button type="button" data-slot="log-viewer-resume" onclick={() => controller.resume()}>↓ Follow new lines</button>
  {/if}
</section>
