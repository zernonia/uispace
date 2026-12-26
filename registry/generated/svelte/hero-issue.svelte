<script lang="ts">
  // Generated from registry/hero-issue/hero-issue.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero for something printed: an issue that opens, its pages turned with buttons or pulled over by the edge.
  import { onMount, untrack } from 'svelte'
  import { createHeroIssue, type IssuePage } from '@uispace/core/blocks/hero-issue'

  let { heading, subheading, primary, secondary, note, masthead, issue, pages, onaction, onturn, class: className }: {
    heading: string
    subheading?: string
    primary?: string
    secondary?: string
    note?: string
    masthead: string
    issue?: string
    pages: IssuePage[]
    onaction?: (event: { action: 'primary' | 'secondary' }) => void
    onturn?: (event: { page: number }) => void
    class?: string
  } = $props()

  const controller = createHeroIssue({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    note: untrack(() => note),
    masthead: untrack(() => masthead),
    issue: untrack(() => issue),
    pages: untrack(() => pages),
    onAction: (event) => onaction?.(event),
    onTurn: (event) => onturn?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setSecondary(secondary))
  $effect(() => controller.setNote(note))
  $effect(() => controller.setMasthead(masthead))
  $effect(() => controller.setIssue(issue))
  $effect(() => controller.setPages(pages))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-issue', controller: controller, agent: {'actions':{'next':'Turn to the next pages.','prev':'Turn back.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-issue" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-issue-layout">
    <div data-slot="hero-issue-copy">
      <h1>{view.heading}</h1>
      {#if view.subheading}
        <p data-slot="hero-issue-subheading">{view.subheading}</p>
      {/if}
      <div data-slot="hero-issue-actions">
        <button type="button" data-slot="button" data-variant="solid" data-size="lg" onclick={() => controller.act('primary')}>{view.primary}</button>
        {#if view.secondary}
          <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onclick={() => controller.act('secondary')}>{view.secondary}</button>
        {/if}
      </div>
      {#if view.note}
        <p data-slot="hero-issue-note">{view.note}</p>
      {/if}
    </div>
    <div data-slot="hero-issue-stage">
      <div data-slot="hero-issue-book" role="group" aria-label={view.issue || view.masthead} data-side={view.side}>
        {#each view.leaves as l (l.id)}
          <div data-slot="hero-issue-leaf" data-near={l.near ? '' : undefined} style:--z={l.z}>
            <div data-slot="hero-issue-page" data-side="front" data-kind={l.front.kind}>
              {#if l.front.image}
                <img draggable="false" decoding="async" src={l.front.image} alt={l.front.alt} />
              {/if}
              {#if l.front.kind === 'cover'}
                <p data-slot="hero-issue-masthead">{view.masthead}</p>
              {/if}
              <div>
                {#if l.front.kicker}
                  <small>{l.front.kicker}</small>
                {/if}
                {#if l.front.title}
                  <b>{l.front.title}</b>
                {/if}
                {#if l.front.text}
                  <p>{l.front.text}</p>
                {/if}
              </div>
            </div>
            <div data-slot="hero-issue-page" data-side="back" data-kind={l.back.kind}>
              {#if l.back.image}
                <img draggable="false" decoding="async" src={l.back.image} alt={l.back.alt} />
              {/if}
              {#if l.back.kind === 'cover'}
                <p data-slot="hero-issue-masthead">{view.masthead}</p>
              {/if}
              <div>
                {#if l.back.kicker}
                  <small>{l.back.kicker}</small>
                {/if}
                {#if l.back.title}
                  <b>{l.back.title}</b>
                {/if}
                {#if l.back.text}
                  <p>{l.back.text}</p>
                {/if}
              </div>
            </div>
          </div>
        {/each}
      </div>
      <div data-slot="hero-issue-controls">
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={view.first} onclick={() => controller.prev()}>Back</button>
        <span role="status">{view.where}</span>
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={view.last} onclick={() => controller.next()}>Turn the page</button>
      </div>
    </div>
  </div>
</section>
