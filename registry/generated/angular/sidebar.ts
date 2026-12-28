// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// App navigation: groups, sub-menus that unfold or slide in, a pill that glides to the current page. Collapses to icons or hides and peeks back, resizes by its edge, filters as you type.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSidebar, type SidebarGroup, type SidebarChoice, type SidebarUser, type SidebarVariant, type SidebarChange } from '@uispace/core/sidebar'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/angular/menu'

@Component({
  selector: 'us-sidebar',
  imports: [Menu, MenuContent, MenuItem, MenuTrigger],
  host: { style: 'display: contents' },
  template: `
    <aside data-slot="sidebar" data-us [attr.data-variant]="state().variant" [attr.data-side]="state().side" [attr.data-submenu]="state().submenu" [attr.data-collapsed]="state().collapsed ? '' : undefined" [attr.data-hidden]="state().hidden" [attr.data-narrow]="state().narrow" [attr.data-drawer]="state().drawer" [attr.class]="hostClass()">
      <div data-slot="sidebar-head">
        @if (state().workspaces.length) {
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
        } @else {
          @if (state().brand) {
            <span data-slot="sidebar-brand">
              <span data-slot="sidebar-face" aria-hidden="true">
                @if (controller.icon((state().logo || state().brand.slice(0, 1))).path) {
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path [attr.d]="controller.icon((state().logo || state().brand.slice(0, 1))).path"></path>
                  </svg>
                } @else {
                  @if (controller.icon((state().logo || state().brand.slice(0, 1))).src) {
                    <img alt [attr.src]="controller.icon((state().logo || state().brand.slice(0, 1))).src" />
                  } @else {
                    {{ controller.icon((state().logo || state().brand.slice(0, 1))).text }}
                  }
                }
              </span>
              <b>{{ state().brand }}</b>
            </span>
          }
        }
        @if (state().canToggle) {
          <button type="button" data-slot="sidebar-toggle" [attr.aria-label]="state().toggleLabel" [attr.data-tip]="state().toggleLabel" [attr.aria-expanded]="state().expanded ? 'true' : 'false'" (click)="controller.toggle()"></button>
        }
      </div>
      @if (state().search) {
        <label data-slot="sidebar-search" [attr.data-tip]="state().search">
          <input type="text" autocomplete="off" [attr.placeholder]="state().search" [attr.aria-label]="state().search" />
        </label>
      }
      <nav data-slot="sidebar-nav" aria-label="Main">
        <span data-slot="sidebar-pill" aria-hidden="true"></span>
        @for (group of state().groups; track group.id) {
          <div data-slot="sidebar-group" [attr.data-closed]="group.closed ? '' : undefined">
            @if (group.collapsible) {
              <button type="button" data-slot="sidebar-label" [attr.aria-expanded]="group.closed ? 'false' : 'true'" (click)="controller.fold(group.id, group.closed)">
                {{ group.label }}
                <span data-slot="sidebar-caret" aria-hidden="true"></span>
              </button>
            } @else {
              @if (group.label) {
                <p data-slot="sidebar-label">{{ group.label }}</p>
              }
            }
            <div data-slot="sidebar-list" [inert]="group.closed">
              <ul>
                @for (row of group.rows; track row.id) {
                  <li data-slot="sidebar-item" [attr.data-value]="row.id" [attr.data-open]="row.open ? '' : undefined">
                    @if (row.href) {
                      <a data-slot="sidebar-link" [attr.href]="row.href" [attr.aria-current]="row.active &amp;&amp; !row.hasChildren ? 'page' : undefined" [attr.aria-expanded]="row.hasChildren ? (row.open ? 'true' : 'false') : undefined" [attr.data-active]="row.active ? '' : undefined" (click)="controller.select(row.id)">
                        <span data-slot="sidebar-icon" aria-hidden="true" [attr.data-tint]="row.tint ? '' : undefined" [style.--sidebar-tint]="row.tint || 'transparent'">
                          @if (controller.icon(row.icon).path) {
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="controller.icon(row.icon).path"></path></svg>
                          } @else {
                            @if (controller.icon(row.icon).src) {
                              <img alt [attr.src]="controller.icon(row.icon).src" />
                            } @else {
                              {{ controller.icon(row.icon).text }}
                            }
                          }
                          @if (row.status) {
                            <i data-slot="sidebar-status" [attr.data-status]="row.status"></i>
                          }
                        </span>
                        <span data-slot="sidebar-text">{{ row.label }}</span>
                        @if (row.hint) {
                          <span data-slot="sidebar-hint">{{ row.hint }}</span>
                        }
                        @if (row.badge) {
                          <span data-slot="sidebar-badge">{{ row.badge }}</span>
                        }
                        @if (row.hasChildren) {
                          <span data-slot="sidebar-caret" aria-hidden="true"></span>
                        }
                      </a>
                    } @else {
                      <button type="button" data-slot="sidebar-link" [attr.aria-current]="row.active &amp;&amp; !row.hasChildren ? 'page' : undefined" [attr.aria-expanded]="row.hasChildren ? (row.open ? 'true' : 'false') : undefined" [attr.data-active]="row.active ? '' : undefined" (click)="controller.select(row.id)">
                        <span data-slot="sidebar-icon" aria-hidden="true" [attr.data-tint]="row.tint ? '' : undefined" [style.--sidebar-tint]="row.tint || 'transparent'">
                          @if (controller.icon(row.icon).path) {
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="controller.icon(row.icon).path"></path></svg>
                          } @else {
                            @if (controller.icon(row.icon).src) {
                              <img alt [attr.src]="controller.icon(row.icon).src" />
                            } @else {
                              {{ controller.icon(row.icon).text }}
                            }
                          }
                          @if (row.status) {
                            <i data-slot="sidebar-status" [attr.data-status]="row.status"></i>
                          }
                        </span>
                        <span data-slot="sidebar-text">{{ row.label }}</span>
                        @if (row.hint) {
                          <span data-slot="sidebar-hint">{{ row.hint }}</span>
                        }
                        @if (row.badge) {
                          <span data-slot="sidebar-badge">{{ row.badge }}</span>
                        }
                        @if (row.hasChildren) {
                          <span data-slot="sidebar-caret" aria-hidden="true"></span>
                        }
                      </button>
                    }
                    @if (row.action) {
                      <button type="button" data-slot="sidebar-action" [attr.aria-label]="row.action + ': ' + row.label" (click)="controller.act(row.id)"></button>
                    }
                    @if (row.hasChildren) {
                      <div data-slot="sidebar-sub" [inert]="!(row.open)">
                        <button type="button" data-slot="sidebar-back" (click)="controller.expand(row.id)">{{ row.label }}</button>
                        <ul>
                          @for (child of row.children; track child.id) {
                            <li>
                              @if (child.href) {
                                <a data-slot="sidebar-sublink" [attr.href]="child.href" [attr.aria-current]="child.active ? 'page' : undefined" (click)="controller.select(child.id)">
                                  <span data-slot="sidebar-text">{{ child.label }}</span>
                                  @if (child.badge) {
                                    <span data-slot="sidebar-badge">{{ child.badge }}</span>
                                  }
                                </a>
                              } @else {
                                <button type="button" data-slot="sidebar-sublink" [attr.aria-current]="child.active ? 'page' : undefined" (click)="controller.select(child.id)">
                                  <span data-slot="sidebar-text">{{ child.label }}</span>
                                  @if (child.badge) {
                                    <span data-slot="sidebar-badge">{{ child.badge }}</span>
                                  }
                                </button>
                              }
                            </li>
                          }
                        </ul>
                      </div>
                    }
                  </li>
                }
              </ul>
            </div>
          </div>
        }
        <p data-slot="sidebar-empty" role="status">Nothing found</p>
      </nav>
      @if (state().userName) {
        <div data-slot="sidebar-foot">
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
      }
      @if (state().resizable) {
        <div data-slot="sidebar-rail" role="separator" tabindex="0" aria-orientation="vertical" aria-label="Sidebar width" [attr.aria-valuenow]="state().width" [attr.aria-valuemin]="state().minWidth" [attr.aria-valuemax]="state().maxWidth"></div>
      }
      <span data-slot="sidebar-tip" aria-hidden="true"></span>
    </aside>
  `,
})
export class Sidebar {
  readonly groups = input<SidebarGroup[]>()
  readonly value = input<string>()
  readonly variant = input<SidebarVariant>()
  readonly side = input<'left' | 'right'>()
  readonly collapsed = input<boolean>()
  readonly collapse = input<'icons' | 'hidden' | 'none'>()
  readonly submenu = input<'unfold' | 'drill'>()
  readonly resizable = input<boolean>()
  readonly width = input<number>()
  readonly minWidth = input<number>()
  readonly maxWidth = input<number>()
  readonly shortcut = input<string>()
  readonly brand = input<string>()
  readonly logo = input<string>()
  readonly search = input<string>()
  readonly workspaces = input<SidebarChoice[]>()
  readonly workspace = input<string>()
  readonly user = input<SidebarUser>()
  readonly collapseBelow = input<number>()
  readonly phone = input<'bar' | 'drawer'>()
  readonly valueChange = output<SidebarChange>()
  readonly collapsedChange = output<{ collapsed: boolean }>()
  readonly widthChange = output<{ width: number }>()
  readonly workspaceChange = output<{ value: string }>()
  readonly action = output<{ value: string; from: 'item' | 'account' }>()
  /** The class on <us-sidebar>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSidebar({
    groups: undefined,
    value: undefined,
    variant: undefined,
    side: undefined,
    collapsed: undefined,
    collapse: undefined,
    submenu: undefined,
    resizable: undefined,
    width: undefined,
    minWidth: undefined,
    maxWidth: undefined,
    shortcut: undefined,
    brand: undefined,
    logo: undefined,
    search: undefined,
    workspaces: undefined,
    workspace: undefined,
    user: undefined,
    collapseBelow: undefined,
    phone: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
    onCollapsedChange: (event) => this.collapsedChange.emit(event),
    onWidthChange: (event) => this.widthChange.emit(event),
    onWorkspaceChange: (event) => this.workspaceChange.emit(event),
    onAction: (event) => this.action.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setGroups(this.groups()))
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setVariant(this.variant()))
    effect(() => this.controller.setSide(this.side()))
    effect(() => this.controller.setCollapsed(this.collapsed()))
    effect(() => this.controller.setCollapse(this.collapse()))
    effect(() => this.controller.setSubmenu(this.submenu()))
    effect(() => this.controller.setResizable(this.resizable()))
    effect(() => this.controller.setWidth(this.width()))
    effect(() => this.controller.setMinWidth(this.minWidth()))
    effect(() => this.controller.setMaxWidth(this.maxWidth()))
    effect(() => this.controller.setShortcut(this.shortcut()))
    effect(() => this.controller.setBrand(this.brand()))
    effect(() => this.controller.setLogo(this.logo()))
    effect(() => this.controller.setSearch(this.search()))
    effect(() => this.controller.setWorkspaces(this.workspaces()))
    effect(() => this.controller.setWorkspace(this.workspace()))
    effect(() => this.controller.setUser(this.user()))
    effect(() => this.controller.setCollapseBelow(this.collapseBelow()))
    effect(() => this.controller.setPhone(this.phone()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="sidebar"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sidebar', controller: this.controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar, or bring it back.','filter':'Show only the items whose name holds these words; pass an empty string for all.','move':'Switch to another workspace: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
