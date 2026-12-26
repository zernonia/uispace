<script setup lang="ts">
// Generated from registry/cookie-consent/cookie-consent.spec.mjs: edit the spec, then run `pnpm generate`.
// A cookie notice: accept, reject, or open the choices and switch each kind on or off; once decided the card drops away.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCookieConsent, type CookieKind } from '@uispace/core/blocks/cookie-consent'

const props = defineProps<{ title: string; text: string; kinds: CookieKind[] }>()
const emit = defineEmits<{ decide: [event: { accepted: string[] }] }>()

const controller = createCookieConsent({
  title: props.title,
  text: props.text,
  kinds: props.kinds,
  onDecide: (event) => emit('decide', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.text, (value) => controller.setText(value))
watch(() => props.kinds, (value) => controller.setKinds(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'cookie-consent', controller: controller, agent: {'actions':{'customize':'Open the choices per kind of cookie.','flip':'Switch one kind of cookie on or off: pass its id.','acceptAll':'Accept every cookie.','rejectAll':'Reject every optional cookie.','save':'Save the choices as they are.','reopen':'Show the notice again.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="cookie-consent" data-block="" data-us="" ref="root">
    <template v-if="!state.decided">
      <div data-slot="cookie-consent-card" role="region" :aria-label="state.title" :data-leaving="state.leaving ? '' : undefined" :data-open="state.open ? '' : undefined">
        <h2>{{ state.title }}</h2>
        <p>{{ state.text }}</p>
        <div data-slot="cookie-consent-choices">
          <div>
            <div v-for="k in state.kinds" :key="k.id" data-slot="cookie-consent-kind">
              <span><strong>{{ k.label }}</strong><span>{{ k.text }}</span></span>
              <button type="button" role="switch" data-slot="cookie-consent-switch" :aria-checked="k.on ? 'true' : 'false'" :aria-disabled="k.required ? 'true' : undefined" :aria-label="k.label" @click="controller.flip(k.id)"><span aria-hidden="true"></span></button>
            </div>
          </div>
        </div>
        <div data-slot="cookie-consent-actions">
          <button type="button" data-slot="button" data-variant="ghost" :aria-expanded="state.open ? 'true' : 'false'" @click="controller.customize()">{{ state.open ? 'Hide choices' : 'Customize' }}</button>
          <button type="button" data-slot="button" data-variant="outline" @click="controller.rejectAll()">Reject all</button>
          <template v-if="state.open">
            <button type="button" data-slot="button" data-variant="solid" @click="controller.save()">Save choices</button>
          </template>
          <template v-else>
            <button type="button" data-slot="button" data-variant="solid" @click="controller.acceptAll()">Accept all</button>
          </template>
        </div>
      </div>
    </template>
    <template v-else>
      <p data-slot="cookie-consent-saved" role="status">
        Your cookie choices are saved. 
        <button type="button" @click="controller.reopen()">Change them</button>
      </p>
    </template>
  </section>
</template>
