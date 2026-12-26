// Generated from registry/settings-profile/settings-profile.spec.mjs: edit the spec, then run `pnpm generate`.
// A profile form: any edit brings up a bar from the bottom with Reset and Save, saving flashes a tick, and the avatar’s colour comes from swatches.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSettingsProfile, type Profile } from '@uispace/core/blocks/settings-profile'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-settings-profile',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="settings-profile" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <form data-slot="settings-profile-card" [attr.data-dirty]="state().dirty ? '' : undefined">
        <header>
          <h2>Profile</h2>
          <p>How others see you across the workspace.</p>
        </header>
        <div data-slot="settings-profile-avatar">
          <span data-slot="settings-profile-face" aria-hidden="true" [style.--hue]="state().hue">
            @if (state().avatar) {
              <img data-slot="settings-profile-image" alt draggable="false" decoding="async" [attr.src]="state().avatar" />
            }
            {{ state().initials }}
          </span>
          <div>
            <b>{{ state().shown }}</b>
            <div uiRadioGroup [value]="state().huePick" data-part="settings-profile-hues" data-variant="swatches" aria-label="Avatar colour" (valueChange)="controller.hue($any($event))">
              @for (h of state().hues; track h.id) {
                <button uiRadio [value]="h.id" [attr.aria-label]="h.label" [style.--hue]="h.h"></button>
              }
            </div>
          </div>
        </div>
        <div data-slot="settings-profile-fields">
          <label data-slot="settings-profile-field"><span>Name</span><input name="name" autocomplete="name" /></label>
          <label data-slot="settings-profile-field">
            <span>Username</span>
            <span data-slot="settings-profile-at">
              <i>{{ '@' }}</i>
              <input name="username" autocomplete="username" />
            </span>
          </label>
          <label data-slot="settings-profile-field">
            <span>Email</span>
            <input name="email" type="email" autocomplete="email" />
          </label>
          <label data-slot="settings-profile-field" data-wide><span>Bio</span><textarea name="bio"></textarea></label>
        </div>
        <div data-slot="settings-profile-bar" role="region" aria-label="Unsaved changes">
          <span>You have unsaved changes</span>
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" (click)="controller.reset()">Reset</button>
          <button type="button" data-slot="button" data-variant="solid" data-size="sm" (click)="controller.save()">Save</button>
        </div>
        @if (state().saved) {
          <p data-slot="settings-profile-saved" role="status"><i aria-hidden="true"></i>Profile saved</p>
        }
      </form>
    </section>
  `,
})
export class SettingsProfile {
  readonly profile = input.required<Profile>()
  readonly hues = input<number[]>()
  readonly save = output<Profile>()
  /** The class on <us-settings-profile>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSettingsProfile({
    profile: undefined as unknown as Profile,
    hues: undefined,
    onSave: (event) => this.save.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setProfile(this.profile()))
    effect(() => this.controller.setHues(this.hues()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="settings-profile"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'settings-profile', controller: this.controller, agent: {'actions':{'hue':'Set the avatar colour: pass a hue, 0 to 360.','reset':'Put the form back as it was.','save':'Save the profile.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
