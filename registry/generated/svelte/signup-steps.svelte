<script lang="ts">
  // Generated from registry/signup-steps/signup-steps.spec.mjs: edit the spec, then run `pnpm generate`.
  // Sign-up in three steps (account, profile, plan): each checks its fields, the panels slide the way you are going and the bar fills to match.
  import { onMount, untrack } from 'svelte'
  import { createSignupSteps, type SignupPlan, type SignupDone } from '@uispace/core/blocks/signup-steps'

  let { title, roles, plans, oncomplete, class: className }: {
    title: string
    roles: string[]
    plans: SignupPlan[]
    oncomplete?: (event: SignupDone) => void
    class?: string
  } = $props()

  const controller = createSignupSteps({
    title: untrack(() => title),
    roles: untrack(() => roles),
    plans: untrack(() => plans),
    onComplete: (event) => oncomplete?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setRoles(roles))
  $effect(() => controller.setPlans(plans))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'signup-steps', controller: controller, agent: {'actions':{'back':'Go back a step.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="signup-steps" data-block="" data-us="" bind:this={root} data-direction={view.direction} class={className}>
  <div data-slot="signup-steps-card">
    <h2>{view.title}</h2>
    <ol data-slot="signup-steps-progress">
      {#each view.steps as st (st.id)}
        <li data-current={st.current ? '' : undefined} data-done={st.done ? '' : undefined} aria-current={st.current ? 'step' : undefined}><span aria-hidden="true">{st.n}</span>{st.label}</li>
      {/each}
    </ol>
    <div data-slot="signup-steps-bar" aria-hidden="true" style:--fill={view.fill}></div>
    <p data-slot="sr-only" role="status">{view.stepText}</p>
    {#if !view.done}
      <form data-slot="signup-steps-form" novalidate>
        <fieldset data-slot="signup-steps-panel" data-current={view.step === 0 ? '' : undefined}>
          <legend data-slot="sr-only">Account</legend>
          <label data-slot="signup-steps-field">
            <span>Email</span>
            <input type="email" name="email" autocomplete="email" placeholder="you@company.com" />
          </label>
          <label data-slot="signup-steps-field">
            <span>Password</span>
            <input type="password" name="password" autocomplete="new-password" />
            <small>At least 8 characters.</small>
          </label>
        </fieldset>
        <fieldset data-slot="signup-steps-panel" data-current={view.step === 1 ? '' : undefined}>
          <legend data-slot="sr-only">Profile</legend>
          <label data-slot="signup-steps-field">
            <span>Full name</span>
            <input type="text" name="name" autocomplete="name" />
          </label>
          <fieldset data-slot="signup-steps-choices">
            <legend>What do you do?</legend>
            {#each view.roles as r (r.id)}
              <label data-slot="signup-steps-chip">
                <input type="radio" name="role" value={r.id} />
                <span>{r.label}</span>
              </label>
            {/each}
          </fieldset>
        </fieldset>
        <fieldset data-slot="signup-steps-panel" data-current={view.step === 2 ? '' : undefined}>
          <legend data-slot="sr-only">Plan</legend>
          <div data-slot="signup-steps-plans">
            {#each view.plans as p (p.id)}
              <label data-slot="signup-steps-plan">
                <input type="radio" name="plan" value={p.id} />
                <span><strong>{p.name}</strong><span>{p.text}</span></span>
                <b>{p.price}</b>
              </label>
            {/each}
          </div>
        </fieldset>
        <p data-slot="signup-steps-error" aria-live="polite">{view.error}</p>
        <div data-slot="signup-steps-actions">
          {#if view.step > 0}
            <button type="button" data-slot="button" data-variant="ghost" onclick={() => controller.back()}>Back</button>
          {/if}
          <button type="submit" data-slot="button" data-variant="solid">{view.last ? 'Create account' : 'Continue'}</button>
        </div>
      </form>
    {:else}
      <div data-slot="signup-steps-done" role="status">
        <span data-slot="signup-steps-check" aria-hidden="true"></span>
        <h3>Welcome, {view.name}</h3>
        <p>
          Your account is ready. We sent a link to confirm your email.
        </p>
      </div>
    {/if}
  </div>
</section>
