<script lang="ts">
  // Generated from registry/rich-text/rich-text.spec.mjs: edit the spec, then run `pnpm generate`.
  // A writing box on Tiptap: headings, lists, quotes and links, a bar over what you select, and a menu of blocks when you press /.
  import { onMount, untrack } from 'svelte'
  import { createRichText } from '@uispace/core/rich-text'

  let { value, placeholder, label, toolbar, readonly, onvaluechange, class: className }: {
    value?: string
    placeholder?: string
    label?: string
    toolbar?: boolean
    readonly?: boolean
    onvaluechange?: (event: { value: string; text: string; words: number }) => void
    class?: string
  } = $props()

  const controller = createRichText({
    value: untrack(() => value),
    placeholder: untrack(() => placeholder),
    label: untrack(() => label),
    toolbar: untrack(() => toolbar),
    readonly: untrack(() => readonly),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setPlaceholder(placeholder))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setToolbar(toolbar))
  $effect(() => controller.setReadonly(readonly))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'rich-text', controller: controller, agent: {'actions':{'insert':'Put text or HTML in at the cursor.','block':'Turn the block at the cursor into text, h1, h2, h3, bullet, number, quote or code; \'line\' adds a divider.','mark':'Turn bold, italic, underline, strike or code on or off for the selection.','link':'Link the selection to an address; an empty one removes the link.','undo':'Undo the last change.','redo':'Do it again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="rich-text" data-us="" bind:this={root} data-ready={view.ready ? '' : undefined} class={className}>
  {#if view.tools}
    <div data-slot="rich-text-bar" role="toolbar" aria-label="Formatting">
      <span data-slot="rich-text-kinds">
        <select data-slot="rich-text-kind" aria-label="Kind of block">
          {#each view.kinds as k (k.id)}
            <option value={k.id} selected={k.id === view.kind}>{k.label}</option>
          {/each}
        </select>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 6.500 3.500 3.500 3.500-3.500"></path></svg>
      </span>
      <span data-slot="rich-text-group">
        <button type="button" data-slot="rich-text-tool" aria-label="Bold" aria-pressed={view.bold ? 'true' : 'false'} onclick={() => controller.mark('bold')}><b aria-hidden="true">B</b></button>
        <button type="button" data-slot="rich-text-tool" aria-label="Italic" aria-pressed={view.italic ? 'true' : 'false'} onclick={() => controller.mark('italic')}><i aria-hidden="true">I</i></button>
        <button type="button" data-slot="rich-text-tool" aria-label="Underline" aria-pressed={view.underline ? 'true' : 'false'} onclick={() => controller.mark('underline')}><u aria-hidden="true">U</u></button>
        <button type="button" data-slot="rich-text-tool" aria-label="Strikethrough" aria-pressed={view.strike ? 'true' : 'false'} onclick={() => controller.mark('strike')}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8h10"></path>
            <path d="M11 5.200C10.700 3.800 9.500 3 8 3 6.300 3 5 3.900 5 5.300c0 .9.500 1.500 1.300 1.900"></path>
            <path d="M5 10.800C5.300 12.200 6.500 13 8 13c1.700 0 3-.9 3-2.300 0-.4-.1-.8-.3-1.100"></path>
          </svg>
        </button>
        <button type="button" data-slot="rich-text-tool" aria-label="Code" aria-pressed={view.code ? 'true' : 'false'} onclick={() => controller.mark('code')}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5.500 4.500 2 8l3.500 3.500"></path>
            <path d="M10.500 4.500 14 8l-3.500 3.500"></path>
          </svg>
        </button>
        <button type="button" data-slot="rich-text-tool" aria-label="Link" aria-pressed={view.linked ? 'true' : 'false'} onclick={() => controller.askLink()}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M7 9a2.800 2.800 0 0 0 4.200.3l1.700-1.700a2.800 2.800 0 0 0-4-4L8 4.600"></path>
            <path d="M9 7a2.800 2.800 0 0 0-4.200-.3L3.100 8.400a2.800 2.800 0 0 0 4 4L8 11.400"></path>
          </svg>
        </button>
      </span>
      <span data-slot="rich-text-group">
        <button type="button" data-slot="rich-text-tool" aria-label="List" aria-pressed={view.kind === 'bullet' ? 'true' : 'false'} onclick={() => controller.block('bullet')}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6.500 4H14"></path>
            <path d="M6.500 8H14"></path>
            <path d="M6.500 12H14"></path>
            <path d="M2.500 4h.01"></path>
            <path d="M2.500 8h.01"></path>
            <path d="M2.500 12h.01"></path>
          </svg>
        </button>
        <button type="button" data-slot="rich-text-tool" aria-label="Numbered list" aria-pressed={view.kind === 'number' ? 'true' : 'false'} onclick={() => controller.block('number')}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M7 4h7"></path>
            <path d="M7 8h7"></path>
            <path d="M7 12h7"></path>
            <path d="M2.200 3 3.500 2.500V6"></path>
            <path d="M2.200 10.300c.3-.6 2-.7 2 .4 0 .8-2 1.300-2 2.600h2.200"></path>
          </svg>
        </button>
        <button type="button" data-slot="rich-text-tool" aria-label="Quote" aria-pressed={view.kind === 'quote' ? 'true' : 'false'} onclick={() => controller.block('quote')}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 9.500h3v-3H3v3c0 1.500.5 2.500 2 3"></path>
            <path d="M9.500 9.500h3v-3h-3v3c0 1.500.5 2.500 2 3"></path>
          </svg>
        </button>
      </span>
      <span data-slot="rich-text-group" data-end="">
        <button type="button" data-slot="rich-text-tool" aria-label="Undo" disabled={!view.canUndo} onclick={() => controller.undo()}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6 9.500 2.500 6 6 2.500"></path>
            <path d="M2.500 6h7a3.750 3.750 0 0 1 0 7.500H7"></path>
          </svg>
        </button>
        <button type="button" data-slot="rich-text-tool" aria-label="Redo" disabled={!view.canRedo} onclick={() => controller.redo()}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="m10 9.500 3.500-3.500L10 2.500"></path>
            <path d="M13.500 6h-7a3.750 3.750 0 0 0 0 7.500H9"></path>
          </svg>
        </button>
      </span>
    </div>
  {/if}
  <div data-slot="rich-text-page"></div>
  {#if view.empty}
    <p data-slot="rich-text-placeholder" aria-hidden="true" data-bar={view.tools ? '' : undefined}>{view.placeholder}</p>
  {/if}
  <div data-slot="rich-text-foot"><span>{view.count}</span></div>
  <div data-slot="rich-text-bubble" popover="manual" role="group" aria-label="Format the selection">
    {#if view.linking}
      <span data-slot="rich-text-linker">
        <input data-slot="rich-text-address" type="text" inputmode="url" aria-label="Address of the link" placeholder="Paste an address, press Enter" autocomplete="off" />
      </span>
    {:else}
      <span data-slot="rich-text-group">
        <button type="button" data-slot="rich-text-tool" aria-label="Bold" aria-pressed={view.bold ? 'true' : 'false'} onclick={() => controller.mark('bold')}><b aria-hidden="true">B</b></button>
        <button type="button" data-slot="rich-text-tool" aria-label="Italic" aria-pressed={view.italic ? 'true' : 'false'} onclick={() => controller.mark('italic')}><i aria-hidden="true">I</i></button>
        <button type="button" data-slot="rich-text-tool" aria-label="Underline" aria-pressed={view.underline ? 'true' : 'false'} onclick={() => controller.mark('underline')}><u aria-hidden="true">U</u></button>
        <button type="button" data-slot="rich-text-tool" aria-label="Strikethrough" aria-pressed={view.strike ? 'true' : 'false'} onclick={() => controller.mark('strike')}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8h10"></path>
            <path d="M11 5.200C10.700 3.800 9.500 3 8 3 6.300 3 5 3.900 5 5.300c0 .9.500 1.500 1.300 1.900"></path>
            <path d="M5 10.800C5.300 12.200 6.500 13 8 13c1.700 0 3-.9 3-2.300 0-.4-.1-.8-.3-1.100"></path>
          </svg>
        </button>
        <button type="button" data-slot="rich-text-tool" aria-label="Code" aria-pressed={view.code ? 'true' : 'false'} onclick={() => controller.mark('code')}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5.500 4.500 2 8l3.500 3.500"></path>
            <path d="M10.500 4.500 14 8l-3.500 3.500"></path>
          </svg>
        </button>
        <button type="button" data-slot="rich-text-tool" aria-label="Link" aria-pressed={view.linked ? 'true' : 'false'} onclick={() => controller.askLink()}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M7 9a2.800 2.800 0 0 0 4.200.3l1.700-1.700a2.800 2.800 0 0 0-4-4L8 4.600"></path>
            <path d="M9 7a2.800 2.800 0 0 0-4.200-.3L3.100 8.400a2.800 2.800 0 0 0 4 4L8 11.400"></path>
          </svg>
        </button>
      </span>
    {/if}
  </div>
  <div data-slot="rich-text-menu" popover="manual" role="listbox" aria-label="Blocks">
    {#each view.blocks as b (b.id)}
      <div role="option" data-slot="rich-text-block" id={b.dom} aria-selected={b.active ? 'true' : 'false'} data-active={b.active ? '' : undefined} data-kind={b.id} onclick={() => controller.block(b.id)}>
        <span data-slot="rich-text-mark" aria-hidden="true"></span>
        <span><b>{b.label}</b><small>{b.hint}</small></span>
        <kbd aria-hidden="true">{b.keys}</kbd>
      </div>
    {/each}
  </div>
</section>
