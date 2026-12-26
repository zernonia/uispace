<script lang="ts">
  // Generated from registry/weather-card/weather-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A weather card with an animated sky (turning sun, falling rain, drifting snow), the temperature in °C or °F, and the next hours with a bar for how warm each is.
  import { onMount, untrack } from 'svelte'
  import { createWeatherCard, type Sky, type WeatherHour } from '@uispace/core/weather-card'

  let { city, temp, sky, high, low, hours, unit, class: className }: {
    city: string
    temp: number
    sky: Sky
    high: number
    low: number
    hours?: WeatherHour[]
    unit?: 'c' | 'f'
    class?: string
  } = $props()

  const controller = createWeatherCard({
    city: untrack(() => city),
    temp: untrack(() => temp),
    sky: untrack(() => sky),
    high: untrack(() => high),
    low: untrack(() => low),
    hours: untrack(() => hours),
    unit: untrack(() => unit),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setCity(city))
  $effect(() => controller.setTemp(temp))
  $effect(() => controller.setSky(sky))
  $effect(() => controller.setHigh(high))
  $effect(() => controller.setLow(low))
  $effect(() => controller.setHours(hours))
  $effect(() => controller.setUnit(unit))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'weather-card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<article data-slot="weather-card" data-us="" bind:this={root} data-sky={view.sky} class={className}>
  <div data-slot="weather-card-sky" aria-hidden="true">
    <span data-slot="weather-card-sun"></span>
    <span data-slot="weather-card-cloud"></span>
    {#each view.drops as d (d.id)}
      <i data-slot="weather-card-drop" style:--i={d.i}></i>
    {/each}
  </div>
  <header data-slot="weather-card-head">
    <div><h3>{view.city}</h3><p>{view.condition}</p></div>
    <div data-slot="weather-card-unit" role="group" aria-label="Unit">
      <button type="button" aria-pressed={view.c ? 'true' : 'false'} onclick={() => controller.setUnitTo('c')}>°C</button>
      <button type="button" aria-pressed={view.f ? 'true' : 'false'} onclick={() => controller.setUnitTo('f')}>°F</button>
    </div>
  </header>
  <p data-slot="weather-card-temp">{view.temp}</p>
  <p data-slot="weather-card-range">{view.range}</p>
  <ol data-slot="weather-card-hours">
    {#each view.hours as h (h.id)}
      <li data-sky={h.sky} style:--warmth={h.warmth} style:--i={h.i}>
        <small>{h.time}</small>
        <span data-slot="weather-card-glyph" aria-hidden="true"></span>
        <span data-slot="weather-card-bar" aria-hidden="true"></span>
        <b>{h.temp}</b>
      </li>
    {/each}
  </ol>
</article>
