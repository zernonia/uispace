// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page: `value` names it, `href` makes it a link, `icon` shows when collapsed (or fill `mark` with an icon component), `badge` and `hint` sit at the end. Its children are the label.
// Content: children of <us-sidebar-item>
// Slot "mark": an element with slot="mark"
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-item',
  host: { style: 'display: contents' },
  template: `
    <li data-slot="sidebar-item" [attr.data-value]="value()">
      @if (href()) {
        <a data-slot="sidebar-link" [attr.href]="href()" [attr.aria-current]="state().value === value() ? 'page' : undefined" [attr.data-active]="state().value === value() ? '' : undefined" (click)="controller.select(value())">
          <span data-slot="sidebar-icon" aria-hidden="true" [attr.data-tint]="(tint() ?? '') ? '' : undefined" [style.--sidebar-tint]="(tint() ?? '') || 'transparent'">
            <ng-content select="[slot=mark]">
              @if (controller.icon((icon() ?? '')).path) {
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path [attr.d]="controller.icon((icon() ?? '')).path"></path>
                </svg>
              } @else {
                @if (controller.icon((icon() ?? '')).src) {
                  <img alt [attr.src]="controller.icon((icon() ?? '')).src" />
                } @else {
                  {{ controller.icon((icon() ?? '')).text }}
                }
              }
            </ng-content>
            @if ((status() ?? '')) {
              <i data-slot="sidebar-status" [attr.data-status]="(status() ?? '')"></i>
            }
          </span>
          <span data-slot="sidebar-text">
            <ng-content>

            </ng-content>
          </span>
          @if ((hint() ?? '')) {
            <span data-slot="sidebar-hint">{{ (hint() ?? '') }}</span>
          }
          @if ((badge() ?? '')) {
            <span data-slot="sidebar-badge">{{ (badge() ?? '') }}</span>
          }
        </a>
      } @else {
        <button type="button" data-slot="sidebar-link" [attr.aria-current]="state().value === value() ? 'page' : undefined" [attr.data-active]="state().value === value() ? '' : undefined" (click)="controller.select(value())">
          <span data-slot="sidebar-icon" aria-hidden="true" [attr.data-tint]="(tint() ?? '') ? '' : undefined" [style.--sidebar-tint]="(tint() ?? '') || 'transparent'">
            <ng-content select="[slot=mark]">
              @if (controller.icon((icon() ?? '')).path) {
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path [attr.d]="controller.icon((icon() ?? '')).path"></path>
                </svg>
              } @else {
                @if (controller.icon((icon() ?? '')).src) {
                  <img alt [attr.src]="controller.icon((icon() ?? '')).src" />
                } @else {
                  {{ controller.icon((icon() ?? '')).text }}
                }
              }
            </ng-content>
            @if ((status() ?? '')) {
              <i data-slot="sidebar-status" [attr.data-status]="(status() ?? '')"></i>
            }
          </span>
          <span data-slot="sidebar-text">
            <ng-content>

            </ng-content>
          </span>
          @if ((hint() ?? '')) {
            <span data-slot="sidebar-hint">{{ (hint() ?? '') }}</span>
          }
          @if ((badge() ?? '')) {
            <span data-slot="sidebar-badge">{{ (badge() ?? '') }}</span>
          }
        </button>
      }
      @if (action()) {
        <button type="button" data-slot="sidebar-action" [attr.aria-label]="action()" (click)="controller.act(value())"></button>
      }
    </li>
  `,
})
export class SidebarItem {

  readonly value = input.required<string>()
  readonly icon = input<string>()
  readonly badge = input<string>()
  readonly hint = input<string>()
  readonly href = input<string>()
  readonly tint = input<string>()
  readonly status = input<string>()
  readonly action = input<string>()
  protected readonly controller = inject(SidebarRoot).controller
  protected readonly state = inject(SidebarRoot).state
}
