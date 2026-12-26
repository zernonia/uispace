'use client'
// Generated from registry/limelight-nav/limelight-nav.spec.mjs: edit the spec, then run `pnpm generate`.
// A bar of icon tabs with a lamp over the active one; the lamp and its cone of light glide to whichever you pick.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createLimelightNav, type LimelightItem } from '@uispace/core/limelight-nav'

export interface LimelightNavProps {
  items: LimelightItem[]
  value?: string
  onValueChange?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function LimelightNav(props: LimelightNavProps) {
  const [controller] = useState(() => createLimelightNav({ items: props.items, value: props.value }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['nav']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'limelight-nav', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <nav data-slot="limelight-nav" data-us="" ref={root} className={props.className}>
      <span data-slot="limelight-nav-light" aria-hidden="true"></span>
      {state.tabs.map((tab) => (
        <button key={tab.id} type="button" data-slot="limelight-nav-tab" data-id={tab.id} aria-label={tab.label} aria-current={tab.active ? 'page' : undefined} onClick={() => controller.select(tab.id)}>
          <span data-slot="limelight-nav-icon" aria-hidden="true">{tab.icon}</span>
        </button>
      ))}
    </nav>
  )
}
