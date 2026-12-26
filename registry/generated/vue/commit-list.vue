<script setup lang="ts">
// Generated from registry/commit-list/commit-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Commits grouped by day on a branch line, each with its check status, a copyable short hash and a body that unfolds.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCommitList, type Commit } from '@uispace/core/commit-list'

const props = defineProps<{ commits: Commit[]; branch?: string }>()
const emit = defineEmits<{ copy: [event: { sha: string }] }>()

const controller = createCommitList({
  commits: props.commits,
  branch: props.branch,
  onCopy: (event) => emit('copy', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.commits, (value) => controller.setCommits(value))
watch(() => props.branch, (value) => controller.setBranch(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'commit-list', controller: controller, agent: {'actions':{'toggle':'Unfold or fold a commit’s body: pass its id.','copy':'Copy a commit’s hash: pass the hash.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="commit-list" data-us="" ref="root">
    <header data-slot="commit-list-head">
      <span data-slot="commit-list-branch">{{ state.branch }}</span>
      <small>{{ state.count }}</small>
    </header>
    <div v-for="d in state.days" :key="d.id" data-slot="commit-list-day">
      <h3>Commits on {{ d.label }}</h3>
      <ol>
        <li v-for="c in d.commits" :key="c.id" data-slot="commit-list-commit" :data-checks="c.checks" :style="{ '--i': c.i }">
          <div data-slot="commit-list-main">
            <p data-slot="commit-list-message">
              {{ c.message }}
              <button v-if="c.hasBody" type="button" data-slot="commit-list-more" aria-label="Show the message" :aria-expanded="c.open ? 'true' : 'false'" @click="controller.toggle(c.id)">…</button>
            </p>
            <pre v-if="c.open" data-slot="commit-list-body">{{ c.body }}</pre>
            <p data-slot="commit-list-meta">
              <span data-slot="commit-list-avatar" aria-hidden="true">
                <img v-if="c.avatar" data-slot="commit-list-photo" alt="" draggable="false" decoding="async" :src="c.avatar" />
                {{ c.initials }}
              </span>
              <b>{{ c.author }}</b>
               committed 
              {{ c.time }}
            </p>
          </div>
          <span data-slot="commit-list-checks" role="img" :aria-label="c.checksText"></span>
          <button type="button" data-slot="commit-list-sha" :data-copied="c.copied ? '' : undefined" :aria-label="c.copyLabel + ', copy SHA ' + c.sha" @click="controller.copy(c.sha)">{{ c.copyLabel }}</button>
        </li>
      </ol>
    </div>
  </section>
</template>
