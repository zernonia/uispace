<script setup lang="ts">
// Generated from registry/pdf-viewer/pdf-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// Read a PDF in the page: thumbnails, zoom, search with every find marked, and text you can select. Draws only the pages near you.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPdfViewer } from '@uispace/core/pdf-viewer'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ src: string | Uint8Array | ArrayBuffer; name?: string; page?: number; height?: number; thumbnails?: boolean; worker?: string }>(), { thumbnails: undefined })
const emit = defineEmits<{ pageChange: [event: { page: number; pages: number }]; opened: [event: { pages: number; title: string }] }>()

const controller = createPdfViewer({
  src: props.src,
  name: props.name,
  page: props.page,
  height: props.height,
  thumbnails: props.thumbnails,
  worker: props.worker,
  onPageChange: (event) => emit('pageChange', event),
  onLoad: (event) => emit('opened', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.src, (value) => controller.setSrc(value))
watch(() => props.name, (value) => controller.setName(value))
watch(() => props.page, (value) => controller.setPage(value))
watch(() => props.height, (value) => controller.setHeight(value))
watch(() => props.thumbnails, (value) => controller.setThumbnails(value))
watch(() => props.worker, (value) => controller.setWorker(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'pdf-viewer', controller: controller, agent: {'actions':{'goTo':'Go to a page: pass its number.','turn':'Go on or back by a number of pages.','find':'Find words in the whole document.','next':'Go to the next find; -1 for the one before.','zoom':'Closer or further: pass 1 or -1.','fitWidth':'Make the page as wide as the frame.','download':'Save the document.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="pdf-viewer" role="group" data-us="" ref="root" :aria-label="state.label" :data-status="state.status" :style="{ '--height': state.height }">
    <div data-slot="pdf-viewer-bar">
      <button type="button" data-slot="pdf-viewer-tool" aria-label="Thumbnails" :aria-pressed="state.side ? 'true' : 'false'" @click="controller.toggleThumbnails()">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3.500 2.500h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z"></path>
          <path d="M6 2.500v11"></path>
        </svg>
      </button>
      <b data-slot="pdf-viewer-name">{{ state.label }}</b>
      <span data-slot="pdf-viewer-pager">
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Previous page" :disabled="state.first" @click="controller.turn(-1)">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 9.500 3.500-3.500 3.500 3.500"></path></svg>
        </button>
        <input data-slot="pdf-viewer-number" type="text" inputmode="numeric" aria-label="Page" autocomplete="off" />
        <span data-slot="pdf-viewer-total">of {{ state.total }}</span>
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Next page" :disabled="state.last" @click="controller.turn(1)">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 6.500 3.500 3.500 3.500-3.500"></path></svg>
        </button>
      </span>
      <span data-slot="pdf-viewer-zoom">
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Further away" :disabled="!state.canOut" @click="controller.zoom(-1)">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path></svg>
        </button>
        <button type="button" data-slot="pdf-viewer-percent" aria-label="Fit the width" :data-on="state.fitted ? '' : undefined" @click="controller.fitWidth()">{{ state.percent }}</button>
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Closer" :disabled="!state.canIn" @click="controller.zoom(1)">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path><path d="M8 3.500v9"></path></svg>
        </button>
      </span>
      <button type="button" data-slot="pdf-viewer-tool" aria-label="Search" :aria-pressed="state.finding ? 'true' : 'false'" @click="controller.toggleSearch()">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M7 2.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9Z"></path>
          <path d="m10.300 10.300 3.200 3.200"></path>
        </svg>
      </button>
      <button type="button" data-slot="pdf-viewer-tool" aria-label="Download" @click="controller.download()">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 2.500v8"></path>
          <path d="M4.500 7 8 10.500 11.500 7"></path>
          <path d="M3 13.500h10"></path>
        </svg>
      </button>
    </div>
    <div data-slot="pdf-viewer-body">
      <nav v-if="state.side" data-slot="pdf-viewer-thumbs" aria-label="Pages">
        <button v-for="t in state.thumbs" :key="t.id" type="button" data-slot="pdf-viewer-thumb" :data-n="t.n" :aria-label="t.label" :aria-current="t.on ? 'page' : undefined" @click="controller.goTo(t.n)" :style="{ '--ratio': t.ratio }">
          <canvas aria-hidden="true"></canvas>
          <span aria-hidden="true">{{ t.n }}</span>
          <i v-if="t.found" aria-hidden="true">{{ t.found }}</i>
        </button>
      </nav>
      <div data-slot="pdf-viewer-view" tabindex="0" role="region" aria-label="Document">
        <div v-for="p in state.pages" :key="p.id" data-slot="pdf-viewer-page" role="group" :data-n="p.n" :aria-label="p.label" :style="{ '--w': p.w, '--h': p.h }">
          <canvas aria-hidden="true"></canvas>
          <div data-slot="pdf-viewer-marks" aria-hidden="true"></div>
          <div data-slot="pdf-viewer-text"></div>
        </div>
        <p v-if="state.status !== 'ready'" data-slot="pdf-viewer-wait" role="status">{{ state.message }}</p>
      </div>
      <div v-if="state.finding" data-slot="pdf-viewer-search" role="search">
        <input data-slot="pdf-viewer-find" type="text" aria-label="Find in the document" placeholder="Find in the document" autocomplete="off" />
        <span data-slot="pdf-viewer-found" role="status">{{ state.found }}</span>
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Previous find" :disabled="!state.hasHits" @click="controller.next(-1)">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 9.500 3.500-3.500 3.500 3.500"></path></svg>
        </button>
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Next find" :disabled="!state.hasHits" @click="controller.next(1)">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 6.500 3.500 3.500 3.500-3.500"></path></svg>
        </button>
        <button type="button" data-slot="pdf-viewer-tool" aria-label="Close the search" @click="controller.toggleSearch()">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8"></path><path d="m12 4-8 8"></path></svg>
        </button>
      </div>
    </div>
  </section>
</template>
