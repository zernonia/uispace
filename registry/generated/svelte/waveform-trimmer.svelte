<script lang="ts">
  // Generated from registry/waveform-trimmer/waveform-trimmer.spec.mjs: edit the spec, then run `pnpm generate`.
  // Trim a sound on its own waveform: pull two handles, keep the piece or cut it out, hear exactly that on a loop, and take it as a file.
  import { onMount, untrack } from 'svelte'
  import { createWaveformTrimmer, type TrimChange } from '@uispace/core/waveform-trimmer'

  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'

  let { src, name, start, end, cut, loop, minLength, onchange, onsave, class: className }: {
    src: string | Blob
    name?: string
    start?: number
    end?: number
    cut?: boolean
    loop?: boolean
    minLength?: number
    onchange?: (event: TrimChange) => void
    onsave?: (event: TrimChange & { file: Blob; name: string }) => void
    class?: string
  } = $props()

  const controller = createWaveformTrimmer({
    src: untrack(() => src),
    name: untrack(() => name),
    start: untrack(() => start),
    end: untrack(() => end),
    cut: untrack(() => cut),
    loop: untrack(() => loop),
    minLength: untrack(() => minLength),
    onChange: (event) => onchange?.(event),
    onSave: (event) => onsave?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSrc(src))
  $effect(() => controller.setName(name))
  $effect(() => controller.setStart(start))
  $effect(() => controller.setEnd(end))
  $effect(() => controller.setCut(cut))
  $effect(() => controller.setLoop(loop))
  $effect(() => controller.setMinLength(minLength))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'waveform-trimmer', controller: controller, agent: {'actions':{'trim':'Set both ends in seconds: pass the start and the end.','mode':'Pass \'keep\' to keep what is between the handles, or \'cut\' to take it out.','toggle':'Play or stop the result.','toggleLoop':'Loop the result, or play it once.','save':'Make the file: it arrives in the save event.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="waveform-trimmer" role="group" data-us="" bind:this={root} aria-label={view.summary} data-status={view.status} data-cut={view.cut ? '' : undefined} data-playing={view.playing ? '' : undefined} data-holding={view.holding !== '' ? '' : undefined} class={className} style:--a={view.a} style:--b={view.b}>
  <header data-slot="waveform-trimmer-head">
    <span><b>{view.name}</b><small>{view.full}</small></span>
    <SegmentedControl data-part="waveform-trimmer-modes" aria-label="What to do with the piece" value={view.mode} onValueChange={($value: any) => controller.mode($value)}>
      <SegmentedControlIndicator></SegmentedControlIndicator>
      <SegmentedControlItem value="keep">Keep</SegmentedControlItem>
      <SegmentedControlItem value="cut">Cut out</SegmentedControlItem>
    </SegmentedControl>
  </header>
  <div data-slot="waveform-trimmer-track">
    <svg data-slot="waveform-trimmer-wave" viewBox="0 0 96 100" preserveAspectRatio="none" aria-hidden="true"><path d={view.path}></path></svg>
    <svg data-slot="waveform-trimmer-wave" data-in="" viewBox="0 0 96 100" preserveAspectRatio="none" aria-hidden="true"><path d={view.path}></path></svg>
    <div data-slot="waveform-trimmer-piece" aria-hidden="true"></div>
    <div data-slot="waveform-trimmer-handle" data-handle="start" role="slider" tabindex="0" aria-label="Start" aria-orientation="horizontal" aria-valuenow={view.startNow} aria-valuemin={0} aria-valuemax={view.startMax} aria-valuetext={view.startText} data-held={view.holding === 'start' ? '' : undefined}>
      <i aria-hidden="true"></i>
      <span aria-hidden="true">{view.start}</span>
    </div>
    <div data-slot="waveform-trimmer-handle" data-handle="end" role="slider" tabindex="0" aria-label="End" aria-orientation="horizontal" aria-valuenow={view.endNow} aria-valuemin={view.endMin} aria-valuemax={view.max} aria-valuetext={view.endText} data-held={view.holding === 'end' ? '' : undefined}>
      <i aria-hidden="true"></i>
      <span aria-hidden="true">{view.end}</span>
    </div>
    <div data-slot="waveform-trimmer-playhead" aria-hidden="true"></div>
    {#if !view.ready}
      <p data-slot="waveform-trimmer-wait" role="status">{view.message}</p>
    {/if}
  </div>
  <footer data-slot="waveform-trimmer-foot">
    <button type="button" data-slot="waveform-trimmer-play" aria-label={view.playing ? 'Stop' : 'Play the result'} disabled={!view.ready} onclick={() => controller.toggle()}>
      {#if view.playing}
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.500 4.500h7v7h-7z"></path></svg>
      {:else}
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.200v9.600L12.800 8Z"></path></svg>
      {/if}
    </button>
    <button type="button" data-slot="waveform-trimmer-loop" aria-label="Loop" aria-pressed={view.loop ? 'true' : 'false'} onclick={() => controller.toggleLoop()}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8.500V7a3 3 0 0 1 3-3h6.500"></path>
        <path d="m10.500 2 2 2-2 2"></path>
        <path d="M13 7.500V9a3 3 0 0 1-3 3H3.500"></path>
        <path d="m5.500 14-2-2 2-2"></path>
      </svg>
    </button>
    <span data-slot="waveform-trimmer-length"><small>Result</small><b>{view.length}</b></span>
    <button type="button" data-slot="button" data-variant="solid" disabled={!view.ready} onclick={() => controller.save()}>Save clip</button>
  </footer>
</section>
