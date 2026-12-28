// Generated from registry/media-upload/media-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// Files from anywhere: dropped, pasted, a folder, a link, the camera, the microphone, the screen. Photos, films and sound show and play at once, are checked and made ready, and go up in pieces that survive a lost connection.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createMediaUpload, type MediaFile, type SendFile, type MediaLimits, type MediaImages, type MediaSource, type MediaWords, type MediaCheck, type MediaTransform, type MediaUnsend, type MediaRename, type MediaPoster } from '@uispace/core/media-upload'
import { PhotoEditor } from './photo-editor'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control'

export interface MediaUploadProps {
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
  onFilesChange?: (event: { files: MediaFile[]; valid: boolean }) => void
  onUploaded?: (event: { file: MediaFile; result: unknown }) => void
  onAllUploaded?: (event: { files: MediaFile[] }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function MediaUpload(props: MediaUploadProps) {
  const controller = createMediaUpload({
    files: props.files,
    send: props.send,
    unsend: props.unsend,
    accept: props.accept,
    maxMb: props.maxMb,
    maxFiles: props.maxFiles,
    limits: props.limits,
    check: props.check,
    images: props.images,
    transform: props.transform,
    rename: props.rename,
    poster: props.poster,
    sources: props.sources,
    layout: props.layout,
    columns: props.columns,
    mediaHeight: props.mediaHeight,
    fit: props.fit,
    parallax: props.parallax,
    editable: props.editable,
    renameable: props.renameable,
    manual: props.manual,
    atOnce: props.atOnce,
    retries: props.retries,
    keep: props.keep,
    dropAnywhere: props.dropAnywhere,
    noDrop: props.noDrop,
    disabled: props.disabled,
    name: props.name,
    formValue: props.formValue,
    prompt: props.prompt,
    hint: props.hint,
    words: props.words,
    editorWords: props.editorWords,
    locale: props.locale,
    onChange: (event) => props.onFilesChange?.(event),
    onUploaded: (event) => props.onUploaded?.(event),
    onAllUploaded: (event) => props.onAllUploaded?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.files, (value) => controller.setFiles(value))
  createEffect(() => props.send, (value) => controller.setSend(value))
  createEffect(() => props.unsend, (value) => controller.setUnsend(value))
  createEffect(() => props.accept, (value) => controller.setAccept(value))
  createEffect(() => props.maxMb, (value) => controller.setMaxMb(value))
  createEffect(() => props.maxFiles, (value) => controller.setMaxFiles(value))
  createEffect(() => props.limits, (value) => controller.setLimits(value))
  createEffect(() => props.check, (value) => controller.setCheck(value))
  createEffect(() => props.images, (value) => controller.setImages(value))
  createEffect(() => props.transform, (value) => controller.setTransform(value))
  createEffect(() => props.rename, (value) => controller.setRename(value))
  createEffect(() => props.poster, (value) => controller.setPoster(value))
  createEffect(() => props.sources, (value) => controller.setSources(value))
  createEffect(() => props.layout, (value) => controller.setLayout(value))
  createEffect(() => props.columns, (value) => controller.setColumns(value))
  createEffect(() => props.mediaHeight, (value) => controller.setMediaHeight(value))
  createEffect(() => props.fit, (value) => controller.setFit(value))
  createEffect(() => props.parallax, (value) => controller.setParallax(value))
  createEffect(() => props.editable, (value) => controller.setEditable(value))
  createEffect(() => props.renameable, (value) => controller.setRenameable(value))
  createEffect(() => props.manual, (value) => controller.setManual(value))
  createEffect(() => props.atOnce, (value) => controller.setAtOnce(value))
  createEffect(() => props.retries, (value) => controller.setRetries(value))
  createEffect(() => props.keep, (value) => controller.setKeep(value))
  createEffect(() => props.dropAnywhere, (value) => controller.setDropAnywhere(value))
  createEffect(() => props.noDrop, (value) => controller.setNoDrop(value))
  createEffect(() => props.disabled, (value) => controller.setDisabled(value))
  createEffect(() => props.name, (value) => controller.setName(value))
  createEffect(() => props.formValue, (value) => controller.setFormValue(value))
  createEffect(() => props.prompt, (value) => controller.setPrompt(value))
  createEffect(() => props.hint, (value) => controller.setHint(value))
  createEffect(() => props.words, (value) => controller.setWords(value))
  createEffect(() => props.editorWords, (value) => controller.setEditorWords(value))
  createEffect(() => props.locale, (value) => controller.setLocale(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'media-upload', controller: controller, agent: {'actions':{'start':'Send the files that are waiting.','pause':'Stop the uploads, or let them go on.','remove':'Take a file out: pass its id.','undo':'Bring back the file that was just taken out.','retry':'Try a file that failed again: pass its id.','edit':'Open a photo in the editor: pass its id.','play':'Play or pause a film or a sound: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="media-upload" data-us="" ref={root} aria-label={state().prompt} data-layout={state().layout} data-fit={state().fit} data-parallax={state().parallax ? '' : undefined} data-over={state().over ? '' : undefined} data-near={state().near ? '' : undefined} data-some={state().some ? '' : undefined} data-one={state().many ? undefined : ''} data-disabled={state().disabled ? '' : undefined} class={props.class} style={{ '--parallax': state().parallaxHalf, '--parallax-by': state().parallaxBy }}>
      <input type="file" data-slot="media-upload-input" tabindex="-1" aria-hidden="true" accept={state().accept || undefined} multiple={state().many} disabled={state().disabled} />
      <Show when={state().field}>
        <input type="file" data-slot="media-upload-value" tabindex="-1" aria-hidden="true" name={state().field} multiple={state().many} />
      </Show>
      <Show when={state().textField}>
        <input type="hidden" data-slot="media-upload-text" name={state().textField} />
      </Show>
      <Show when={!state().full}>
        <div data-slot="media-upload-add">
          <button type="button" data-slot="media-upload-browse" disabled={state().disabled} onClick={() => controller.browse()}>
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
              <b>{state().prompt}</b>
              <Show when={state().hint}>
                <small>{state().hint}</small>
              </Show>
            </span>
            <span data-slot="media-upload-choose" aria-hidden="true">{state().words.choose}</span>
          </button>
          <Show when={state().sources}>
            <div data-slot="media-upload-sources">
              <Show when={state().folder}>
                <button type="button" data-slot="media-upload-source" disabled={state().disabled} onClick={() => controller.browseFolder()}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M3 6a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"></path>
                  </svg>
                  <span>{state().words.folder}</span>
                </button>
              </Show>
              <Show when={state().camera}>
                <button type="button" data-slot="media-upload-source" disabled={state().disabled} onClick={() => controller.capture('camera')}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"></path>
                    <path d="M12 9.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"></path>
                  </svg>
                  <span>{state().words.camera}</span>
                </button>
              </Show>
              <Show when={state().voice}>
                <button type="button" data-slot="media-upload-source" disabled={state().disabled} onClick={() => controller.capture('voice')}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"></path>
                    <path d="M5 11a7 7 0 0 0 14 0"></path>
                    <path d="M12 18v3"></path>
                  </svg>
                  <span>{state().words.voice}</span>
                </button>
              </Show>
              <Show when={state().screen}>
                <button type="button" data-slot="media-upload-source" disabled={state().disabled} onClick={() => controller.capture('screen')}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"></path>
                    <path d="M8 21h8"></path>
                    <path d="M12 17v4"></path>
                  </svg>
                  <span>{state().words.screen}</span>
                </button>
              </Show>
              <Show when={state().link}>
                <button type="button" data-slot="media-upload-source" disabled={state().disabled} onClick={() => controller.askLink()}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"></path>
                    <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"></path>
                  </svg>
                  <span>{state().words.link}</span>
                </button>
              </Show>
            </div>
          </Show>
          <Show when={state().linking}>
            <div data-slot="media-upload-linking">
              <input type="url" data-slot="media-upload-address" autocomplete="off" placeholder={state().words.linkHint} aria-label={state().words.linkHint} />
              <button type="button" data-slot="button" data-variant="solid" disabled={state().fetching} onClick={() => controller.fetchLink()}>{state().words.add}</button>
            </div>
          </Show>
        </div>
      </Show>
      <Show when={state().problem}>
        <p data-slot="media-upload-problem">{state().problem}</p>
      </Show>
      <Show when={state().totalOn}>
        <div data-slot="media-upload-total" style={{ '--p': state().totalP }}>
          <i aria-hidden="true"></i>
          <span>{state().totalWords}</span>
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" aria-pressed={state().paused ? 'true' : 'false'} onClick={() => controller.pause()}>{state().pauseLabel}</button>
        </div>
      </Show>
      <Show when={state().some}>
        <ol data-slot="media-upload-files">
          <For each={state().files} keyed={(f: any) => f.id}>
            {(f$: () => any) => (
              <li data-slot="media-upload-item" data-id={f$().id} data-held={f$().held ? '' : undefined}>
                <div data-slot="media-upload-card" tabindex="0" role="group" aria-label={f$().said} data-status={f$().status} data-movable={f$().movable ? '' : undefined} data-tinted={f$().tinted ? '' : undefined} style={{ '--p': f$().p, '--tint': f$().tint }}>
                  <div data-slot="media-upload-head">
                    <Show when={f$().canRemove}>
                      <button type="button" data-slot="media-upload-button" data-remove="" aria-label={f$().removeLabel} title={f$().removeLabel} onClick={() => controller.remove(f$().id)}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                      </button>
                    </Show>
                    <div data-slot="media-upload-about">
                      <Show when={f$().naming}>
                        <input type="text" data-slot="media-upload-naming" autocomplete="off" aria-label={f$().nameLabel} />
                      </Show>
                      <Show when={!f$().naming && f$().canName}>
                        <button type="button" data-slot="media-upload-name" aria-label={f$().nameLabel} onClick={() => controller.rename(f$().id)}>{f$().name}</button>
                      </Show>
                      <Show when={!f$().naming && !f$().canName}>
                        <b data-slot="media-upload-name">{f$().name}</b>
                      </Show>
                      <small>{f$().note}</small>
                    </div>
                    <div data-slot="media-upload-actions">
                      <Show when={f$().canRetry}>
                        <button type="button" data-slot="media-upload-button" aria-label={f$().retryLabel} title={f$().retryLabel} onClick={() => controller.retry(f$().id)}>
                          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                            <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                            <path d="M21 3v5h-5"></path>
                            <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                            <path d="M3 21v-5h5"></path>
                          </svg>
                        </button>
                      </Show>
                      <Show when={f$().canCut}>
                        <button type="button" data-slot="media-upload-button" aria-label={f$().cutLabel} title={f$().cutLabel} onClick={() => controller.cut(f$().id)}>
                          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                            <path d="M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"></path>
                            <path d="M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"></path>
                            <path d="M20 4 8.1 15.9"></path>
                            <path d="m14.5 14.5 5.5 5.5"></path>
                            <path d="M8.1 8.1 12 12"></path>
                          </svg>
                        </button>
                      </Show>
                      <Show when={f$().canEdit}>
                        <button type="button" data-slot="media-upload-button" aria-label={f$().editLabel} title={f$().editLabel} onClick={() => controller.edit(f$().id)}>
                          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                            <path d="M12 20h9"></path>
                            <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
                          </svg>
                        </button>
                      </Show>
                      <Show when={f$().canSend}>
                        <button type="button" data-slot="media-upload-button" aria-label={f$().sendLabel} title={f$().sendLabel} onClick={() => controller.sendOne(f$().id)}>
                          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                            <path d="M12 19V6"></path>
                            <path d="m6.5 11.5 5.5-5.5 5.5 5.5"></path>
                          </svg>
                        </button>
                      </Show>
                    </div>
                  </div>
                  <div data-slot="media-upload-picture" data-natural={f$().natural ? '' : undefined} data-fixed={f$().fixed ? '' : undefined} style={{ '--ratio': f$().ratio, '--tall': f$().tall }}>
                    <Show when={f$().photo}>
                      <img alt="" draggable="false" decoding="async" src={f$().poster} />
                    </Show>
                    <Show when={f$().film}>
                      <video preload="metadata" tabindex="-1" aria-hidden="true" data-src={f$().filmUrl}></video>
                    </Show>
                    <Show when={f$().sound}>
                      <audio preload="metadata" data-src={f$().url}></audio>
                    </Show>
                    <Show when={f$().sound}>
                      <svg data-slot="media-upload-wave" viewBox="0 0 260 40" preserveAspectRatio="none" aria-hidden="true"><path d={f$().shape}></path><path d={f$().shape}></path></svg>
                    </Show>
                    <Show when={f$().page}>
                      <pre data-slot="media-upload-page" aria-hidden="true">{f$().text}</pre>
                    </Show>
                    <Show when={f$().paper}>
                      <span data-slot="media-upload-paper">{f$().kind}</span>
                    </Show>
                    <Show when={f$().plays}>
                      <div data-slot="media-upload-player">
                        <button type="button" data-slot="media-upload-button" data-play="" aria-label={f$().playLabel} title={f$().playLabel} onClick={() => controller.play(f$().id)}>
                          <span>
                            <Show when={f$().playing}>
                              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                                <path d="M7 4h3v16H7Z"></path>
                                <path d="M14 4h3v16h-3Z"></path>
                              </svg>
                            </Show>
                            <Show when={!f$().playing}>
                              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M7 4v16l13-8Z"></path></svg>
                            </Show>
                          </span>
                        </button>
                        <input type="range" data-slot="media-upload-seek" min="0" max="1000" step="1" aria-label={f$().seekLabel} />
                        <span data-slot="media-upload-time" aria-hidden="true" data-length={f$().length}></span>
                        <Show when={f$().film}>
                          <button type="button" data-slot="media-upload-button" aria-label={f$().muteLabel} title={f$().muteLabel} onClick={() => controller.mute(f$().id)}>
                            <span>
                              <Show when={f$().loud}>
                                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                                  <path d="M11 5 6 9H3v6h3l5 4Z"></path>
                                  <path d="M15.5 8.5a5 5 0 0 1 0 7"></path>
                                  <path d="M18.5 5.5a9 9 0 0 1 0 13"></path>
                                </svg>
                              </Show>
                              <Show when={!f$().loud}>
                                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                                  <path d="M11 5 6 9H3v6h3l5 4Z"></path>
                                  <path d="m22 9-6 6"></path>
                                  <path d="m16 9 6 6"></path>
                                </svg>
                              </Show>
                            </span>
                          </button>
                        </Show>
                      </div>
                    </Show>
                    <Show when={f$().trim}>
                      <div data-slot="media-upload-cut" style={{ '--a': f$().a, '--b': f$().b }}>
                        <div data-slot="media-upload-track">
                          <i aria-hidden="true"></i>
                          <button type="button" data-cut="a" role="slider" aria-valuemin="0" aria-label={state().words.from} aria-valuenow={f$().aNow} aria-valuemax={f$().all} aria-valuetext={f$().trimTime}></button>
                          <button type="button" data-cut="b" role="slider" aria-valuemin="0" aria-label={state().words.to} aria-valuenow={f$().bNow} aria-valuemax={f$().all} aria-valuetext={f$().trimTime}></button>
                        </div>
                        <span>{f$().trimTime}</span>
                        <button type="button" onClick={() => controller.cancelCut()}>{state().words.cancel}</button>
                        <button type="button" data-main="" onClick={() => controller.applyCut()}>{state().words.done}</button>
                      </div>
                    </Show>
                    <Show when={f$().busy}>
                      <svg data-slot="media-upload-ring" viewBox="0 0 36 36" aria-hidden="true">
                        <circle cx="18" cy="18" r="14"></circle>
                        <circle cx="18" cy="18" r="14" pathLength="1"></circle>
                      </svg>
                    </Show>
                    <Show when={f$().status === 'done'}>
                      <i data-slot="media-upload-tick" aria-hidden="true">
                        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>
                      </i>
                    </Show>
                  </div>
                </div>
              </li>
            )}
          </For>
        </ol>
      </Show>
      <Show when={state().undo || state().start}>
        <div data-slot="media-upload-foot">
          <Show when={state().undo}>
            <span data-slot="media-upload-undo">
              <span>{state().undo}</span>
              <button type="button" onClick={() => controller.undo()}>{state().words.undo}</button>
            </span>
          </Show>
          <Show when={state().start}>
            <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.start()}>{state().start}</button>
          </Show>
        </div>
      </Show>
      <span data-slot="sr-only" role="status">{state().said}</span>
      <Show when={state().cam}>
        <div data-slot="media-upload-capture" data-us="" role="dialog" aria-modal="true" aria-label={state().camLabel} data-kind={state().cam} data-recording={state().camOn ? '' : undefined}>
          <div data-slot="media-upload-booth">
            <Show when={state().cam !== 'voice'}>
              <video data-slot="media-upload-live" aria-hidden="true"></video>
            </Show>
            <Show when={state().cam === 'voice'}>
              <canvas data-slot="media-upload-levels" aria-hidden="true"></canvas>
            </Show>
            <Show when={state().camError}>
              <p role="alert">{state().camError}</p>
            </Show>
            <Show when={state().camOn}>
              <span data-slot="media-upload-clock"><i aria-hidden="true"></i>{state().camTime}</span>
            </Show>
            <div data-slot="media-upload-desk">
              <button type="button" data-slot="media-upload-button" aria-label={state().words.close} title={state().words.close} onClick={() => controller.closeCapture()}>
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
              </button>
              <button type="button" data-slot="media-upload-shutter" aria-label={state().camOn ? state().words.done : state().camFilm ? state().words.record : state().words.shoot} data-film={state().camFilm || state().cam !== 'camera' ? '' : undefined} disabled={!state().camLive} onClick={() => controller.shutter()}><i></i></button>
              <Show when={state().camMany}>
                <button type="button" data-slot="media-upload-button" aria-label={state().words.flip} title={state().words.flip} onClick={() => controller.flipCamera()}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                    <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                    <path d="M21 3v5h-5"></path>
                    <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                    <path d="M3 21v-5h5"></path>
                  </svg>
                </button>
              </Show>
              <Show when={!state().camMany}>
                <span></span>
              </Show>
            </div>
            <Show when={state().camChoose}>
              <SegmentedControl data-part="media-upload-modes" aria-label={state().camLabel} value={state().camMode} onValueChange={($value: any) => controller.captureMode($value)}>
                <SegmentedControlIndicator></SegmentedControlIndicator>
                <SegmentedControlItem value="photo">{state().words.photo}</SegmentedControlItem>
                <SegmentedControlItem value="film">{state().words.film}</SegmentedControlItem>
              </SegmentedControl>
            </Show>
          </div>
        </div>
      </Show>
      <Show when={state().editing}>
        <div data-slot="media-upload-editor" data-us="" role="dialog" aria-modal="true" aria-label={state().editLabel}>
          <PhotoEditor image={state().editUrl} alt={state().editName} closable={true} maxSize={state().editSize} type={state().editType} words={state().editorWords} onSave={($event) => controller.edited($event)} onDismiss={() => controller.closeEditor()} />
        </div>
      </Show>
    </section>
  )
}
