'use client'
// Generated from registry/cta-download/cta-download.spec.mjs: edit the spec, then run `pnpm generate`.
// A download call to action: choose the platform and the button fills like a progress bar before saying the download started, beside a floating app icon.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createCtaDownload, type Platform } from '@uispace/core/blocks/cta-download'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'

export interface CtaDownloadProps {
  heading: string
  subheading?: string
  app?: string
  version?: string
  platforms: Platform[]
  onDownload?: (event: { platform: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CtaDownload(props: CtaDownloadProps) {
  const [controller] = useState(() => createCtaDownload({ heading: props.heading, subheading: props.subheading, app: props.app, version: props.version, platforms: props.platforms }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onDownload: props.onDownload })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setApp(props.app), [controller, props.app])
  useEffect(() => controller.setVersion(props.version), [controller, props.version])
  useEffect(() => controller.setPlatforms(props.platforms), [controller, props.platforms])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'cta-download', controller: controller, agent: {'actions':{'choose':'Choose the platform: pass its id.','download':'Start the download for the chosen platform.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="cta-download" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="cta-download-panel">
        <div data-slot="cta-download-icon" aria-hidden="true"><b>{state.mark}</b></div>
        <div data-slot="cta-download-copy">
          <h2>{state.heading}</h2>
          <p>{state.subheading}</p>
          <SegmentedControl data-part="cta-download-platforms" aria-label="Platform" value={state.platformPick} onValueChange={($value: any) => controller.choose($value)}>
            <SegmentedControlIndicator></SegmentedControlIndicator>
            {state.platforms.map((x) => (
              <SegmentedControlItem key={x.id} value={x.id}>{x.label}</SegmentedControlItem>
            ))}
          </SegmentedControl>
          <button type="button" data-slot="cta-download-button" data-busy={state.busy ? '' : undefined} data-done={state.done ? '' : undefined} onClick={() => controller.download()}>
            <i aria-hidden="true"></i>
            <span aria-live="polite">{state.label}</span>
          </button>
          <small data-slot="cta-download-meta">
            {state.app}
            {state.version ? (
              <span>{' '}{state.version}</span>
            ) : null}
            {state.detail ? (
              <span>{' · '}{state.detail}</span>
            ) : null}
          </small>
        </div>
      </div>
    </section>
  )
}
