<script lang="ts">
  // Generated from registry/weather-board/weather-board.spec.mjs: edit the spec, then run `pnpm generate`.
  // Weather for a few cities: pick one for its weather card and a chart of the hours ahead.
  import { onMount, untrack } from 'svelte'
  import { createWeatherBoard, type CityWeather } from '@uispace/core/blocks/weather-board'
  import PillTabs from './pill-tabs.svelte'
  import WeatherCard from './weather-card.svelte'
  import LineChart from './line-chart.svelte'

  let { heading, subheading, cities, unit, city, oncitychange, class: className }: {
    heading?: string
    subheading?: string
    cities: CityWeather[]
    unit?: 'c' | 'f'
    city?: string
    oncitychange?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createWeatherBoard({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    cities: untrack(() => cities),
    unit: untrack(() => unit),
    city: untrack(() => city),
    onCityChange: (event) => oncitychange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setCities(cities))
  $effect(() => controller.setUnit(unit))
  $effect(() => controller.setCity(city))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'weather-board', controller: controller, agent: {'actions':{'city':'Show a city’s weather: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="weather-board" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <PillTabs items={view.tabs} value={view.cityId} onchange={($event) => controller.city($event.item.id)} />
  <div data-slot="weather-board-grid">
    <WeatherCard city={view.city} temp={view.temp} sky={view.sky} high={view.high} low={view.low} hours={view.hours} unit={view.unit} />
    <article data-slot="block-panel" data-panel="hours">
      <header data-slot="block-panel-head"><h3>Next hours</h3></header>
      <LineChart data={view.temps} />
      <p data-slot="block-note">{view.summary}</p>
    </article>
  </div>
</section>
