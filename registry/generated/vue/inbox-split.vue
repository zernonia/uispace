<script setup lang="ts">
// Generated from registry/inbox-split/inbox-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A mail client in two panes: stars pop, archiving folds a message away, and on a narrow screen the message slides over the list.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createInboxSplit, type Mail } from '@uispace/core/blocks/inbox-split'

const props = defineProps<{ mails: Mail[] }>()
const emit = defineEmits<{ archive: [event: { id: string }]; reply: [event: { id: string }] }>()

const controller = createInboxSplit({
  mails: props.mails,
  onArchive: (event) => emit('archive', event),
  onReply: (event) => emit('reply', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.mails, (value) => controller.setMails(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'inbox-split', controller: controller, agent: {'actions':{'open':'Open a message: pass its id.','back':'Go back to the list (narrow screens).','star':'Star or unstar a message: pass its id.','archive':'Archive a message: pass its id.','reply':'Start a reply to a message: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="inbox-split" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="inbox-split-app" :data-shown="state.shown ? '' : undefined">
      <div data-slot="inbox-split-list">
        <header><h2>Inbox</h2><small>{{ state.unread }} unread</small></header>
        <ul>
          <li v-for="m in state.mails" :key="m.id" data-slot="inbox-split-item" :data-on="m.on ? '' : undefined" :data-unread="m.unread ? '' : undefined" :style="{ '--i': m.i, '--hue': m.hue }">
            <button type="button" data-slot="inbox-split-open" :aria-current="m.on ? 'true' : undefined" @click="controller.open(m.id)">
              <span data-slot="inbox-split-avatar" aria-hidden="true">
                <img v-if="m.avatar" data-slot="inbox-split-image" alt="" draggable="false" decoding="async" :src="m.avatar" />
                {{ m.initials }}
              </span>
              <span data-slot="inbox-split-text">
                <span><b>{{ m.from }}</b><small>{{ m.time }}</small></span>
                <span data-slot="inbox-split-subject">{{ m.subject }}</span>
                <small>{{ m.preview }}</small>
              </span>
            </button>
            <button type="button" data-slot="inbox-split-star" :aria-pressed="m.starred ? 'true' : 'false'" :aria-label="m.starLabel" @click="controller.star(m.id)"></button>
          </li>
        </ul>
        <p v-if="state.empty" data-slot="inbox-split-zero">Inbox zero. Nice.</p>
      </div>
      <div data-slot="inbox-split-pane" aria-live="polite">
        <article v-for="o in state.open" :key="o.id" data-slot="inbox-split-message" :style="{ '--hue': o.hue }">
          <div data-slot="inbox-split-tools">
            <button type="button" data-slot="inbox-split-back" @click="controller.back()">← Inbox</button>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" @click="controller.archive(o.id)">Archive</button>
            <button type="button" data-slot="button" data-variant="solid" data-size="sm" @click="controller.reply(o.id)">Reply</button>
          </div>
          <h3>{{ o.subject }}<em v-if="o.label">{{ o.label }}</em></h3>
          <p data-slot="inbox-split-from">
            <span data-slot="inbox-split-avatar" aria-hidden="true">
              <img v-if="o.avatar" data-slot="inbox-split-image" alt="" draggable="false" decoding="async" :src="o.avatar" />
              {{ o.initials }}
            </span>
            <span><b>{{ o.from }}</b><small>{{ o.email }}</small></span>
            <small>{{ o.time }}</small>
          </p>
          <div data-slot="inbox-split-body"><p v-for="t in o.paragraphs" :key="t.id">{{ t.t }}</p></div>
        </article>
      </div>
    </div>
  </section>
</template>
