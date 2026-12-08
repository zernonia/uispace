<script lang="ts">
  // Generated from registry/login-card/login-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // Sign in with email and password (with a show / hide toggle) or another provider; it shakes when the details are wrong.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLoginCard } from '@uiverse/core/blocks/login-card'

  let { heading, subtitle, providers, error, loading, onlogin, onprovider, onlink }: {
    heading?: string
    subtitle?: string
    providers?: string[]
    error?: string
    loading?: boolean
    onlogin?: (event: { email: string; password: string }) => void
    onprovider?: (event: { provider: string }) => void
    onlink?: (event: { link: 'forgot' | 'signup' }) => void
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
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setProviders(providers))
  $effect(() => controller.setError(error))
  $effect(() => controller.setLoading(loading))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<form data-slot="login-card" data-block novalidate bind:this={root}>
  <span data-slot="login-card-logo" aria-hidden="true"></span>
  <h2>{state.heading}</h2>
  <p data-slot="login-card-subtitle">{state.subtitle}</p>
  {#if state.providers.length > 0}
    <div data-slot="login-card-providers">
      {#each state.providers as p (p.id)}
        <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.provider(p.id)}>Continue with {p.label}</button>
      {/each}
    </div>
  {/if}
  {#if state.providers.length > 0}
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
      <input id="login-card-password" name="password" autocomplete="current-password" data-slot="input" type={state.reveal ? 'text' : 'password'} />
      <button type="button" data-slot="login-card-reveal" aria-label={state.reveal ? 'Hide password' : 'Show password'} aria-pressed={state.reveal ? 'true' : 'false'} onclick={() => controller.toggleReveal()}></button>
    </span>
  </div>
  <p data-slot="login-card-error" aria-live="polite">{state.error}</p>
  <button type="submit" data-slot="button" data-variant="solid" disabled={state.loading}>{state.loading ? 'Signing in…' : 'Sign in'}</button>
  <p data-slot="login-card-foot">
    No account? 
    <button type="button" data-slot="login-card-link" onclick={() => controller.link('signup')}>Create one</button>
  </p>
</form>
