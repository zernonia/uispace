<script lang="ts">
  // Generated from registry/hero-notes/hero-notes.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero for people who find things out: a table of scattered notes that sorts itself into findings, and scatters again when asked.
  import { onMount, untrack } from 'svelte'
  import { createHeroNotes, type FieldNote, type Finding } from '@uispace/core/blocks/hero-notes'

  let { heading, subheading, primary, secondary, notes, findings, sort, scatter, onaction, class: className }: {
    heading: string
    subheading?: string
    primary?: string
    secondary?: string
    notes: FieldNote[]
    findings: Finding[]
    sort?: string
    scatter?: string
    onaction?: (event: { action: 'primary' | 'secondary' }) => void
    class?: string
  } = $props()

  const controller = createHeroNotes({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    notes: untrack(() => notes),
    findings: untrack(() => findings),
    sort: untrack(() => sort),
    scatter: untrack(() => scatter),
    onAction: (event) => onaction?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setSecondary(secondary))
  $effect(() => controller.setNotes(notes))
  $effect(() => controller.setFindings(findings))
  $effect(() => controller.setSort(sort))
  $effect(() => controller.setScatter(scatter))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-notes', controller: controller, agent: {'actions':{'toggle':'Sort the notes into findings, or scatter them again.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-notes" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-notes-layout">
    <div data-slot="hero-notes-copy">
      <h1>{view.heading}</h1>
      {#if view.subheading}
        <p data-slot="hero-notes-subheading">{view.subheading}</p>
      {/if}
      <div data-slot="hero-notes-actions">
        <button type="button" data-slot="button" data-variant="solid" data-size="lg" onclick={() => controller.act('primary')}>{view.primary}</button>
        {#if view.secondary}
          <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onclick={() => controller.act('secondary')}>{view.secondary}</button>
        {/if}
      </div>
    </div>
    <div data-slot="hero-notes-stage">
      <div data-slot="hero-notes-table" data-sorted={view.sorted ? '' : undefined} style:--cols={view.cols} style:--rows={view.rows}>
        {#each view.findings as f (f.id)}
          <h2 data-slot="hero-notes-finding" style:--i={f.i}>{f.title}</h2>
        {/each}
        <ul>
          {#each view.notes as n (n.id)}
            <li data-slot="hero-notes-note" style:--g={n.g} style:--i={n.i} style:--x={n.x} style:--y={n.y} style:--turn={n.turn}>
              <p>{n.text}</p>
              {#if n.who}
                <small>{n.who}</small>
              {/if}
            </li>
          {/each}
        </ul>
      </div>
      <button type="button" data-slot="button" data-variant="outline" aria-pressed={view.sorted ? 'true' : 'false'} onclick={() => controller.toggle()}>{view.button}</button>
    </div>
  </div>
</section>
