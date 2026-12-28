<script lang="ts">
  // Generated from registry/media-upload/media-upload.spec.mjs: edit the spec, then run `pnpm generate`.
  // Files from anywhere: dropped, pasted, a folder, a link, the camera, the microphone, the screen. Photos, films and sound show and play at once, are checked and made ready, and go up in pieces that survive a lost connection.
  import { onMount, untrack } from 'svelte'
  import { createMediaUpload, type MediaFile, type SendFile, type MediaLimits, type MediaImages, type MediaSource, type MediaWords, type MediaCheck, type MediaTransform, type MediaUnsend, type MediaRename, type MediaPoster } from '@uispace/core/media-upload'
  import PhotoEditor from './photo-editor.svelte'
  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'

  let { files, send, unsend, accept, maxMb, maxFiles, limits, check, images, transform, rename, poster, sources, layout, columns, mediaHeight, fit, parallax, editable, renameable, manual, atOnce, retries, keep, dropAnywhere, noDrop, disabled, name, formValue, prompt, hint, words, editorWords, locale, onfileschange, onuploaded, onalluploaded, class: className }: {
    files?: MediaFile[]
    send?: SendFile
    unsend?: MediaUnsend
    accept?: string
    maxMb?: number
    maxFiles?: number
    limits?: MediaLimits
    check?: MediaCheck
    images?: MediaImages
    transform?: MediaTransform
    rename?: MediaRename
    poster?: MediaPoster
    sources?: MediaSource[]
    layout?: 'grid' | 'list' | 'cards'
    columns?: number
    mediaHeight?: 'auto' | number | number[]
    fit?: 'cover' | 'contain'
    parallax?: number
    editable?: boolean
    renameable?: boolean
    manual?: boolean
    atOnce?: number
    retries?: number
    keep?: string
    dropAnywhere?: boolean
    noDrop?: boolean
    disabled?: boolean
    name?: string
    formValue?: 'files' | 'results' | 'data'
    prompt?: string
    hint?: string
    words?: Partial<MediaWords>
    editorWords?: Partial<import('@uispace/core/photo-editor').PhotoWords>
    locale?: string
    onfileschange?: (event: { files: MediaFile[]; valid: boolean }) => void
    onuploaded?: (event: { file: MediaFile; result: unknown }) => void
    onalluploaded?: (event: { files: MediaFile[] }) => void
    class?: string
  } = $props()

  const controller = createMediaUpload({
    files: untrack(() => files),
    send: untrack(() => send),
    unsend: untrack(() => unsend),
    accept: untrack(() => accept),
    maxMb: untrack(() => maxMb),
    maxFiles: untrack(() => maxFiles),
    limits: untrack(() => limits),
    check: untrack(() => check),
    images: untrack(() => images),
    transform: untrack(() => transform),
    rename: untrack(() => rename),
    poster: untrack(() => poster),
    sources: untrack(() => sources),
    layout: untrack(() => layout),
    columns: untrack(() => columns),
    mediaHeight: untrack(() => mediaHeight),
    fit: untrack(() => fit),
    parallax: untrack(() => parallax),
    editable: untrack(() => editable),
    renameable: untrack(() => renameable),
    manual: untrack(() => manual),
    atOnce: untrack(() => atOnce),
    retries: untrack(() => retries),
    keep: untrack(() => keep),
    dropAnywhere: untrack(() => dropAnywhere),
    noDrop: untrack(() => noDrop),
    disabled: untrack(() => disabled),
    name: untrack(() => name),
    formValue: untrack(() => formValue),
    prompt: untrack(() => prompt),
    hint: untrack(() => hint),
    words: untrack(() => words),
    editorWords: untrack(() => editorWords),
    locale: untrack(() => locale),
    onChange: (event) => onfileschange?.(event),
    onUploaded: (event) => onuploaded?.(event),
    onAllUploaded: (event) => onalluploaded?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setFiles(files))
  $effect(() => controller.setSend(send))
  $effect(() => controller.setUnsend(unsend))
  $effect(() => controller.setAccept(accept))
  $effect(() => controller.setMaxMb(maxMb))
  $effect(() => controller.setMaxFiles(maxFiles))
  $effect(() => controller.setLimits(limits))
  $effect(() => controller.setCheck(check))
  $effect(() => controller.setImages(images))
  $effect(() => controller.setTransform(transform))
  $effect(() => controller.setRename(rename))
  $effect(() => controller.setPoster(poster))
  $effect(() => controller.setSources(sources))
  $effect(() => controller.setLayout(layout))
  $effect(() => controller.setColumns(columns))
  $effect(() => controller.setMediaHeight(mediaHeight))
  $effect(() => controller.setFit(fit))
  $effect(() => controller.setParallax(parallax))
  $effect(() => controller.setEditable(editable))
  $effect(() => controller.setRenameable(renameable))
  $effect(() => controller.setManual(manual))
  $effect(() => controller.setAtOnce(atOnce))
  $effect(() => controller.setRetries(retries))
  $effect(() => controller.setKeep(keep))
  $effect(() => controller.setDropAnywhere(dropAnywhere))
  $effect(() => controller.setNoDrop(noDrop))
  $effect(() => controller.setDisabled(disabled))
  $effect(() => controller.setName(name))
  $effect(() => controller.setFormValue(formValue))
  $effect(() => controller.setPrompt(prompt))
  $effect(() => controller.setHint(hint))
  $effect(() => controller.setWords(words))
  $effect(() => controller.setEditorWords(editorWords))
  $effect(() => controller.setLocale(locale))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'media-upload', controller: controller, agent: {'actions':{'start':'Send the files that are waiting.','pause':'Stop the uploads, or let them go on.','remove':'Take a file out: pass its id.','undo':'Bring back the file that was just taken out.','retry':'Try a file that failed again: pass its id.','edit':'Open a photo in the editor: pass its id.','play':'Play or pause a film or a sound: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="media-upload" data-us="" bind:this={root} aria-label={view.prompt} data-layout={view.layout} data-fit={view.fit} data-parallax={view.parallax ? '' : undefined} data-over={view.over ? '' : undefined} data-near={view.near ? '' : undefined} data-some={view.some ? '' : undefined} data-one={view.many ? undefined : ''} data-disabled={view.disabled ? '' : undefined} class={className} style:--parallax={view.parallaxHalf} style:--parallax-by={view.parallaxBy}>
  <input type="file" data-slot="media-upload-input" tabindex="-1" aria-hidden="true" accept={view.accept || undefined} multiple={view.many} disabled={view.disabled} />
  {#if view.field}
    <input type="file" data-slot="media-upload-value" tabindex="-1" aria-hidden="true" name={view.field} multiple={view.many} />
  {/if}
  {#if view.textField}
    <input type="hidden" data-slot="media-upload-text" name={view.textField} />
  {/if}
  {#if !view.full}
    <div data-slot="media-upload-add">
      <button type="button" data-slot="media-upload-browse" disabled={view.disabled} onclick={() => controller.browse()}>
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
        <span data-slot="media-upload-words">
          <b>{view.prompt}</b>
          {#if view.hint}
            <small>{view.hint}</small>
          {/if}
        </span>
        <span data-slot="media-upload-choose" aria-hidden="true">{view.words.choose}</span>
      </button>
      {#if view.sources}
        <div data-slot="media-upload-sources">
          {#if view.folder}
            <button type="button" data-slot="media-upload-source" disabled={view.disabled} onclick={() => controller.browseFolder()}>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M3 6a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"></path>
              </svg>
              <span>{view.words.folder}</span>
            </button>
          {/if}
          {#if view.camera}
            <button type="button" data-slot="media-upload-source" disabled={view.disabled} onclick={() => controller.capture('camera')}>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"></path>
                <path d="M12 9.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"></path>
              </svg>
              <span>{view.words.camera}</span>
            </button>
          {/if}
          {#if view.voice}
            <button type="button" data-slot="media-upload-source" disabled={view.disabled} onclick={() => controller.capture('voice')}>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"></path>
                <path d="M5 11a7 7 0 0 0 14 0"></path>
                <path d="M12 18v3"></path>
              </svg>
              <span>{view.words.voice}</span>
            </button>
          {/if}
          {#if view.screen}
            <button type="button" data-slot="media-upload-source" disabled={view.disabled} onclick={() => controller.capture('screen')}>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"></path>
                <path d="M8 21h8"></path>
                <path d="M12 17v4"></path>
              </svg>
              <span>{view.words.screen}</span>
            </button>
          {/if}
          {#if view.link}
            <button type="button" data-slot="media-upload-source" disabled={view.disabled} onclick={() => controller.askLink()}>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"></path>
                <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"></path>
              </svg>
              <span>{view.words.link}</span>
            </button>
          {/if}
        </div>
      {/if}
      {#if view.linking}
        <div data-slot="media-upload-linking">
          <input type="url" data-slot="media-upload-address" autocomplete="off" placeholder={view.words.linkHint} aria-label={view.words.linkHint} />
          <button type="button" data-slot="button" data-variant="solid" disabled={view.fetching} onclick={() => controller.fetchLink()}>{view.words.add}</button>
        </div>
      {/if}
    </div>
  {/if}
  {#if view.problem}
    <p data-slot="media-upload-problem">{view.problem}</p>
  {/if}
  {#if view.totalOn}
    <div data-slot="media-upload-total" style:--p={view.totalP}>
      <i aria-hidden="true"></i>
      <span>{view.totalWords}</span>
      <button type="button" data-slot="button" data-variant="outline" data-size="sm" aria-pressed={view.paused ? 'true' : 'false'} onclick={() => controller.pause()}>{view.pauseLabel}</button>
    </div>
  {/if}
  {#if view.some}
    <ol data-slot="media-upload-files">
      {#each view.files as f (f.id)}
        <li data-slot="media-upload-item" data-id={f.id} data-held={f.held ? '' : undefined}>
          <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
          <div data-slot="media-upload-card" tabindex="0" role="group" aria-label={f.said} data-status={f.status} data-movable={f.movable ? '' : undefined} data-tinted={f.tinted ? '' : undefined} style:--p={f.p} style:--tint={f.tint}>
            <div data-slot="media-upload-head">
              {#if f.canRemove}
                <button type="button" data-slot="media-upload-button" data-remove="" aria-label={f.removeLabel} title={f.removeLabel} onclick={() => controller.remove(f.id)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                </button>
              {/if}
              <div data-slot="media-upload-about">
                {#if f.naming}
                  <input type="text" data-slot="media-upload-naming" autocomplete="off" aria-label={f.nameLabel} />
                {/if}
                {#if !f.naming && f.canName}
                  <button type="button" data-slot="media-upload-name" aria-label={f.nameLabel} onclick={() => controller.rename(f.id)}>{f.name}</button>
                {/if}
                {#if !f.naming && !f.canName}
                  <b data-slot="media-upload-name">{f.name}</b>
                {/if}
                <small>{f.note}</small>
              </div>
              <div data-slot="media-upload-actions">
                {#if f.canRetry}
                  <button type="button" data-slot="media-upload-button" aria-label={f.retryLabel} title={f.retryLabel} onclick={() => controller.retry(f.id)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                      <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                      <path d="M21 3v5h-5"></path>
                      <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                      <path d="M3 21v-5h5"></path>
                    </svg>
                  </button>
                {/if}
                {#if f.canCut}
                  <button type="button" data-slot="media-upload-button" aria-label={f.cutLabel} title={f.cutLabel} onclick={() => controller.cut(f.id)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                      <path d="M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"></path>
                      <path d="M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"></path>
                      <path d="M20 4 8.1 15.9"></path>
                      <path d="m14.5 14.5 5.5 5.5"></path>
                      <path d="M8.1 8.1 12 12"></path>
                    </svg>
                  </button>
                {/if}
                {#if f.canEdit}
                  <button type="button" data-slot="media-upload-button" aria-label={f.editLabel} title={f.editLabel} onclick={() => controller.edit(f.id)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                      <path d="M12 20h9"></path>
                      <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
                    </svg>
                  </button>
                {/if}
                {#if f.canSend}
                  <button type="button" data-slot="media-upload-button" aria-label={f.sendLabel} title={f.sendLabel} onclick={() => controller.sendOne(f.id)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                      <path d="M12 19V6"></path>
                      <path d="m6.5 11.5 5.5-5.5 5.5 5.5"></path>
                    </svg>
                  </button>
                {/if}
              </div>
            </div>
            <div data-slot="media-upload-picture" data-natural={f.natural ? '' : undefined} data-fixed={f.fixed ? '' : undefined} style:--ratio={f.ratio} style:--tall={f.tall}>
              {#if f.photo}
                <img alt="" draggable="false" decoding="async" src={f.poster} />
              {/if}
              {#if f.film}
                <!-- svelte-ignore a11y_media_has_caption -->
                <video preload="metadata" tabindex="-1" aria-hidden="true" data-src={f.filmUrl}></video>
              {/if}
              {#if f.sound}
                <audio preload="metadata" data-src={f.url}></audio>
              {/if}
              {#if f.sound}
                <svg data-slot="media-upload-wave" viewBox="0 0 260 40" preserveAspectRatio="none" aria-hidden="true"><path d={f.shape}></path><path d={f.shape}></path></svg>
              {/if}
              {#if f.page}
                <pre data-slot="media-upload-page" aria-hidden="true">{f.text}</pre>
              {/if}
              {#if f.paper}
                <span data-slot="media-upload-paper">{f.kind}</span>
              {/if}
              {#if f.plays}
                <div data-slot="media-upload-player">
                  <button type="button" data-slot="media-upload-button" data-play="" aria-label={f.playLabel} title={f.playLabel} onclick={() => controller.play(f.id)}>
                    <span>
                      {#if f.playing}
                        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                          <path d="M7 4h3v16H7Z"></path>
                          <path d="M14 4h3v16h-3Z"></path>
                        </svg>
                      {/if}
                      {#if !f.playing}
                        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M7 4v16l13-8Z"></path></svg>
                      {/if}
                    </span>
                  </button>
                  <input type="range" data-slot="media-upload-seek" min="0" max="1000" step="1" aria-label={f.seekLabel} />
                  <span data-slot="media-upload-time" aria-hidden="true" data-length={f.length}></span>
                  {#if f.film}
                    <button type="button" data-slot="media-upload-button" aria-label={f.muteLabel} title={f.muteLabel} onclick={() => controller.mute(f.id)}>
                      <span>
                        {#if f.loud}
                          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                            <path d="M11 5 6 9H3v6h3l5 4Z"></path>
                            <path d="M15.5 8.5a5 5 0 0 1 0 7"></path>
                            <path d="M18.5 5.5a9 9 0 0 1 0 13"></path>
                          </svg>
                        {/if}
                        {#if !f.loud}
                          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                            <path d="M11 5 6 9H3v6h3l5 4Z"></path>
                            <path d="m22 9-6 6"></path>
                            <path d="m16 9 6 6"></path>
                          </svg>
                        {/if}
                      </span>
                    </button>
                  {/if}
                </div>
              {/if}
              {#if f.trim}
                <div data-slot="media-upload-cut" style:--a={f.a} style:--b={f.b}>
                  <div data-slot="media-upload-track">
                    <i aria-hidden="true"></i>
                    <button type="button" data-cut="a" role="slider" aria-valuemin="0" aria-label={view.words.from} aria-valuenow={f.aNow} aria-valuemax={f.all} aria-valuetext={f.trimTime}></button>
                    <button type="button" data-cut="b" role="slider" aria-valuemin="0" aria-label={view.words.to} aria-valuenow={f.bNow} aria-valuemax={f.all} aria-valuetext={f.trimTime}></button>
                  </div>
                  <span>{f.trimTime}</span>
                  <button type="button" onclick={() => controller.cancelCut()}>{view.words.cancel}</button>
                  <button type="button" data-main="" onclick={() => controller.applyCut()}>{view.words.done}</button>
                </div>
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
          </div>
        </li>
      {/each}
    </ol>
  {/if}
  {#if view.undo || view.start}
    <div data-slot="media-upload-foot">
      {#if view.undo}
        <span data-slot="media-upload-undo">
          <span>{view.undo}</span>
          <button type="button" onclick={() => controller.undo()}>{view.words.undo}</button>
        </span>
      {/if}
      {#if view.start}
        <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.start()}>{view.start}</button>
      {/if}
    </div>
  {/if}
  <span data-slot="sr-only" role="status">{view.said}</span>
  {#if view.cam}
    <div data-slot="media-upload-capture" data-us="" role="dialog" aria-modal="true" aria-label={view.camLabel} data-kind={view.cam} data-recording={view.camOn ? '' : undefined}>
      <div data-slot="media-upload-booth">
        {#if view.cam !== 'voice'}
          <!-- svelte-ignore a11y_media_has_caption -->
          <video data-slot="media-upload-live" aria-hidden="true"></video>
        {/if}
        {#if view.cam === 'voice'}
          <canvas data-slot="media-upload-levels" aria-hidden="true"></canvas>
        {/if}
        {#if view.camError}
          <p role="alert">{view.camError}</p>
        {/if}
        {#if view.camOn}
          <span data-slot="media-upload-clock"><i aria-hidden="true"></i>{view.camTime}</span>
        {/if}
        <div data-slot="media-upload-desk">
          <button type="button" data-slot="media-upload-button" aria-label={view.words.close} title={view.words.close} onclick={() => controller.closeCapture()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
          <button type="button" data-slot="media-upload-shutter" aria-label={view.camOn ? view.words.done : view.camFilm ? view.words.record : view.words.shoot} data-film={view.camFilm || view.cam !== 'camera' ? '' : undefined} disabled={!view.camLive} onclick={() => controller.shutter()}><i></i></button>
          {#if view.camMany}
            <button type="button" data-slot="media-upload-button" aria-label={view.words.flip} title={view.words.flip} onclick={() => controller.flipCamera()}>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                <path d="M21 3v5h-5"></path>
                <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                <path d="M3 21v-5h5"></path>
              </svg>
            </button>
          {/if}
          {#if !view.camMany}
            <span></span>
          {/if}
        </div>
        {#if view.camChoose}
          <SegmentedControl data-part="media-upload-modes" aria-label={view.camLabel} value={view.camMode} onValueChange={($value: any) => controller.captureMode($value)}>
            <SegmentedControlIndicator></SegmentedControlIndicator>
            <SegmentedControlItem value="photo">{view.words.photo}</SegmentedControlItem>
            <SegmentedControlItem value="film">{view.words.film}</SegmentedControlItem>
          </SegmentedControl>
        {/if}
      </div>
    </div>
  {/if}
  {#if view.editing}
    <div data-slot="media-upload-editor" data-us="" role="dialog" aria-modal="true" aria-label={view.editLabel}>
      <PhotoEditor image={view.editUrl} alt={view.editName} closable={true} maxSize={view.editSize} type={view.editType} words={view.editorWords} onsave={($event) => controller.edited($event)} ondismiss={() => controller.closeEditor()} />
    </div>
  {/if}
</section>
