<script setup lang="ts">
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The scrolling emoji grid, in sections: arrow keys move, Enter or a click picks. Its children (an Empty) sit inside it.
import { useEmojiPickerContext } from './emoji-picker-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useEmojiPickerContext('Grid')
</script>

<template>
  <div data-slot="emoji-picker-grid" role="group" aria-label="Emoji">
    <section v-for="s in state.sections" :key="s.id" data-slot="emoji-picker-section" :data-section="s.id">
      <h4>{{ s.label }}</h4>
      <div data-slot="emoji-picker-items">
        <button v-for="x in s.items" :key="x.id" type="button" data-slot="emoji-picker-emoji" :aria-label="x.n" :tabindex="x.on ? 0 : -1" :data-active="x.on ? '' : undefined" :data-picked="x.picked ? '' : undefined" @pointerenter="controller.hover(x.id)" @focus="controller.hover(x.id)" @click="controller.pick(x.id)">{{ x.e }}</button>
      </div>
    </section>
    <slot>

    </slot>
  </div>
</template>
