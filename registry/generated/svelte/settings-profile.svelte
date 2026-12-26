<script lang="ts">
  // Generated from registry/settings-profile/settings-profile.spec.mjs: edit the spec, then run `pnpm generate`.
  // A profile form: any edit brings up a bar from the bottom with Reset and Save, saving flashes a tick, and the avatar’s colour comes from swatches.
  import { onMount, untrack } from 'svelte'
  import { createSettingsProfile, type Profile } from '@uispace/core/blocks/settings-profile'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { profile, hues, onsave, class: className }: {
    profile: Profile
    hues?: number[]
    onsave?: (event: Profile) => void
    class?: string
  } = $props()

  const controller = createSettingsProfile({
    profile: untrack(() => profile),
    hues: untrack(() => hues),
    onSave: (event) => onsave?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setProfile(profile))
  $effect(() => controller.setHues(hues))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-profile', controller: controller, agent: {'actions':{'hue':'Set the avatar colour: pass a hue, 0 to 360.','reset':'Put the form back as it was.','save':'Save the profile.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="settings-profile" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <form data-slot="settings-profile-card" data-dirty={view.dirty ? '' : undefined}>
    <header>
      <h2>Profile</h2>
      <p>How others see you across the workspace.</p>
    </header>
    <div data-slot="settings-profile-avatar">
      <span data-slot="settings-profile-face" aria-hidden="true" style:--hue={view.hue}>
        {#if view.avatar}
          <img data-slot="settings-profile-image" alt="" draggable="false" decoding="async" src={view.avatar} />
        {/if}
        {view.initials}
      </span>
      <div>
        <b>{view.shown}</b>
        <RadioGroup data-part="settings-profile-hues" data-variant="swatches" aria-label="Avatar colour" value={view.huePick} onValueChange={($value: any) => controller.hue($value)}>
          {#each view.hues as h (h.id)}
            <Radio aria-label={h.label} style={`--hue: ${h.h}`} value={h.id}></Radio>
          {/each}
        </RadioGroup>
      </div>
    </div>
    <div data-slot="settings-profile-fields">
      <label data-slot="settings-profile-field"><span>Name</span><input name="name" autocomplete="name" /></label>
      <label data-slot="settings-profile-field">
        <span>Username</span>
        <span data-slot="settings-profile-at"><i>@</i><input name="username" autocomplete="username" /></span>
      </label>
      <label data-slot="settings-profile-field">
        <span>Email</span>
        <input name="email" type="email" autocomplete="email" />
      </label>
      <label data-slot="settings-profile-field" data-wide=""><span>Bio</span><textarea name="bio"></textarea></label>
    </div>
    <div data-slot="settings-profile-bar" role="region" aria-label="Unsaved changes">
      <span>You have unsaved changes</span>
      <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onclick={() => controller.reset()}>Reset</button>
      <button type="button" data-slot="button" data-variant="solid" data-size="sm" onclick={() => controller.save()}>Save</button>
    </div>
    {#if view.saved}
      <p data-slot="settings-profile-saved" role="status"><i aria-hidden="true"></i>Profile saved</p>
    {/if}
  </form>
</section>
