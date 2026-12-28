// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The workspace picker: the current one of the root’s `workspaces`, and a menu of them all.

// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/angular/menu'

@Component({
  selector: 'us-sidebar-switcher',
  imports: [Menu, MenuContent, MenuItem, MenuTrigger],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sidebar-picker">
      <ng-container uiMenu (action)="controller.move($any($event).value)">
        <button uiMenuTrigger data-part="sidebar-switch" [attr.data-tip]="state().place">
          <span data-slot="sidebar-face" aria-hidden="true" [attr.data-tint]="state().placeTint ? '' : undefined" [style.--sidebar-tint]="state().placeTint || 'transparent'">
            @if (controller.icon(state().placeIcon).path) {
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path [attr.d]="controller.icon(state().placeIcon).path"></path>
              </svg>
            } @else {
              @if (controller.icon(state().placeIcon).src) {
                <img alt [attr.src]="controller.icon(state().placeIcon).src" />
              } @else {
                {{ controller.icon(state().placeIcon).text }}
              }
            }
          </span>
          <span data-slot="sidebar-who">
            <b>{{ state().place }}</b>
            @if (state().placeDetail) {
              <small>{{ state().placeDetail }}</small>
            }
          </span>
          <span data-slot="sidebar-updown" aria-hidden="true"></span>
        </button>
        <div *uiMenuContent="{ side: 'bottom', align: 'start' }" data-part="sidebar-menu" aria-label="Workspaces" data-us>
          @for (w of state().workspaces; track w.id) {
            <div uiMenuItem [value]="w.id" data-part="sidebar-choice" [attr.data-current]="w.id === state().workspace ? '' : undefined" [attr.aria-current]="w.id === state().workspace ? 'true' : undefined">
              <span data-slot="sidebar-face" aria-hidden="true" [attr.data-tint]="(w.tint ?? '') ? '' : undefined" [style.--sidebar-tint]="(w.tint ?? '') || 'transparent'">
                @if (controller.icon(w.icon ?? w.label.slice(0, 1)).path) {
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path [attr.d]="controller.icon(w.icon ?? w.label.slice(0, 1)).path"></path>
                  </svg>
                } @else {
                  @if (controller.icon(w.icon ?? w.label.slice(0, 1)).src) {
                    <img alt [attr.src]="controller.icon(w.icon ?? w.label.slice(0, 1)).src" />
                  } @else {
                    {{ controller.icon(w.icon ?? w.label.slice(0, 1)).text }}
                  }
                }
              </span>
              <span data-slot="sidebar-who">
                <b>{{ w.label }}</b>
                @if ((w.detail ?? '')) {
                  <small>{{ (w.detail ?? '') }}</small>
                }
              </span>
            </div>
          }
        </div>
      </ng-container>
    </div>
  `,
})
export class SidebarSwitcher {

  protected readonly controller = inject(SidebarRoot).controller
  protected readonly state = inject(SidebarRoot).state
}
