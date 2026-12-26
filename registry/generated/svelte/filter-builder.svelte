<script lang="ts">
  // Generated from registry/filter-builder/filter-builder.spec.mjs: edit the spec, then run `pnpm generate`.
  // Rules people can build themselves: a field, a condition and a value, joined by and / or, in groups inside groups. A small helper runs the result over your rows.
  import { onMount, untrack } from 'svelte'
  import { createFilterBuilder, type FilterField, type FilterGroup } from '@uispace/core/filter-builder'

  let { fields, value, depth, onvaluechange, class: className }: {
    fields: FilterField[]
    value?: FilterGroup
    depth?: number
    onvaluechange?: (event: { value: FilterGroup; count: number }) => void
    class?: string
  } = $props()

  const controller = createFilterBuilder({
    fields: untrack(() => fields),
    value: untrack(() => value),
    depth: untrack(() => depth),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setFields(fields))
  $effect(() => controller.setValue(value))
  $effect(() => controller.setDepth(depth))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'filter-builder', controller: controller, agent: {'actions':{'addRule':'Add a rule: pass the group id, or \'root\'.','addGroup':'Add a group of rules: pass the group id it goes in, or \'root\'.','remove':'Remove a rule or a group: pass its id.','toggleJoin':'Switch a group between \'and\' and \'or\': pass its id.','clear':'Remove every rule.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="filter-builder" role="group" aria-label="Filters" data-us="" bind:this={root} class={className}>
  <ul data-slot="filter-builder-rows">
    {#each view.rows as r (r.id)}
      <li data-slot="filter-builder-row" data-level={r.level} data-start={r.start} data-end={r.end}>
        <div data-slot="filter-builder-line" data-group={r.group ? '' : undefined}>
          {#if r.canJoin}
            <button type="button" data-slot="filter-builder-join" aria-label={r.joinLabel} onclick={() => controller.toggleJoin(r.joinId)}>{r.lead}</button>
          {:else}
            <span data-slot="filter-builder-lead">{r.lead}</span>
          {/if}
          {#if r.group}
            <span data-slot="filter-builder-group">{r.name}</span>
          {:else}
            <div data-slot="filter-builder-fields">
              <span data-slot="filter-builder-select" data-for="field">
                <select data-part="field" aria-label="Field" data-rule={r.id} data-value={r.field}>
                  {#each view.fields as o (o.value)}
                    <option value={o.value}>{o.label}</option>
                  {/each}
                </select>
              </span>
              <span data-slot="filter-builder-select" data-for="op">
                <select data-part="op" aria-label="Condition" data-rule={r.id} data-value={r.op}>
                  {#each r.ops as o (o.value)}
                    <option value={o.value}>{o.label}</option>
                  {/each}
                </select>
              </span>
              {#if r.kind === 'choice'}
                <span data-slot="filter-builder-select" data-for="value">
                  <select data-part="value" aria-label="Value" data-rule={r.id} data-value={r.value}>
                    {#each r.choices as o (o.value)}
                      <option value={o.value}>{o.label}</option>
                    {/each}
                  </select>
                </span>
              {/if}
              {#if r.kind === 'input'}
                <input data-slot="filter-builder-value" data-part="value" placeholder="Value" aria-label="Value" data-rule={r.id} data-value={r.value} type={r.input} />
              {/if}
            </div>
          {/if}
          {#if r.group}
            <button type="button" data-slot="filter-builder-add" data-to={r.id} onclick={() => controller.addRule(r.id)}>Add rule</button>
          {/if}
          {#if r.deep}
            <button type="button" data-slot="filter-builder-add" onclick={() => controller.addGroup(r.id)}>Add group</button>
          {/if}
          <button type="button" data-slot="filter-builder-remove" aria-label={r.removeLabel} onclick={() => controller.remove(r.id)}></button>
        </div>
      </li>
    {/each}
  </ul>
  {#if view.empty}
    <p data-slot="filter-builder-empty">No rules yet: everything is shown.</p>
  {/if}
  <footer data-slot="filter-builder-foot">
    <button type="button" data-slot="filter-builder-add" onclick={() => controller.addRule('root')}>Add rule</button>
    {#if view.canGroup}
      <button type="button" data-slot="filter-builder-add" onclick={() => controller.addGroup('root')}>Add group</button>
    {/if}
    <span data-slot="filter-builder-count" aria-live="polite">{view.summary}</span>
  </footer>
</section>
