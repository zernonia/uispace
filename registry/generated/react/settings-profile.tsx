'use client'
// Generated from registry/settings-profile/settings-profile.spec.mjs: edit the spec, then run `pnpm generate`.
// A profile form: any edit brings up a bar from the bottom with Reset and Save, saving flashes a tick, and the avatar’s colour comes from swatches.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSettingsProfile, type Profile } from '@uispace/core/blocks/settings-profile'

export interface SettingsProfileProps {
  profile: Profile
  hues?: number[]
  onSave?: (event: Profile) => void
}

export function SettingsProfile(props: SettingsProfileProps) {
  const [controller] = useState(() => createSettingsProfile({ profile: props.profile, hues: props.hues }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSave: props.onSave })
  })
  useEffect(() => controller.setProfile(props.profile), [controller, props.profile])
  useEffect(() => controller.setHues(props.hues), [controller, props.hues])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'settings-profile', controller: controller, agent: {'actions':{'hue':'Set the avatar colour: pass a hue, 0 to 360.','reset':'Put the form back as it was.','save':'Save the profile.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="settings-profile" data-block="" ref={root} data-visible={state.visible ? '' : undefined}>
      <form data-slot="settings-profile-card" data-dirty={state.dirty ? '' : undefined}>
        <header>
          <h2>Profile</h2>
          <p>How others see you across the workspace.</p>
        </header>
        <div data-slot="settings-profile-avatar">
          <span data-slot="settings-profile-face" aria-hidden="true" style={{ '--hue': state.hue } as CSSProperties}>
            {state.avatar ? (
              <img data-slot="settings-profile-image" alt="" draggable="false" decoding="async" src={state.avatar} />
            ) : null}
            {state.initials}
          </span>
          <div>
            <b>{state.shown}</b>
            <div data-slot="settings-profile-hues" role="radiogroup" aria-label="Avatar colour">
              {state.hues.map((h) => (
                <button key={h.id} type="button" role="radio" aria-checked={h.on ? 'true' : 'false'} aria-label={h.label} onClick={() => controller.hue(h.h)} style={{ '--hue': h.h } as CSSProperties}></button>
              ))}
            </div>
          </div>
        </div>
        <div data-slot="settings-profile-fields">
          <label data-slot="settings-profile-field"><span>Name</span><input name="name" autoComplete="name" /></label>
          <label data-slot="settings-profile-field">
            <span>Username</span>
            <span data-slot="settings-profile-at"><i>@</i><input name="username" autoComplete="username" /></span>
          </label>
          <label data-slot="settings-profile-field">
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" />
          </label>
          <label data-slot="settings-profile-field" data-wide=""><span>Bio</span><textarea name="bio"></textarea></label>
        </div>
        <div data-slot="settings-profile-bar" role="region" aria-label="Unsaved changes">
          <span>You have unsaved changes</span>
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onClick={() => controller.reset()}>Reset</button>
          <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.save()}>Save</button>
        </div>
        {state.saved ? (
          <p data-slot="settings-profile-saved" role="status"><i aria-hidden="true"></i>Profile saved</p>
        ) : null}
      </form>
    </section>
  )
}
