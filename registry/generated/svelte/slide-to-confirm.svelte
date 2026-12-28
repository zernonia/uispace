<script lang="ts">
  // Generated from registry/slide-to-confirm/slide-to-confirm.spec.mjs: edit the spec, then run `pnpm generate`.
  // For payments, deletes and anything that can’t be taken back: slide the handle across, or hold until it fills. Let go early and it springs back.
  import { onMount, untrack } from 'svelte'
  import { createSlideToConfirm, type ConfirmMode, type ConfirmStatus } from '@uispace/core/slide-to-confirm'

  let { label, mode, tone, status, pendingLabel, doneLabel, failedLabel, holdFor, disabled, onconfirm, class: className }: {
    label?: string
    mode?: ConfirmMode
    tone?: 'primary' | 'danger'
    status?: ConfirmStatus
    pendingLabel?: string
    doneLabel?: string
    failedLabel?: string
    holdFor?: number
    disabled?: boolean
    onconfirm?: (event: { mode: ConfirmMode }) => void
    class?: string
  } = $props()

  const controller = createSlideToConfirm({
    label: untrack(() => label),
    mode: untrack(() => mode),
    tone: untrack(() => tone),
    status: untrack(() => status),
    pendingLabel: untrack(() => pendingLabel),
    doneLabel: untrack(() => doneLabel),
    failedLabel: untrack(() => failedLabel),
    holdFor: untrack(() => holdFor),
    disabled: untrack(() => disabled),
    onConfirm: (event) => onconfirm?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLabel(label))
  $effect(() => controller.setMode(mode))
  $effect(() => controller.setTone(tone))
  $effect(() => controller.setStatus(status))
  $effect(() => controller.setPendingLabel(pendingLabel))
  $effect(() => controller.setDoneLabel(doneLabel))
  $effect(() => controller.setFailedLabel(failedLabel))
  $effect(() => controller.setHoldFor(holdFor))
  $effect(() => controller.setDisabled(disabled))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'slide-to-confirm', controller: controller, agent: {'actions':{'reset':'Make it ready to be confirmed again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="slide-to-confirm" data-us="" bind:this={root} data-mode={view.mode} data-tone={view.tone} data-status={view.status} data-armed={view.armed ? '' : undefined} data-disabled={view.disabled ? '' : undefined} class={className}>
  <div data-slot="slide-to-confirm-track">
    <span data-slot="slide-to-confirm-label" aria-hidden="true">{view.armed ? view.hint : view.said}</span>
    <span data-slot="slide-to-confirm-fill" aria-hidden="true">
      <span data-slot="slide-to-confirm-label">{view.armed ? view.hint : view.said}</span>
    </span>
    <button type="button" data-slot="slide-to-confirm-thumb" aria-label={view.label} disabled={view.disabled} aria-disabled={view.busy ? 'true' : undefined}>
      <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="go">
        <path d="m5 4.500 5.500 5.500L5 15.500M10.500 4.500 16 10l-5.500 5.500"></path>
      </svg>
      <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="wait"><path d="M10 3a7 7 0 1 0 7 7"></path></svg>
      <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="done"><path d="m4.500 10.500 3.800 3.800 7.500-8.300"></path></svg>
      <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="failed"><path d="m5.500 5.500 9 9M14.500 5.500l-9 9"></path></svg>
    </button>
  </div>
  <span data-slot="sr-only" role="status">{view.live}</span>
</div>
