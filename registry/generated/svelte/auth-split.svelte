<script lang="ts">
  // Generated from registry/auth-split/auth-split.spec.mjs: edit the spec, then run `pnpm generate`.
  // Sign in, create an account or reset a password on one page, the form changing in place beside the product and a customer’s words.
  import { onMount, untrack } from 'svelte'
  import { createAuthSplit, type AppScreen } from '@uispace/core/blocks/auth-split'

  let { brand, mode, signinTitle, signupTitle, signupText, resetTitle, providers, app, quote, author, byline, avatar, loading, error, onauthenticate, onprovider, class: className }: {
    brand: string
    mode?: 'signin' | 'signup' | 'reset'
    signinTitle?: string
    signupTitle?: string
    signupText?: string
    resetTitle?: string
    providers?: string[]
    app: AppScreen
    quote?: string
    author?: string
    byline?: string
    avatar?: string
    loading?: boolean
    error?: string
    onauthenticate?: (event: { mode: 'signin' | 'signup' | 'reset'; email: string; password: string; name: string }) => void
    onprovider?: (event: { provider: string }) => void
    class?: string
  } = $props()

  const controller = createAuthSplit({
    brand: untrack(() => brand),
    mode: untrack(() => mode),
    signinTitle: untrack(() => signinTitle),
    signupTitle: untrack(() => signupTitle),
    signupText: untrack(() => signupText),
    resetTitle: untrack(() => resetTitle),
    providers: untrack(() => providers),
    app: untrack(() => app),
    quote: untrack(() => quote),
    author: untrack(() => author),
    byline: untrack(() => byline),
    avatar: untrack(() => avatar),
    loading: untrack(() => loading),
    error: untrack(() => error),
    onAuthenticate: (event) => onauthenticate?.(event),
    onProvider: (event) => onprovider?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBrand(brand))
  $effect(() => controller.setMode(mode))
  $effect(() => controller.setSigninTitle(signinTitle))
  $effect(() => controller.setSignupTitle(signupTitle))
  $effect(() => controller.setSignupText(signupText))
  $effect(() => controller.setResetTitle(resetTitle))
  $effect(() => controller.setProviders(providers))
  $effect(() => controller.setApp(app))
  $effect(() => controller.setQuote(quote))
  $effect(() => controller.setAuthor(author))
  $effect(() => controller.setByline(byline))
  $effect(() => controller.setAvatar(avatar))
  $effect(() => controller.setLoading(loading))
  $effect(() => controller.setError(error))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'auth-split', controller: controller, agent: {'actions':{'go':'Show another form: pass \'signin\', \'signup\' or \'reset\'.','provider':'Continue with a provider: pass its name.','toggleReveal':'Show or hide the password.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="auth-split" data-block="" data-us="" bind:this={root} class={className}>
  <div data-slot="auth-split-layout">
    <div data-slot="auth-split-main">
      <p data-slot="auth-split-brand"><i aria-hidden="true">{view.mark}</i>{view.brand}</p>
      <form data-slot="auth-split-form" novalidate>
        <h1>{view.title}</h1>
        {#if view.text}
          <p data-slot="auth-split-text">{view.text}</p>
        {/if}
        {#if view.hasProviders}
          <div data-slot="auth-split-providers">
            {#each view.providers as p (p.id)}
              <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.provider(p.id)}>Continue with {p.label}</button>
            {/each}
          </div>
        {/if}
        {#if view.hasProviders}
          <p data-slot="login-card-or"><span>or</span></p>
        {/if}
        {#if view.up}
          <label data-slot="contact-form-field">
            <span>Your name</span>
            <input name="name" type="text" autocomplete="name" data-slot="input" />
          </label>
        {/if}
        <label data-slot="contact-form-field">
          <span>Email</span>
          <input name="email" type="email" autocomplete="email" data-slot="input" />
        </label>
        {#if !view.reset}
          <div data-slot="contact-form-field">
            <span data-slot="login-card-label">
              <label for="auth-split-password">Password</label>
              {#if !view.up}
                <button type="button" data-slot="login-card-link" onclick={() => controller.go('reset')}>Forgot it?</button>
              {/if}
            </span>
            <span data-slot="login-card-password">
              <input id="auth-split-password" name="password" data-slot="input" type={view.passwordKind} autocomplete={view.passwordFill} />
              <button type="button" data-slot="login-card-reveal" aria-label={view.reveal ? 'Hide password' : 'Show password'} aria-pressed={view.reveal ? 'true' : 'false'} onclick={() => controller.toggleReveal()}></button>
            </span>
          </div>
        {/if}
        <p data-slot="auth-split-error" aria-live="polite">{view.error}</p>
        <button type="submit" data-slot="button" data-variant="solid" data-size="lg" disabled={view.loading}>{view.submit}</button>
        <p data-slot="auth-split-sent" role="status">{view.sent}</p>
      </form>
      <p data-slot="auth-split-other">
        {view.ask}

        <button type="button" data-slot="login-card-link" onclick={() => controller.swap()}>{view.other}</button>
      </p>
    </div>
    <aside data-slot="auth-split-side">
      {#if view.quote}
        <figure>
          <blockquote>{view.quote}</blockquote>
          <figcaption>
            {#if view.avatar}
              <img alt="" draggable="false" decoding="async" src={view.avatar} />
            {/if}
            <span><b>{view.author}</b><small>{view.byline}</small></span>
          </figcaption>
        </figure>
      {/if}
      <div data-slot="auth-split-app">
        <div data-slot="app-window" aria-hidden="true">
          <div data-slot="app-chrome">
            <i></i>
            <i></i>
            <i></i>
            {#if view.app.url}
              <span data-slot="app-url">{view.app.url}</span>
            {/if}
          </div>
          <div data-slot="app-body">
            <div data-slot="app-side">
              <div data-slot="app-brand"><b>{view.app.mark}</b><span>{view.app.name}</span></div>
              {#each view.app.nav as nv (nv.id)}
                <span data-slot="app-nav" data-active={nv.active ? '' : undefined}>{nv.label}</span>
              {/each}
            </div>
            <div data-slot="app-main">
              <div data-slot="app-head">
                <strong>{view.app.heading}</strong>
                {#if view.app.action}
                  <span data-slot="app-action">{view.app.action}</span>
                {/if}
              </div>
              {#if view.app.hasStats}
                <div data-slot="app-stats">
                  {#each view.app.stats as st (st.id)}
                    <div data-slot="app-stat" style:--i={st.index}>
                      <small>{st.label}</small>
                      <b>{st.value}</b>
                      {#if st.delta}
                        <em>{st.delta}</em>
                      {/if}
                    </div>
                  {/each}
                </div>
              {/if}
              <div data-slot="app-table">
                <div data-slot="app-row" data-head="">
                  {#each view.app.columns as co (co.id)}
                    <span>{co.label}</span>
                  {/each}
                </div>
                {#each view.app.rows as rw (rw.id)}
                  <div data-slot="app-row" style:--i={rw.index}>
                    <span data-slot="app-lead"><i>{rw.avatar}</i>{rw.lead}</span>
                    {#each rw.cells as ce (ce.id)}
                      <span>{ce.text}</span>
                    {/each}
                    {#if rw.status}
                      <span>
                        <em data-slot="app-status" data-tone={rw.tone}>{rw.status}</em>
                      </span>
                    {/if}
                  </div>
                {/each}
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  </div>
</section>
