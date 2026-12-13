// Vue adapter: create on mount, update on prop change, destroy on unmount. No behaviour.
import { defineComponent, h, ref, onMounted, onBeforeUnmount, watch, TransitionGroup, type PropType } from 'vue'
import { createMotion, controllers, type MotionController, type MotionProps } from '@uispace/core/motion'

const pick = (p: any): MotionProps => ({
  initial: p.initial, animate: p.animate, exit: p.exit, variants: p.variants,
  transition: p.transition, whileHover: p.whileHover, whilePress: p.whilePress, layoutSiblings: p.layoutSiblings,
})

export const Motion = /* @__PURE__ */ defineComponent({
  name: 'Motion',
  props: {
    as: { type: String, default: 'div' },
    initial: { type: [Object, String, Boolean] as PropType<MotionProps['initial']>, default: undefined },
    animate: [Object, String] as PropType<MotionProps['animate']>,
    exit: [Object, String] as PropType<MotionProps['exit']>,
    variants: Object as PropType<MotionProps['variants']>,
    transition: Object as PropType<MotionProps['transition']>,
    whileHover: Object as PropType<MotionProps['whileHover']>,
    whilePress: Object as PropType<MotionProps['whilePress']>,
    layoutSiblings: Boolean,
  },
  setup(props, { slots, expose }) {
    const el = ref<HTMLElement>()
    let c: MotionController | undefined
    onMounted(() => { c = createMotion(el.value!, pick(props)) })
    watch(() => pick(props), (p) => c?.update(p), { deep: true })
    onBeforeUnmount(() => c?.destroy())
    expose({ el })
    return () => h(props.as, { ref: el }, slots.default?.())
  },
})

// Exit animations: Vue keeps the node until done() is called.
export const Presence = /* @__PURE__ */ defineComponent({
  name: 'Presence',
  props: { tag: { type: String, default: 'div' } },
  setup(props, { slots }) {
    const onLeave = (el: Element, done: () => void) => {
      const c = controllers.get(el)
      c ? c.exit().then(done) : done()
    }
    return () => h(TransitionGroup, { tag: props.tag, css: false, onLeave }, slots.default)
  },
})
export * from './utils'
