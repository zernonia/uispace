<script lang="ts">
  // Generated from registry/onboarding-welcome/onboarding-welcome.spec.mjs: edit the spec, then run `pnpm generate`.
  // A three-step welcome: what you do, what you are here for, then a ready screen; steps slide sideways under a progress bar and the end bursts into dots.
  import { onMount, untrack } from 'svelte'
  import { createOnboardingWelcome, type Choice } from '@uispace/core/blocks/onboarding-welcome'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { product, question, hint, roles, interestsQuestion, interests, onfinish, class: className }: {
    product?: string
    question?: string
    hint?: string
    roles: Choice[]
    interestsQuestion?: string
    interests: Choice[]
    onfinish?: (event: { role: string; interests: string[] }) => void
    class?: string
  } = $props()

  const controller = createOnboardingWelcome({
    product: untrack(() => product),
    question: untrack(() => question),
    hint: untrack(() => hint),
    roles: untrack(() => roles),
    interestsQuestion: untrack(() => interestsQuestion),
    interests: untrack(() => interests),
    onFinish: (event) => onfinish?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setProduct(product))
  $effect(() => controller.setQuestion(question))
  $effect(() => controller.setHint(hint))
  $effect(() => controller.setRoles(roles))
  $effect(() => controller.setInterestsQuestion(interestsQuestion))
  $effect(() => controller.setInterests(interests))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'onboarding-welcome', controller: controller, agent: {'actions':{'role':'Choose what you do: pass the role id.','interest':'Add or remove an interest: pass its id.','next':'Go to the next step.','back':'Go back a step.','restart':'Start the welcome again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="onboarding-welcome" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="onboarding-welcome-card" data-last={view.last ? '' : undefined}>
    <div data-slot="onboarding-welcome-top">
      <span data-slot="onboarding-welcome-progress" role="progressbar" aria-valuemin="1" aria-valuemax="3" aria-label="Progress" aria-valuenow={view.step + 1} style:--pct={view.pct}></span>
      <small>{view.count}</small>
    </div>
    <div data-slot="onboarding-welcome-viewport">
      <div data-slot="onboarding-welcome-track" style:--shift={view.shift}>
        <div data-slot="onboarding-welcome-step" aria-hidden={view.step !== 0 ? 'true' : undefined}>
          <h2>
            {#if view.product}
              <span>Welcome to {view.product}. </span>
            {/if}
            {view.question}
          </h2>
          <p>{view.hint}</p>
          <RadioGroup data-part="onboarding-welcome-chips" data-variant="chips" aria-label="Role" value={view.rolePick} onValueChange={($value: any) => controller.role($value)}>
            {#each view.roles as r (r.id)}
              <Radio style={`--i: ${r.i}`} value={r.id}>
                {#if r.emoji}
                  <span aria-hidden="true">{r.emoji}</span>
                {/if}
                {r.label}
              </Radio>
            {/each}
          </RadioGroup>
        </div>
        <div data-slot="onboarding-welcome-step" aria-hidden={view.step !== 1 ? 'true' : undefined}>
          <h2>{view.next2}</h2>
          <p>Pick as many as you like. <b>{view.picked}</b></p>
          <div data-slot="onboarding-welcome-chips" role="group" aria-label="Interests">
            {#each view.interests as x (x.id)}
              <button type="button" role="checkbox" aria-checked={x.on ? 'true' : 'false'} onclick={() => controller.interest(x.id)} style:--i={x.i}>
                {#if x.emoji}
                  <span aria-hidden="true">{x.emoji}</span>
                {/if}
                {x.label}
              </button>
            {/each}
          </div>
        </div>
        <div data-slot="onboarding-welcome-step" data-done="" aria-hidden={view.step !== 2 ? 'true' : undefined}>
          <span data-slot="onboarding-welcome-burst" aria-hidden="true">
            {#each view.dots as d (d.id)}
              <i style:--i={d.i} style:--hue={d.hue}></i>
            {/each}
          </span>
          <h2>You’re all set</h2>
          <p>Starting with {view.summary}.</p>
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onclick={() => controller.restart()}>Start over</button>
        </div>
      </div>
    </div>
    {#if !view.last}
      <div data-slot="onboarding-welcome-nav">
        <button type="button" data-slot="button" data-variant="ghost" disabled={view.first} onclick={() => controller.back()}>Back</button>
        <button type="button" data-slot="button" data-variant="solid" disabled={!view.canNext} onclick={() => controller.next()}>{view.next}</button>
      </div>
    {/if}
  </div>
</section>
