<script lang="ts">
  // Generated from registry/settings-security/settings-security.spec.mjs: edit the spec, then run `pnpm generate`.
  // Security settings: a new password (Save waits for a strong one), an authenticator QR code and sign-in preferences.
  import { onMount, untrack } from 'svelte'
  import { createSettingsSecurity, type SettingsGroup } from '@uispace/core/blocks/settings-security'
  import PasswordStrength from './password-strength.svelte'
  import QrCode from './qr-code.svelte'
  import SettingsList from './settings-list.svelte'

  let { heading, subheading, groups, issuer, account, secret, onsave, class: className }: {
    heading?: string
    subheading?: string
    groups: SettingsGroup[]
    issuer?: string
    account?: string
    secret?: string
    onsave?: (event: { password: string; score: number }) => void
    class?: string
  } = $props()

  const controller = createSettingsSecurity({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    groups: untrack(() => groups),
    issuer: untrack(() => issuer),
    account: untrack(() => account),
    secret: untrack(() => secret),
    onSave: (event) => onsave?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setGroups(groups))
  $effect(() => controller.setIssuer(issuer))
  $effect(() => controller.setAccount(account))
  $effect(() => controller.setSecret(secret))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-security', controller: controller, agent: {'actions':{'save':'Save the new password. It must be strong first.'},'secret':['otp']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="settings-security" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="settings-security-grid">
    <div data-slot="settings-security-password">
      <PasswordStrength label="New password" onscore={($event) => controller.score($event.score, $event.strong, $event.value)} />
      <div data-slot="block-actions">
        <small>{view.hint}</small>
        <button type="button" data-slot="button" data-variant="solid" disabled={!view.strong} data-saved={view.saved ? '' : undefined} onclick={() => controller.save()}>{view.saveLabel}</button>
      </div>
    </div>
    {#if view.otp}
      <article data-slot="block-panel" data-panel="twofactor" data-agent-secret="">
        <header data-slot="block-panel-head"><h3>Authenticator app</h3></header>
        <QrCode label="Scan to add the account" value={view.otp} />
        <p data-slot="block-note">{view.account}</p>
      </article>
    {/if}
    <SettingsList groups={view.groups} />
  </div>
</section>
