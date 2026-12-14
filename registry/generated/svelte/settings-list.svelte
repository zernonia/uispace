<script lang="ts">
  // Generated from registry/settings-list/settings-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // A settings list of switches and choices in groups, each change confirmed with a small “Saved” that fades in beside it.
  import { onMount, untrack } from 'svelte'
  import { createSettingsList, type SettingsGroup } from '@uispace/core/settings-list'

  let { groups, onchange }: {
    groups: SettingsGroup[]
    onchange?: (event: { id: string; value: boolean | string }) => void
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

<div data-slot="settings-list" bind:this={root}>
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
            <span data-slot="settings-list-choice" role="radiogroup" aria-label={s.label}>
              {#each s.options as o (o.id)}
                <button type="button" role="radio" aria-checked={o.on ? 'true' : 'false'} onclick={() => controller.choose(s.id, o.id)}>{o.label}</button>
              {/each}
            </span>
          {/if}
        </div>
      {/each}
    </section>
  {/each}
</div>
