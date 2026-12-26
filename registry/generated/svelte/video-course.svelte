<script lang="ts">
  // Generated from registry/video-course/video-course.spec.mjs: edit the spec, then run `pnpm generate`.
  // A video course: the lesson playing, the lesson list with progress, Mark complete and a course ring.
  import { onMount, untrack } from 'svelte'
  import { createVideoCourse, type Lesson } from '@uispace/core/blocks/video-course'
  import VideoPlayer from './video-player.svelte'
  import ProgressRing from './progress-ring.svelte'

  let { heading, subheading, course, lessons, poster, src, oncomplete, class: className }: {
    heading?: string
    subheading?: string
    course: string
    lessons: Lesson[]
    poster?: string
    src?: string
    oncomplete?: (event: { id: string; done: number; total: number }) => void
    class?: string
  } = $props()

  const controller = createVideoCourse({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    course: untrack(() => course),
    lessons: untrack(() => lessons),
    poster: untrack(() => poster),
    src: untrack(() => src),
    onComplete: (event) => oncomplete?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setCourse(course))
  $effect(() => controller.setLessons(lessons))
  $effect(() => controller.setPoster(poster))
  $effect(() => controller.setSrc(src))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'video-course', controller: controller, agent: {'actions':{'pick':'Play a lesson: pass its id.','complete':'Mark the lesson playing as complete.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="video-course" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="video-course-grid">
    <div data-slot="video-course-main">
      <VideoPlayer src={view.src} poster={view.poster} caption={view.caption} duration={view.duration} />
      <div data-slot="block-actions">
        <small>{view.caption}</small>
        <button type="button" data-slot="button" disabled={view.curDone} onclick={() => controller.complete()}>{view.markLabel}</button>
      </div>
    </div>
    <article data-slot="block-panel" data-panel="lessons">
      <header data-slot="block-panel-head"><h3>{view.course}</h3></header>
      <div data-slot="video-course-progress">
        <ProgressRing value={view.percent} />
        <b aria-live="polite">{view.doneText}</b>
      </div>
      <ol data-slot="video-course-list">
        {#each view.list as x (x.id)}
          <li>
            <button type="button" aria-current={x.on ? 'true' : undefined} data-done={x.finished ? '' : undefined} onclick={() => controller.pick(x.id)}>
              <span aria-hidden="true">{x.n}</span>
              <span><b>{x.title}</b><small>{x.meta}</small></span>
            </button>
          </li>
        {/each}
      </ol>
    </article>
  </div>
</section>
