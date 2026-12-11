// A video course: the lesson playing, the lessons with what's done, Mark complete, and the
// course's progress ring.
import { define } from '../define'

export interface Lesson { id: string; title: string; minutes: number; done?: boolean }
type Options = { heading?: string; subheading?: string; course: string; lessons: Lesson[]; poster?: string; src?: string; onComplete?: (e: { id: string; done: number; total: number }) => void }

export function createVideoCourse(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'course', 'lessons', 'poster', 'src'],
    local: { current: '', done: [] as string[] },
    reveal: 0.15,
    view: (p, l) => {
      const lessons = p.lessons ?? []
      const isDone = (x: Lesson) => !!x.done || l.done.includes(x.id)
      const cur = lessons.find((x) => x.id === l.current) ?? lessons.find((x) => !isDone(x)) ?? lessons[0]
      const done = lessons.filter(isDone).length
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        course: p.course ?? '',
        poster: p.poster, src: p.src,
        caption: cur ? `Lesson ${lessons.indexOf(cur) + 1}: ${cur.title}` : '',
        duration: (cur?.minutes ?? 1) * 60,
        list: lessons.map((x, i) => ({ ...x, n: i + 1, on: x.id === cur?.id, finished: isDone(x), meta: `${x.minutes} min` })),
        percent: lessons.length ? Math.round((done / lessons.length) * 100) : 0,
        doneText: `${done} of ${lessons.length} lessons`,
        curDone: cur ? isDone(cur) : false,
        markLabel: cur && isDone(cur) ? 'Completed' : 'Mark complete',
      }
    },
    actions: (ctx) => ({
      pick(id: string) { ctx.update({ current: id }) },
      complete() {
        const lessons = ctx.props().lessons ?? []
        const l = ctx.local()
        const cur = lessons.find((x) => x.id === l.current) ?? lessons.find((x) => !x.done && !l.done.includes(x.id)) ?? lessons[0]
        if (!cur || cur.done || l.done.includes(cur.id)) return
        const done = [...l.done, cur.id]
        const next = lessons.find((x) => !x.done && !done.includes(x.id))
        ctx.update({ done, current: next?.id ?? cur.id })
        ctx.emit('complete', { id: cur.id, done: lessons.filter((x) => x.done || done.includes(x.id)).length, total: lessons.length })
      },
    }),
  })
}
