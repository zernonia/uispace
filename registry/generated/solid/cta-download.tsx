// Generated from registry/cta-download/cta-download.spec.mjs: edit the spec, then run `pnpm generate`.
// A download call to action: choose the platform and the button fills like a progress bar before saying the download started, beside a floating app icon.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCtaDownload, type Platform } from '@uispace/core/blocks/cta-download'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control'

export interface CtaDownloadProps {
  heading: string
  subheading?: string
  app?: string
  version?: string
  platforms: Platform[]
  onDownload?: (event: { platform: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CtaDownload(props: CtaDownloadProps) {
  const controller = createCtaDownload({
    heading: props.heading,
    subheading: props.subheading,
    app: props.app,
    version: props.version,
    platforms: props.platforms,
    onDownload: (event) => props.onDownload?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.app, (value) => controller.setApp(value))
  createEffect(() => props.version, (value) => controller.setVersion(value))
  createEffect(() => props.platforms, (value) => controller.setPlatforms(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-download', controller: controller, agent: {'actions':{'choose':'Choose the platform: pass its id.','download':'Start the download for the chosen platform.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="cta-download" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="cta-download-panel">
        <div data-slot="cta-download-icon" aria-hidden="true"><b>{state().mark}</b></div>
        <div data-slot="cta-download-copy">
          <h2>{state().heading}</h2>
          <p>{state().subheading}</p>
          <SegmentedControl data-part="cta-download-platforms" aria-label="Platform" value={state().platformPick} onValueChange={($value: any) => controller.choose($value)}>
            <SegmentedControlIndicator></SegmentedControlIndicator>
            <For each={state().platforms} keyed={(x: any) => x.id}>
              {(x$: () => any) => (
                <SegmentedControlItem value={x$().id}>{x$().label}</SegmentedControlItem>
              )}
            </For>
          </SegmentedControl>
          <button type="button" data-slot="cta-download-button" data-busy={state().busy ? '' : undefined} data-done={state().done ? '' : undefined} onClick={() => controller.download()}>
            <i aria-hidden="true"></i>
            <span aria-live="polite">{state().label}</span>
          </button>
          <small data-slot="cta-download-meta">
            {state().app}
            <Show when={state().version}>
              <span>{' '}{state().version}</span>
            </Show>
            <Show when={state().detail}>
              <span>{' · '}{state().detail}</span>
            </Show>
          </small>
        </div>
      </div>
    </section>
  )
}
