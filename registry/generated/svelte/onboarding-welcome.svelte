<script lang="ts">
  // Generated from registry/onboarding-welcome/onboarding-welcome.spec.mjs: edit the spec, then run `pnpm generate`.
  // A three-step welcome: what you do, what you are here for, then a ready screen; steps slide sideways under a progress bar and the end bursts into dots.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createOnboardingWelcome, type Choice } from '@uiverse/core/blocks/onboarding-welcome'

  let { product, roles, interests, onfinish }: {
    product?: string
    roles: Choice[]
    interests: Choice[]
    onfinish?: (event: { role: string; interests: string[] }) => void
  } = $props()

  const controller = createOnboardingWelcome({
    product: untrack(() => product),
    roles: untrack(() => roles),
    interests: untrack(() => interests),
    onFinish: (event) => onfinish?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setProduct(product))
  $effect(() => controller.setRoles(roles))
  $effect(() => controller.setInterests(interests))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="onboarding-welcome" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="onboarding-welcome-card" data-last={state.last ? '' : undefined}>
    <div data-slot="onboarding-welcome-top">
      <span data-slot="onboarding-welcome-progress" role="progressbar" aria-valuemin="1" aria-valuemax="3" aria-label="Progress" aria-valuenow={state.step + 1} style:--pct={state.pct}></span>
      <small>{state.count}</small>
    </div>
    <div data-slot="onboarding-welcome-viewport">
      <div data-slot="onboarding-welcome-track" style:--shift={state.shift}>
        <div data-slot="onboarding-welcome-step" aria-hidden={state.step !== 0 ? 'true' : undefined}>
          <h2>Welcome to {state.product}. What do you do?</h2>
          <p>We’ll tune examples and templates to fit.</p>
          <div data-slot="onboarding-welcome-chips" role="radiogroup" aria-label="Role">
            {#each state.roles as r (r.id)}
              <button type="button" role="radio" aria-checked={r.on ? 'true' : 'false'} onclick={() => controller.role(r.id)} style:--i={r.i}>
                {#if r.emoji}
                  <span aria-hidden="true">{r.emoji}</span>
                {/if}
                {r.label}
              </button>
            {/each}
          </div>
        </div>
        <div data-slot="onboarding-welcome-step" aria-hidden={state.step !== 1 ? 'true' : undefined}>
          <h2>What are you building?</h2>
          <p>Pick as many as you like. <b>{state.picked}</b></p>
          <div data-slot="onboarding-welcome-chips" role="group" aria-label="Interests">
            {#each state.interests as x (x.id)}
              <button type="button" role="checkbox" aria-checked={x.on ? 'true' : 'false'} onclick={() => controller.interest(x.id)} style:--i={x.i}>
                {#if x.emoji}
                  <span aria-hidden="true">{x.emoji}</span>
                {/if}
                {x.label}
              </button>
            {/each}
          </div>
        </div>
        <div data-slot="onboarding-welcome-step" data-done aria-hidden={state.step !== 2 ? 'true' : undefined}>
          <span data-slot="onboarding-welcome-burst" aria-hidden="true">
            {#each state.dots as d (d.id)}
              <i style:--i={d.i} style:--hue={d.hue}></i>
            {/each}
          </span>
          <h2>You’re all set</h2>
          <p>We picked starters for {state.summary}.</p>
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onclick={() => controller.restart()}>Start over</button>
        </div>
      </div>
    </div>
    {#if !state.last}
      <div data-slot="onboarding-welcome-nav">
        <button type="button" data-slot="button" data-variant="ghost" disabled={state.first} onclick={() => controller.back()}>Back</button>
        <button type="button" data-slot="button" data-variant="solid" disabled={!state.canNext} onclick={() => controller.next()}>{state.next}</button>
      </div>
    {/if}
  </div>
</section>
