'use client'
// Generated from registry/device-frame/device-frame.spec.mjs: edit the spec, then run `pnpm generate`.
// An iPhone, an Android phone or a browser window around whatever you put inside, for screenshots and live demos.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createDeviceFrame, type Device } from '@uispace/core/device-frame'

export interface DeviceFrameProps {
  device?: Device
  url?: string

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function DeviceFrame(props: DeviceFrameProps) {
  const [controller] = useState(() => createDeviceFrame({ device: props.device, url: props.url }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setDevice(props.device), [controller, props.device])
  useEffect(() => controller.setUrl(props.url), [controller, props.url])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'device-frame', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="device-frame" data-us="" ref={root} data-device={state.device} className={props.className}>
      {state.device === 'browser' ? (
        <div data-slot="device-frame-bar">
          <span data-slot="device-frame-dots" aria-hidden="true"></span>
          <span data-slot="device-frame-url">{state.url}</span>
        </div>
      ) : (
        <span data-slot="device-frame-notch" aria-hidden="true"></span>
      )}
      <div data-slot="device-frame-screen">{props.children}</div>
    </div>
  )
}
