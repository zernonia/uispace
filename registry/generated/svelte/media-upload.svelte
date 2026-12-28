<script lang="ts">
  // Generated from registry/media-upload/media-upload.spec.mjs: edit the spec, then run `pnpm generate`.
  // Drop, paste or choose photos, films and papers. Each one shows at once, is checked and made smaller, goes up a few at a time, and can be put in order, edited, stopped or tried again.
  import { onMount, untrack } from 'svelte'
  import { createMediaUpload, type MediaFile, type SendFile } from '@uispace/core/media-upload'
  import PhotoEditor from './photo-editor.svelte'

  let { files, send, accept, maxMb, maxFiles, minSide, shrinkTo, layout, editable, manual, name, prompt, hint, onfileschange, onuploaded, class: className }: {
    files?: MediaFile[]
    send?: SendFile
    accept?: string
    maxMb?: number
    maxFiles?: number
    minSide?: number
    shrinkTo?: number
    layout?: 'grid' | 'list'
    editable?: boolean
    manual?: boolean
    name?: string
    prompt?: string
    hint?: string
    onfileschange?: (event: { files: MediaFile[] }) => void
    onuploaded?: (event: { file: MediaFile; result: unknown }) => void
    class?: string
  } = $props()

  const controller = createMediaUpload({
    files: untrack(() => files),
    send: untrack(() => send),
    accept: untrack(() => accept),
    maxMb: untrack(() => maxMb),
    maxFiles: untrack(() => maxFiles),
    minSide: untrack(() => minSide),
    shrinkTo: untrack(() => shrinkTo),
    layout: untrack(() => layout),
    editable: untrack(() => editable),
    manual: untrack(() => manual),
    name: untrack(() => name),
    prompt: untrack(() => prompt),
    hint: untrack(() => hint),
    onChange: (event) => onfileschange?.(event),
    onUploaded: (event) => onuploaded?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setFiles(files))
  $effect(() => controller.setSend(send))
  $effect(() => controller.setAccept(accept))
  $effect(() => controller.setMaxMb(maxMb))
  $effect(() => controller.setMaxFiles(maxFiles))
  $effect(() => controller.setMinSide(minSide))
  $effect(() => controller.setShrinkTo(shrinkTo))
  $effect(() => controller.setLayout(layout))
  $effect(() => controller.setEditable(editable))
  $effect(() => controller.setManual(manual))
  $effect(() => controller.setName(name))
  $effect(() => controller.setPrompt(prompt))
  $effect(() => controller.setHint(hint))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'media-upload', controller: controller, agent: {'actions':{'start':'Send the files that are waiting.','remove':'Take a file out: pass its id.','retry':'Try a file that failed again: pass its id.','edit':'Open a photo in the editor: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="media-upload" data-us="" bind:this={root} aria-label={view.prompt} data-layout={view.layout} data-over={view.over ? '' : undefined} data-near={view.near ? '' : undefined} data-some={view.some ? '' : undefined} data-one={view.many ? undefined : ''} class={className}>
  <input type="file" data-slot="media-upload-input" tabindex="-1" aria-hidden="true" accept={view.accept || undefined} multiple={view.many} />
  {#if view.field}
    <input type="file" data-slot="media-upload-value" tabindex="-1" aria-hidden="true" name={view.field} multiple={view.many} />
  {/if}
  {#if !view.full}
    <button type="button" data-slot="media-upload-browse" onclick={() => controller.browse()}>
      <span data-slot="media-upload-pile" aria-hidden="true">
        <i></i>
        <i></i>
        <i>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M12 15V4"></path>
            <path d="m7.5 8.5 4.5-4.5 4.5 4.5"></path>
            <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"></path>
          </svg>
        </i>
      </span>
      <span data-slot="media-upload-words"><b>{view.prompt}</b><small>{view.hint}</small></span>
      <span data-slot="media-upload-choose" aria-hidden="true">Choose</span>
    </button>
  {/if}
  {#if view.some}
    <ol data-slot="media-upload-files">
      {#each view.files as f (f.id)}
        <li data-slot="media-upload-item" data-id={f.id} data-held={f.held ? '' : undefined}>
          <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
          <div data-slot="media-upload-card" tabindex="0" role="group" aria-label={f.said} data-status={f.status} data-movable={f.movable ? '' : undefined} style:--p={f.p}>
            <div data-slot="media-upload-picture">
              {#if f.photo}
                <img alt="" draggable="false" decoding="async" src={f.url} />
              {/if}
              {#if f.film}
                <!-- svelte-ignore a11y_media_has_caption -->
                <video preload="metadata" aria-hidden="true" src={f.url}></video>
              {/if}
              {#if !f.photo && !f.film}
                <span data-slot="media-upload-paper">{f.kind}</span>
              {/if}
              {#if f.film}
                <i data-slot="media-upload-film" aria-hidden="true">
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M7 4v16l13-8Z"></path></svg>
                </i>
              {/if}
              {#if f.busy}
                <svg data-slot="media-upload-ring" viewBox="0 0 36 36" aria-hidden="true">
                  <circle cx="18" cy="18" r="14"></circle>
                  <circle cx="18" cy="18" r="14" pathLength="1"></circle>
                </svg>
              {/if}
              {#if f.status === 'done'}
                <i data-slot="media-upload-tick" aria-hidden="true">
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>
                </i>
              {/if}
            </div>
            <div data-slot="media-upload-about"><b>{f.name}</b><small>{f.note}</small></div>
            <div data-slot="media-upload-actions">
              {#if f.canRetry}
                <button type="button" data-slot="media-upload-button" aria-label={f.retryLabel} onclick={() => controller.retry(f.id)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                    <path d="M21 3v5h-5"></path>
                    <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                    <path d="M3 21v-5h5"></path>
                  </svg>
                </button>
              {/if}
              {#if f.canEdit}
                <button type="button" data-slot="media-upload-button" aria-label={f.editLabel} onclick={() => controller.edit(f.id)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M12 20h9"></path>
                    <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
                  </svg>
                </button>
              {/if}
              <button type="button" data-slot="media-upload-button" aria-label={f.removeLabel} onclick={() => controller.remove(f.id)}>
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
              </button>
            </div>
          </div>
        </li>
      {/each}
    </ol>
  {/if}
  {#if view.start}
    <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.start()}>{view.start}</button>
  {/if}
  <span data-slot="sr-only" role="status">{view.said}</span>
  {#if view.editing}
    <div data-slot="media-upload-editor" data-us="" role="dialog" aria-modal="true" aria-label={view.editLabel}>
      <PhotoEditor doneLabel="Use it" image={view.editUrl} alt={view.editName} closable={true} maxSize={view.editSize} onsave={($event) => controller.edited($event)} ondismiss={() => controller.closeEditor()} />
    </div>
  {/if}
</section>
