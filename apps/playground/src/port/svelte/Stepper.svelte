<script lang="ts">
  import { clamp, holding, keyed } from '../stepper-core'

  interface Props {
    value?: number; defaultValue?: number; min?: number; max?: number; step?: number; label: string
    /** Show the − and + buttons. On unless you say no. */
    buttons?: boolean
    onChange?: (value: number) => void
  }
  let { value, defaultValue = 0, min = 0, max = 10, step = 1, label, buttons = true, onChange }: Props = $props()

  let inner = $state(defaultValue)
  const shown = $derived(value ?? inner)
  function go(to: number) {
    const next = clamp(to, { min, max })
    if (next === shown) return
    inner = next
    onChange?.(next)
  }
  const less = holding(() => go(shown - step)), more = holding(() => go(shown + step))
  $effect(() => () => { less.stop(); more.stop() })
  function keys(e: KeyboardEvent) {
    const to = keyed(e.key, { shown, min, max, step })
    if (to === undefined) return
    e.preventDefault()
    go(to)
  }
</script>

<div class="stepper">
  {#if buttons}<button type="button" tabindex="-1" aria-label="Less, {label}" aria-disabled={shown <= min} onpointerdown={less.start} onpointerup={less.stop} onpointerleave={less.stop} onpointercancel={less.stop} onclick={(e) => e.detail === 0 && go(shown - step)}>−</button>{/if}
  <span role="spinbutton" tabindex="0" aria-label={label} aria-valuenow={shown} aria-valuemin={min} aria-valuemax={max} onkeydown={keys}>{shown}</span>
  {#if buttons}<button type="button" tabindex="-1" aria-label="More, {label}" aria-disabled={shown >= max} onpointerdown={more.start} onpointerup={more.stop} onpointerleave={more.stop} onpointercancel={more.stop} onclick={(e) => e.detail === 0 && go(shown + step)}>+</button>{/if}
</div>
