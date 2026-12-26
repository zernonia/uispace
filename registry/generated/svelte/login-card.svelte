<script lang="ts">
  // Generated from registry/login-card/login-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // Sign in with email and password (with a show / hide toggle) or another provider; it shakes when the details are wrong.
  import { onMount, untrack } from 'svelte'
  import { createLoginCard } from '@uispace/core/blocks/login-card'

  let { heading, subtitle, providers, error, loading, onlogin, onprovider, onlink, class: className }: {
    heading?: string
    subtitle?: string
    providers?: string[]
    error?: string
    loading?: boolean
    onlogin?: (event: { email: string; password: string }) => void
    onprovider?: (event: { provider: string }) => void
    onlink?: (event: { link: 'forgot' | 'signup' }) => void
    class?: string
  } = $props()

  const controller = createLoginCard({
    heading: untrack(() => heading),
    subtitle: untrack(() => subtitle),
    providers: untrack(() => providers),
    error: untrack(() => error),
    loading: untrack(() => loading),
    onLogin: (event) => onlogin?.(event),
    onProvider: (event) => onprovider?.(event),
    onLink: (event) => onlink?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setProviders(providers))
  $effect(() => controller.setError(error))
  $effect(() => controller.setLoading(loading))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'login-card', controller: controller, agent: {'actions':{'toggleReveal':'Show or hide the password.','link':'Follow a link: pass \'forgot\' or \'signup\'.','provider':'Sign in with another provider: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<form data-slot="login-card" data-block="" novalidate data-us="" bind:this={root} class={className}>
  <span data-slot="login-card-logo" aria-hidden="true"></span>
  <h2>{view.heading}</h2>
  <p data-slot="login-card-subtitle">{view.subtitle}</p>
  {#if view.providers.length > 0}
    <div data-slot="login-card-providers">
      {#each view.providers as p (p.id)}
        <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.provider(p.id)}>Continue with {p.label}</button>
      {/each}
    </div>
  {/if}
  {#if view.providers.length > 0}
    <p data-slot="login-card-or"><span>or</span></p>
  {/if}
  <label data-slot="contact-form-field">
    <span>Email</span>
    <input name="email" type="email" autocomplete="email" data-slot="input" />
  </label>
  <div data-slot="contact-form-field">
    <span data-slot="login-card-label">
      <label for="login-card-password">Password</label>
      <button type="button" data-slot="login-card-link" onclick={() => controller.link('forgot')}>Forgot?</button>
    </span>
    <span data-slot="login-card-password">
      <input id="login-card-password" name="password" autocomplete="current-password" data-slot="input" type={view.reveal ? 'text' : 'password'} />
      <button type="button" data-slot="login-card-reveal" aria-label={view.reveal ? 'Hide password' : 'Show password'} aria-pressed={view.reveal ? 'true' : 'false'} onclick={() => controller.toggleReveal()}></button>
    </span>
  </div>
  <p data-slot="login-card-error" aria-live="polite">{view.error}</p>
  <button type="submit" data-slot="button" data-variant="solid" disabled={view.loading}>{view.loading ? 'Signing in…' : 'Sign in'}</button>
  <p data-slot="login-card-foot">
    No account? 
    <button type="button" data-slot="login-card-link" onclick={() => controller.link('signup')}>Create one</button>
  </p>
</form>
