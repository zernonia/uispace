// Device frame: an iPhone, an Android phone or a browser window around whatever you put in
// it, for screenshots and live demos on landing pages.
import { createView } from './view'

export type Device = 'iphone' | 'android' | 'browser'

export function createDeviceFrame(options: { device?: Device; url?: string }) {
  return createView<{ device?: Device; url?: string }>({ device: options.device ?? 'iphone', url: options.url ?? 'uispace.dev' })
}
