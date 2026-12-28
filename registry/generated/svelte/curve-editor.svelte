<script lang="ts">
  // Generated from registry/curve-editor/curve-editor.spec.mjs: edit the spec, then run `pnpm generate`.
  // Draw an easing or shape a spring by hand, see it move the moment you let go, and copy the CSS.
  import { onMount, untrack } from 'svelte'
  import { createCurveEditor, type Bezier, type CurveMode, type CurveValue } from '@uispace/core/curve-editor'
  import NumberScrubber from './number-scrubber.svelte'
  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'
  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { mode, bezier, bounce, duration, label, onchange, class: className }: {
    mode?: CurveMode
    bezier?: Bezier
    bounce?: number
    duration?: number
    label?: string
    onchange?: (event: CurveValue) => void
    class?: string
  } = $props()

  const controller = createCurveEditor({
    mode: untrack(() => mode),
    bezier: untrack(() => bezier),
    bounce: untrack(() => bounce),
    duration: untrack(() => duration),
    label: untrack(() => label),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setMode(mode))
  $effect(() => controller.setBezier(bezier))
  $effect(() => controller.setBounce(bounce))
  $effect(() => controller.setDuration(duration))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'curve-editor', controller: controller, agent: {'actions':{'mode':'Pass \'bezier\' or \'spring\'.','preset':'Take a ready-made curve: \'out\', \'in-out\', \'over\', \'wind-up\' or \'in\' for a bezier; \'smooth\', \'snappy\', \'bouncy\' or \'wobbly\' for a spring.','time':'Set how long it takes, in milliseconds.','bounciness':'Set a spring’s bounce, 0 to 85.','play':'Play it.','copy':'Copy the CSS.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="curve-editor" data-us="" bind:this={root} aria-label={view.label} data-mode={view.mode} class={className}>
  <header data-slot="curve-editor-head">
    <b>{view.label}</b>
    <SegmentedControl data-part="curve-editor-modes" aria-label="Kind of curve" value={view.mode} onValueChange={($value: any) => controller.mode($value)}>
      <SegmentedControlIndicator></SegmentedControlIndicator>
      <SegmentedControlItem value="bezier">Bezier</SegmentedControlItem>
      <SegmentedControlItem value="spring">Spring</SegmentedControlItem>
    </SegmentedControl>
  </header>
  <div data-slot="curve-editor-graph">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path data-line="edge" d={'M0 ' + view.zero + 'H100M0 ' + view.one + 'H100'}></path>
      {#if !view.spring}
        <path data-line="arm" d={view.arm1 + view.arm2}></path>
      {/if}
      <path data-line="curve" d={view.path}></path>
    </svg>
    <i data-slot="curve-editor-dot" aria-hidden="true"></i>
    {#if !view.spring}
      <button type="button" data-slot="curve-editor-handle" data-handle="a" role="slider" aria-label="Start handle" aria-valuenow="0" aria-valuetext={view.aText} style:--x={view.ax} style:--y={view.ay}></button>
    {/if}
    {#if !view.spring}
      <button type="button" data-slot="curve-editor-handle" data-handle="b" role="slider" aria-label="End handle" aria-valuenow="0" aria-valuetext={view.bText} style:--x={view.bx} style:--y={view.by}></button>
    {/if}
    {#if view.spring}
      <button type="button" data-slot="curve-editor-handle" data-handle="s" role="slider" aria-label="Spring" aria-valuenow="0" aria-valuetext={view.sText} style:--x={view.sx} style:--y={view.sy}></button>
    {/if}
  </div>
  <button type="button" data-slot="curve-editor-stage" aria-label="Play it again" onclick={() => controller.play()}>
    <i data-slot="curve-editor-ball"></i>
    <i data-slot="curve-editor-tile"></i>
    <i data-slot="curve-editor-turn"></i>
  </button>
  <RadioGroup data-part="curve-editor-presets" data-variant="tiles" aria-label="Ready-made curves" value={view.preset} onValueChange={($value: any) => controller.preset($value)}>
    {#each view.presets as p (p.id)}
      <Radio value={p.id}>
        <svg viewBox="-1 -6 26 32" aria-hidden="true"><path d={p.path}></path></svg>
        <span>{p.label}</span>
      </Radio>
    {/each}
  </RadioGroup>
  <div data-slot="curve-editor-numbers">
    <NumberScrubber label="Duration" unit="ms" value={view.duration} min={100} max={3000} step={10} onvaluechange={($event) => controller.time($event.value)} />
    {#if view.spring}
      <NumberScrubber label="Bounce" unit="%" value={view.bounce} min={0} max={85} onvaluechange={($event) => controller.bounciness($event.value)} />
    {/if}
  </div>
  <div data-slot="curve-editor-css">
    <code>{view.css}</code>
    <button type="button" data-slot="button" data-variant="solid" data-size="sm" onclick={() => controller.copy()}>{view.copyLabel}</button>
  </div>
</section>
