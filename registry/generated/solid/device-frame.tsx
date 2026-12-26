// Generated from registry/device-frame/device-frame.spec.mjs: edit the spec, then run `pnpm generate`.
// An iPhone, an Android phone or a browser window around whatever you put inside, for screenshots and live demos.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createDeviceFrame, type Device } from '@uispace/core/device-frame'

export interface DeviceFrameProps {
  device?: Device
  url?: string

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function DeviceFrame(props: DeviceFrameProps) {
  const controller = createDeviceFrame({
    device: props.device,
    url: props.url,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.device, (value) => controller.setDevice(value))
  createEffect(() => props.url, (value) => controller.setUrl(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'device-frame', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="device-frame" data-us="" ref={root} data-device={state().device} class={props.class}>
      <Show when={state().device === 'browser'} fallback={<span data-slot="device-frame-notch" aria-hidden="true"></span>}>
        <div data-slot="device-frame-bar">
          <span data-slot="device-frame-dots" aria-hidden="true"></span>
          <span data-slot="device-frame-url">{state().url}</span>
        </div>
      </Show>
      <div data-slot="device-frame-screen">{props.children}</div>
    </div>
  )
}
