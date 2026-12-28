// Generated from registry/media-upload/media-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// Files from anywhere: dropped, pasted, a folder, a link, the camera, the microphone, the screen. Photos, films and sound show and play at once, are checked and made ready, and go up in pieces that survive a lost connection.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createMediaUpload, type MediaFile, type SendFile, type MediaLimits, type MediaImages, type MediaSource, type MediaWords, type MediaCheck, type MediaTransform, type MediaUnsend, type MediaRename, type MediaPoster } from '@uispace/core/media-upload'
import { PhotoEditor } from './photo-editor'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'

@Component({
  selector: 'us-media-upload',
  imports: [PhotoEditor, SegmentedControl, SegmentedControlIndicator, SegmentedControlItem],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="media-upload" data-us [attr.aria-label]="state().prompt" [attr.data-layout]="state().layout" [attr.data-fit]="state().fit" [attr.data-parallax]="state().parallax ? '' : undefined" [attr.data-over]="state().over ? '' : undefined" [attr.data-near]="state().near ? '' : undefined" [attr.data-some]="state().some ? '' : undefined" [attr.data-one]="state().many ? undefined : ''" [attr.data-disabled]="state().disabled ? '' : undefined" [attr.class]="hostClass()" [style.--parallax]="state().parallaxHalf" [style.--parallax-by]="state().parallaxBy">
      <input type="file" data-slot="media-upload-input" tabindex="-1" aria-hidden="true" [attr.accept]="state().accept || undefined" [multiple]="state().many" [disabled]="state().disabled" />
      @if (state().field) {
        <input type="file" data-slot="media-upload-value" tabindex="-1" aria-hidden="true" [attr.name]="state().field" [multiple]="state().many" />
      }
      @if (state().textField) {
        <input type="hidden" data-slot="media-upload-text" [attr.name]="state().textField" />
      }
      @if (!state().full) {
        <div data-slot="media-upload-add">
          <button type="button" data-slot="media-upload-browse" [disabled]="state().disabled" (click)="controller.browse()">
            <span data-slot="media-upload-pile" aria-hidden="true">
              <i></i>
              <i></i>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                  <path d="M12 15V4"></path>
                  <path d="m7.5 8.5 4.5-4.5 4.5 4.5"></path>
                  <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"></path>
                </svg>
              </i>
            </span>
            <span data-slot="media-upload-words">
              <b>{{ state().prompt }}</b>
              @if (state().hint) {
                <small>{{ state().hint }}</small>
              }
            </span>
            <span data-slot="media-upload-choose" aria-hidden="true">{{ state().words.choose }}</span>
          </button>
          @if (state().sources) {
            <div data-slot="media-upload-sources">
              @if (state().folder) {
                <button type="button" data-slot="media-upload-source" [disabled]="state().disabled" (click)="controller.browseFolder()">
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                    <path d="M3 6a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"></path>
                  </svg>
                  <span>{{ state().words.folder }}</span>
                </button>
              }
              @if (state().camera) {
                <button type="button" data-slot="media-upload-source" [disabled]="state().disabled" (click)="controller.capture('camera')">
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                    <path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"></path>
                    <path d="M12 9.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"></path>
                  </svg>
                  <span>{{ state().words.camera }}</span>
                </button>
              }
              @if (state().voice) {
                <button type="button" data-slot="media-upload-source" [disabled]="state().disabled" (click)="controller.capture('voice')">
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                    <path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"></path>
                    <path d="M5 11a7 7 0 0 0 14 0"></path>
                    <path d="M12 18v3"></path>
                  </svg>
                  <span>{{ state().words.voice }}</span>
                </button>
              }
              @if (state().screen) {
                <button type="button" data-slot="media-upload-source" [disabled]="state().disabled" (click)="controller.capture('screen')">
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                    <path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"></path>
                    <path d="M8 21h8"></path>
                    <path d="M12 17v4"></path>
                  </svg>
                  <span>{{ state().words.screen }}</span>
                </button>
              }
              @if (state().link) {
                <button type="button" data-slot="media-upload-source" [disabled]="state().disabled" (click)="controller.askLink()">
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                    <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"></path>
                    <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"></path>
                  </svg>
                  <span>{{ state().words.link }}</span>
                </button>
              }
            </div>
          }
          @if (state().linking) {
            <div data-slot="media-upload-linking">
              <input type="url" data-slot="media-upload-address" autocomplete="off" [attr.placeholder]="state().words.linkHint" [attr.aria-label]="state().words.linkHint" />
              <button type="button" data-slot="button" data-variant="solid" [disabled]="state().fetching" (click)="controller.fetchLink()">{{ state().words.add }}</button>
            </div>
          }
        </div>
      }
      @if (state().problem) {
        <p data-slot="media-upload-problem">{{ state().problem }}</p>
      }
      @if (state().totalOn) {
        <div data-slot="media-upload-total" [style.--p]="state().totalP">
          <i aria-hidden="true"></i>
          <span>{{ state().totalWords }}</span>
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" [attr.aria-pressed]="state().paused ? 'true' : 'false'" (click)="controller.pause()">{{ state().pauseLabel }}</button>
        </div>
      }
      @if (state().some) {
        <ol data-slot="media-upload-files">
          @for (f of state().files; track f.id) {
            <li data-slot="media-upload-item" [attr.data-id]="f.id" [attr.data-held]="f.held ? '' : undefined">
              <div data-slot="media-upload-card" tabindex="0" role="group" [attr.aria-label]="f.said" [attr.data-status]="f.status" [attr.data-movable]="f.movable ? '' : undefined" [attr.data-tinted]="f.tinted ? '' : undefined" [style.--p]="f.p" [style.--tint]="f.tint">
                <div data-slot="media-upload-head">
                  @if (f.canRemove) {
                    <button type="button" data-slot="media-upload-button" data-remove [attr.aria-label]="f.removeLabel" [attr.title]="f.removeLabel" (click)="controller.remove(f.id)">
                      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                    </button>
                  }
                  <div data-slot="media-upload-about">
                    @if (f.naming) {
                      <input type="text" data-slot="media-upload-naming" autocomplete="off" [attr.aria-label]="f.nameLabel" />
                    }
                    @if (!f.naming && f.canName) {
                      <button type="button" data-slot="media-upload-name" [attr.aria-label]="f.nameLabel" (click)="controller.rename(f.id)">{{ f.name }}</button>
                    }
                    @if (!f.naming && !f.canName) {
                      <b data-slot="media-upload-name">{{ f.name }}</b>
                    }
                    <small>{{ f.note }}</small>
                  </div>
                  <div data-slot="media-upload-actions">
                    @if (f.canRetry) {
                      <button type="button" data-slot="media-upload-button" [attr.aria-label]="f.retryLabel" [attr.title]="f.retryLabel" (click)="controller.retry(f.id)">
                        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                          <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                          <path d="M21 3v5h-5"></path>
                          <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                          <path d="M3 21v-5h5"></path>
                        </svg>
                      </button>
                    }
                    @if (f.canCut) {
                      <button type="button" data-slot="media-upload-button" [attr.aria-label]="f.cutLabel" [attr.title]="f.cutLabel" (click)="controller.cut(f.id)">
                        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                          <path d="M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"></path>
                          <path d="M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"></path>
                          <path d="M20 4 8.1 15.9"></path>
                          <path d="m14.5 14.5 5.5 5.5"></path>
                          <path d="M8.1 8.1 12 12"></path>
                        </svg>
                      </button>
                    }
                    @if (f.canEdit) {
                      <button type="button" data-slot="media-upload-button" [attr.aria-label]="f.editLabel" [attr.title]="f.editLabel" (click)="controller.edit(f.id)">
                        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                          <path d="M12 20h9"></path>
                          <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
                        </svg>
                      </button>
                    }
                    @if (f.canSend) {
                      <button type="button" data-slot="media-upload-button" [attr.aria-label]="f.sendLabel" [attr.title]="f.sendLabel" (click)="controller.sendOne(f.id)">
                        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                          <path d="M12 19V6"></path>
                          <path d="m6.5 11.5 5.5-5.5 5.5 5.5"></path>
                        </svg>
                      </button>
                    }
                  </div>
                </div>
                <div data-slot="media-upload-picture" [attr.data-natural]="f.natural ? '' : undefined" [attr.data-fixed]="f.fixed ? '' : undefined" [style.--ratio]="f.ratio" [style.--tall]="f.tall">
                  @if (f.photo) {
                    <img alt draggable="false" decoding="async" [attr.src]="f.poster" />
                  }
                  @if (f.film) {
                    <video preload="metadata" tabindex="-1" aria-hidden="true" [attr.data-src]="f.filmUrl"></video>
                  }
                  @if (f.sound) {
                    <audio preload="metadata" [attr.data-src]="f.url"></audio>
                  }
                  @if (f.sound) {
                    <svg data-slot="media-upload-wave" viewBox="0 0 260 40" preserveAspectRatio="none" aria-hidden="true">
                      <path [attr.d]="f.shape"></path>
                      <path [attr.d]="f.shape"></path>
                    </svg>
                  }
                  @if (f.page) {
                    <pre data-slot="media-upload-page" aria-hidden="true">{{ f.text }}</pre>
                  }
                  @if (f.paper) {
                    <span data-slot="media-upload-paper">{{ f.kind }}</span>
                  }
                  @if (f.plays) {
                    <div data-slot="media-upload-player">
                      <button type="button" data-slot="media-upload-button" data-play [attr.aria-label]="f.playLabel" [attr.title]="f.playLabel" (click)="controller.play(f.id)">
                        <span>
                          @if (f.playing) {
                            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                              <path d="M7 4h3v16H7Z"></path>
                              <path d="M14 4h3v16h-3Z"></path>
                            </svg>
                          }
                          @if (!f.playing) {
                            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M7 4v16l13-8Z"></path></svg>
                          }
                        </span>
                      </button>
                      <input type="range" data-slot="media-upload-seek" min="0" max="1000" step="1" [attr.aria-label]="f.seekLabel" />
                      <span data-slot="media-upload-time" aria-hidden="true" [attr.data-length]="f.length"></span>
                      @if (f.film) {
                        <button type="button" data-slot="media-upload-button" [attr.aria-label]="f.muteLabel" [attr.title]="f.muteLabel" (click)="controller.mute(f.id)">
                          <span>
                            @if (f.loud) {
                              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                                <path d="M11 5 6 9H3v6h3l5 4Z"></path>
                                <path d="M15.5 8.5a5 5 0 0 1 0 7"></path>
                                <path d="M18.5 5.5a9 9 0 0 1 0 13"></path>
                              </svg>
                            }
                            @if (!f.loud) {
                              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                                <path d="M11 5 6 9H3v6h3l5 4Z"></path>
                                <path d="m22 9-6 6"></path>
                                <path d="m16 9 6 6"></path>
                              </svg>
                            }
                          </span>
                        </button>
                      }
                    </div>
                  }
                  @if (f.trim) {
                    <div data-slot="media-upload-cut" [style.--a]="f.a" [style.--b]="f.b">
                      <div data-slot="media-upload-track">
                        <i aria-hidden="true"></i>
                        <button type="button" data-cut="a" role="slider" aria-valuemin="0" [attr.aria-label]="state().words.from" [attr.aria-valuenow]="f.aNow" [attr.aria-valuemax]="f.all" [attr.aria-valuetext]="f.trimTime"></button>
                        <button type="button" data-cut="b" role="slider" aria-valuemin="0" [attr.aria-label]="state().words.to" [attr.aria-valuenow]="f.bNow" [attr.aria-valuemax]="f.all" [attr.aria-valuetext]="f.trimTime"></button>
                      </div>
                      <span>{{ f.trimTime }}</span>
                      <button type="button" (click)="controller.cancelCut()">{{ state().words.cancel }}</button>
                      <button type="button" data-main (click)="controller.applyCut()">{{ state().words.done }}</button>
                    </div>
                  }
                  @if (f.busy) {
                    <svg data-slot="media-upload-ring" viewBox="0 0 36 36" aria-hidden="true">
                      <circle cx="18" cy="18" r="14"></circle>
                      <circle cx="18" cy="18" r="14" pathLength="1"></circle>
                    </svg>
                  }
                  @if (f.status === 'done') {
                    <i data-slot="media-upload-tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>
                    </i>
                  }
                </div>
              </div>
            </li>
          }
        </ol>
      }
      @if (state().undo || state().start) {
        <div data-slot="media-upload-foot">
          @if (state().undo) {
            <span data-slot="media-upload-undo">
              <span>{{ state().undo }}</span>
              <button type="button" (click)="controller.undo()">{{ state().words.undo }}</button>
            </span>
          }
          @if (state().start) {
            <button type="button" data-slot="button" data-variant="solid" (click)="controller.start()">{{ state().start }}</button>
          }
        </div>
      }
      <span data-slot="sr-only" role="status">{{ state().said }}</span>
      @if (state().cam) {
        <div data-slot="media-upload-capture" data-us role="dialog" aria-modal="true" [attr.aria-label]="state().camLabel" [attr.data-kind]="state().cam" [attr.data-recording]="state().camOn ? '' : undefined">
          <div data-slot="media-upload-booth">
            @if (state().cam !== 'voice') {
              <video data-slot="media-upload-live" aria-hidden="true"></video>
            }
            @if (state().cam === 'voice') {
              <canvas data-slot="media-upload-levels" aria-hidden="true"></canvas>
            }
            @if (state().camError) {
              <p role="alert">{{ state().camError }}</p>
            }
            @if (state().camOn) {
              <span data-slot="media-upload-clock"><i aria-hidden="true"></i>{{ state().camTime }}</span>
            }
            <div data-slot="media-upload-desk">
              <button type="button" data-slot="media-upload-button" [attr.aria-label]="state().words.close" [attr.title]="state().words.close" (click)="controller.closeCapture()">
                <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
              </button>
              <button type="button" data-slot="media-upload-shutter" [attr.aria-label]="state().camOn ? state().words.done : state().camFilm ? state().words.record : state().words.shoot" [attr.data-film]="state().camFilm || state().cam !== 'camera' ? '' : undefined" [disabled]="!state().camLive" (click)="controller.shutter()"><i></i></button>
              @if (state().camMany) {
                <button type="button" data-slot="media-upload-button" [attr.aria-label]="state().words.flip" [attr.title]="state().words.flip" (click)="controller.flipCamera()">
                  <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                    <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                    <path d="M21 3v5h-5"></path>
                    <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                    <path d="M3 21v-5h5"></path>
                  </svg>
                </button>
              }
              @if (!state().camMany) {
                <span></span>
              }
            </div>
            @if (state().camChoose) {
              <div uiSegmentedControl [value]="state().camMode" data-part="media-upload-modes" [attr.aria-label]="state().camLabel" (valueChange)="controller.captureMode($any($event))">
                <span uiSegmentedControlIndicator></span>
                <button uiSegmentedControlItem value="photo">{{ state().words.photo }}</button>
                <button uiSegmentedControlItem value="film">{{ state().words.film }}</button>
              </div>
            }
          </div>
        </div>
      }
      @if (state().editing) {
        <div data-slot="media-upload-editor" data-us role="dialog" aria-modal="true" [attr.aria-label]="state().editLabel">
          <us-photo-editor [image]="state().editUrl" [alt]="state().editName" [closable]="true" [maxSize]="state().editSize" [type]="state().editType" [words]="state().editorWords" (save)="controller.edited($event)" (dismiss)="controller.closeEditor()"></us-photo-editor>
        </div>
      }
    </section>
  `,
})
export class MediaUpload {
  readonly files = input<MediaFile[]>()
  readonly send = input<SendFile>()
  readonly unsend = input<MediaUnsend>()
  readonly accept = input<string>()
  readonly maxMb = input<number>()
  readonly maxFiles = input<number>()
  readonly limits = input<MediaLimits>()
  readonly check = input<MediaCheck>()
  readonly images = input<MediaImages>()
  readonly transform = input<MediaTransform>()
  readonly rename = input<MediaRename>()
  readonly poster = input<MediaPoster>()
  readonly sources = input<MediaSource[]>()
  readonly layout = input<'grid' | 'list' | 'cards'>()
  readonly columns = input<number>()
  readonly mediaHeight = input<'auto' | number | number[]>()
  readonly fit = input<'cover' | 'contain'>()
  readonly parallax = input<number>()
  readonly editable = input<boolean>()
  readonly renameable = input<boolean>()
  readonly manual = input<boolean>()
  readonly atOnce = input<number>()
  readonly retries = input<number>()
  readonly keep = input<string>()
  readonly dropAnywhere = input<boolean>()
  readonly noDrop = input<boolean>()
  readonly disabled = input<boolean>()
  readonly name = input<string>()
  readonly formValue = input<'files' | 'results' | 'data'>()
  readonly prompt = input<string>()
  readonly hint = input<string>()
  readonly words = input<Partial<MediaWords>>()
  readonly editorWords = input<Partial<import('@uispace/core/photo-editor').PhotoWords>>()
  readonly locale = input<string>()
  readonly filesChange = output<{ files: MediaFile[]; valid: boolean }>()
  readonly uploaded = output<{ file: MediaFile; result: unknown }>()
  readonly allUploaded = output<{ files: MediaFile[] }>()
  /** The class on <us-media-upload>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createMediaUpload({
    files: undefined,
    send: undefined,
    unsend: undefined,
    accept: undefined,
    maxMb: undefined,
    maxFiles: undefined,
    limits: undefined,
    check: undefined,
    images: undefined,
    transform: undefined,
    rename: undefined,
    poster: undefined,
    sources: undefined,
    layout: undefined,
    columns: undefined,
    mediaHeight: undefined,
    fit: undefined,
    parallax: undefined,
    editable: undefined,
    renameable: undefined,
    manual: undefined,
    atOnce: undefined,
    retries: undefined,
    keep: undefined,
    dropAnywhere: undefined,
    noDrop: undefined,
    disabled: undefined,
    name: undefined,
    formValue: undefined,
    prompt: undefined,
    hint: undefined,
    words: undefined,
    editorWords: undefined,
    locale: undefined,
    onChange: (event) => this.filesChange.emit(event),
    onUploaded: (event) => this.uploaded.emit(event),
    onAllUploaded: (event) => this.allUploaded.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setFiles(this.files()))
    effect(() => this.controller.setSend(this.send()))
    effect(() => this.controller.setUnsend(this.unsend()))
    effect(() => this.controller.setAccept(this.accept()))
    effect(() => this.controller.setMaxMb(this.maxMb()))
    effect(() => this.controller.setMaxFiles(this.maxFiles()))
    effect(() => this.controller.setLimits(this.limits()))
    effect(() => this.controller.setCheck(this.check()))
    effect(() => this.controller.setImages(this.images()))
    effect(() => this.controller.setTransform(this.transform()))
    effect(() => this.controller.setRename(this.rename()))
    effect(() => this.controller.setPoster(this.poster()))
    effect(() => this.controller.setSources(this.sources()))
    effect(() => this.controller.setLayout(this.layout()))
    effect(() => this.controller.setColumns(this.columns()))
    effect(() => this.controller.setMediaHeight(this.mediaHeight()))
    effect(() => this.controller.setFit(this.fit()))
    effect(() => this.controller.setParallax(this.parallax()))
    effect(() => this.controller.setEditable(this.editable()))
    effect(() => this.controller.setRenameable(this.renameable()))
    effect(() => this.controller.setManual(this.manual()))
    effect(() => this.controller.setAtOnce(this.atOnce()))
    effect(() => this.controller.setRetries(this.retries()))
    effect(() => this.controller.setKeep(this.keep()))
    effect(() => this.controller.setDropAnywhere(this.dropAnywhere()))
    effect(() => this.controller.setNoDrop(this.noDrop()))
    effect(() => this.controller.setDisabled(this.disabled()))
    effect(() => this.controller.setName(this.name()))
    effect(() => this.controller.setFormValue(this.formValue()))
    effect(() => this.controller.setPrompt(this.prompt()))
    effect(() => this.controller.setHint(this.hint()))
    effect(() => this.controller.setWords(this.words()))
    effect(() => this.controller.setEditorWords(this.editorWords()))
    effect(() => this.controller.setLocale(this.locale()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="media-upload"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'media-upload', controller: this.controller, agent: {'actions':{'start':'Send the files that are waiting.','pause':'Stop the uploads, or let them go on.','remove':'Take a file out: pass its id.','undo':'Bring back the file that was just taken out.','retry':'Try a file that failed again: pass its id.','edit':'Open a photo in the editor: pass its id.','play':'Play or pause a film or a sound: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
