<script lang="ts">
  // Generated from registry/settings-list/settings-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // A settings list of switches and choices in groups, each change confirmed with a small “Saved” that fades in beside it.
  import { onMount, untrack } from 'svelte'
  import { createSettingsList, type SettingsGroup } from '@uispace/core/settings-list'

  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'

  let { groups, onchange, class: className }: {
    groups: SettingsGroup[]
    onchange?: (event: { id: string; value: boolean | string }) => void
    class?: string
  } = $props()

  const controller = createSettingsList({
    groups: untrack(() => groups),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setGroups(groups))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-list', controller: controller, agent: {'actions':{'flip':'Switch a setting on or off: pass its id.','choose':'Set a choice: pass the setting id and the value.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="settings-list" data-us="" bind:this={root} class={className}>
  {#each view.groups as g (g.id)}
    <section data-slot="settings-list-group">
      <h4>{g.label}</h4>
      {#each g.items as s (s.id)}
        <div data-slot="settings-list-row" style:--i={s.i}>
          <span data-slot="settings-list-text">
            <b>
              {s.label}
              {#if s.saved}
                <em data-slot="settings-list-saved" role="status">Saved</em>
              {/if}
            </b>
            <small>{s.text}</small>
          </span>
          {#if s.isSwitch}
            <button type="button" role="switch" data-slot="settings-list-switch" aria-checked={s.on ? 'true' : 'false'} aria-label={s.label} onclick={() => controller.flip(s.id)}><i></i></button>
          {/if}
          {#if s.isChoice}
            <SegmentedControl data-part="settings-list-choice" aria-label={s.label} value={s.pick} onValueChange={($value: any) => controller.choose(s.id, $value)}>
              <SegmentedControlIndicator></SegmentedControlIndicator>
              {#each s.options as o (o.id)}
                <SegmentedControlItem value={o.id}>{o.label}</SegmentedControlItem>
              {/each}
            </SegmentedControl>
          {/if}
        </div>
      {/each}
    </section>
  {/each}
</div>
