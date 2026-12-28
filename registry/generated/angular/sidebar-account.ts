// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Who is signed in: the root’s `user`, with a menu.

// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/angular/menu'

@Component({
  selector: 'us-sidebar-account',
  imports: [Menu, MenuContent, MenuItem, MenuTrigger],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sidebar-picker">
      <ng-container uiMenu (action)="controller.act($any($event).value, 'account')">
        <button uiMenuTrigger data-part="sidebar-switch" [attr.data-tip]="state().userName">
          <span data-slot="sidebar-face" data-round aria-hidden="true">
            @if (state().userImage) {
              <img alt [attr.src]="state().userImage" />
            } @else {
              {{ state().userName.slice(0, 1) }}
            }
          </span>
          <span data-slot="sidebar-who">
            <b>{{ state().userName }}</b>
            @if (state().userDetail) {
              <small>{{ state().userDetail }}</small>
            }
          </span>
          <span data-slot="sidebar-updown" aria-hidden="true"></span>
        </button>
        <div *uiMenuContent="{ side: 'top', align: 'start' }" data-part="sidebar-menu" aria-label="Account" data-us>
          @for (m of state().userMenu; track m.id) {
            <div uiMenuItem [value]="m.id" data-part="sidebar-choice">
              @if (m.icon) {
                <span data-slot="sidebar-face" aria-hidden="true" [attr.data-tint]="(m.tint ?? '') ? '' : undefined" [style.--sidebar-tint]="(m.tint ?? '') || 'transparent'">
                  @if (controller.icon((m.icon ?? '')).path) {
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path [attr.d]="controller.icon((m.icon ?? '')).path"></path>
                    </svg>
                  } @else {
                    @if (controller.icon((m.icon ?? '')).src) {
                      <img alt [attr.src]="controller.icon((m.icon ?? '')).src" />
                    } @else {
                      {{ controller.icon((m.icon ?? '')).text }}
                    }
                  }
                </span>
              }
              <span data-slot="sidebar-who">
                <b>{{ m.label }}</b>
                @if ((m.detail ?? '')) {
                  <small>{{ (m.detail ?? '') }}</small>
                }
              </span>
            </div>
          }
        </div>
      </ng-container>
    </div>
  `,
})
export class SidebarAccount {

  protected readonly controller = inject(SidebarRoot).controller
  protected readonly state = inject(SidebarRoot).state
}
