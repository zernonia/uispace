<script lang="ts">
  // Generated from registry/schedule-editor/schedule-editor.spec.mjs: edit the spec, then run `pnpm generate`.
  // Pick when something repeats in plain choices, read it back as a sentence, and get the cron rule. Shows the next runs too.
  import { onMount, untrack } from 'svelte'
  import { createScheduleEditor } from '@uispace/core/schedule-editor'

  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'

  let { value, label, runs, from, onvaluechange, class: className }: {
    value?: string
    label?: string
    runs?: number
    from?: string
    onvaluechange?: (event: { value: string; text: string }) => void
    class?: string
  } = $props()

  const controller = createScheduleEditor({
    value: untrack(() => value),
    label: untrack(() => label),
    runs: untrack(() => runs),
    from: untrack(() => from),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setRuns(runs))
  $effect(() => controller.setFrom(from))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'schedule-editor', controller: controller, agent: {'actions':{'repeat':'How often it runs: pass \'hour\', \'day\', \'week\' or \'month\'.','day':'Add or drop a weekday: pass 0 (Sunday) to 6 (Saturday).','at':'The time of day: pass \'HH:MM\'.','minutePast':'For hourly runs, the minute past the hour: pass 0 to 59.','onDate':'For monthly runs, the day of the month: pass 1 to 31.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="schedule-editor" role="group" data-us="" bind:this={root} aria-label={view.label} class={className}>
  <div data-slot="schedule-editor-row">
    <span data-slot="schedule-editor-label">Every</span>
    <SegmentedControl data-part="schedule-editor-every" aria-label="Repeat every" value={view.every} onValueChange={($value: any) => controller.repeat($value)}>
      <SegmentedControlIndicator></SegmentedControlIndicator>
      {#each view.choices as x (x.id)}
        <SegmentedControlItem value={x.id}>{x.label}</SegmentedControlItem>
      {/each}
    </SegmentedControl>
  </div>
  {#if view.showDays}
    <div data-slot="schedule-editor-row">
      <span data-slot="schedule-editor-label">On</span>
      <div data-slot="schedule-editor-days" role="group" aria-label="Days">
        {#each view.days as d (d.id)}
          <button type="button" data-slot="schedule-editor-day" aria-label={d.name} aria-pressed={d.on ? 'true' : 'false'} onclick={() => controller.day(d.id)}>{d.short}</button>
        {/each}
      </div>
    </div>
  {/if}
  {#if view.showDate}
    <div data-slot="schedule-editor-row">
      <span data-slot="schedule-editor-label">On day</span>
      <input data-slot="schedule-editor-field" data-field="date" type="number" min="1" max="31" aria-label="Day of the month" />
      {#if view.late}
        <small>Shorter months are skipped.</small>
      {/if}
    </div>
  {/if}
  {#if view.showTime}
    <div data-slot="schedule-editor-row">
      <span data-slot="schedule-editor-label">At</span>
      <input data-slot="schedule-editor-field" data-field="time" type="time" aria-label="Time" />
    </div>
  {/if}
  {#if view.showMinute}
    <div data-slot="schedule-editor-row">
      <span data-slot="schedule-editor-label">At</span>
      <input data-slot="schedule-editor-field" data-field="minute" type="number" min="0" max="59" aria-label="Minutes past the hour" />
      <small>minutes past the hour</small>
    </div>
  {/if}
  <footer data-slot="schedule-editor-foot">
    <p data-slot="schedule-editor-text" aria-live="polite">{view.text}</p>
    <code data-slot="schedule-editor-rule">{view.rule}</code>
    <ol data-slot="schedule-editor-runs" aria-label="Next runs">
      {#each view.runs as r (r.id)}
        <li style:--i={r.i}><span>{r.day}</span><b>{r.time}</b></li>
      {/each}
    </ol>
  </footer>
</section>
