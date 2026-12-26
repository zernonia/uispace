// Generated from registry/settings-profile/settings-profile.spec.mjs: edit the spec, then run `pnpm generate`.
// A profile form: any edit brings up a bar from the bottom with Reset and Save, saving flashes a tick, and the avatar’s colour comes from swatches.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSettingsProfile, type Profile } from '@uispace/core/blocks/settings-profile'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface SettingsProfileProps {
  profile: Profile
  hues?: number[]
  onSave?: (event: Profile) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SettingsProfile(props: SettingsProfileProps) {
  const controller = createSettingsProfile({
    profile: props.profile,
    hues: props.hues,
    onSave: (event) => props.onSave?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.profile, (value) => controller.setProfile(value))
  createEffect(() => props.hues, (value) => controller.setHues(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-profile', controller: controller, agent: {'actions':{'hue':'Set the avatar colour: pass a hue, 0 to 360.','reset':'Put the form back as it was.','save':'Save the profile.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="settings-profile" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <form data-slot="settings-profile-card" data-dirty={state().dirty ? '' : undefined}>
        <header>
          <h2>Profile</h2>
          <p>How others see you across the workspace.</p>
        </header>
        <div data-slot="settings-profile-avatar">
          <span data-slot="settings-profile-face" aria-hidden="true" style={{ '--hue': state().hue }}>
            <Show when={state().avatar}>
              <img data-slot="settings-profile-image" alt="" draggable="false" decoding="async" src={state().avatar} />
            </Show>
            {state().initials}
          </span>
          <div>
            <b>{state().shown}</b>
            <RadioGroup data-part="settings-profile-hues" data-variant="swatches" aria-label="Avatar colour" value={state().huePick} onValueChange={($value: any) => controller.hue($value)}>
              <For each={state().hues} keyed={(h: any) => h.id}>
                {(h$: () => any) => (
                  <Radio aria-label={h$().label} style={{ '--hue': h$().h }} value={h$().id}></Radio>
                )}
              </For>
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
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onClick={() => controller.reset()}>Reset</button>
          <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.save()}>Save</button>
        </div>
        <Show when={state().saved}>
          <p data-slot="settings-profile-saved" role="status"><i aria-hidden="true"></i>Profile saved</p>
        </Show>
      </form>
    </section>
  )
}
