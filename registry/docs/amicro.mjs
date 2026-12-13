// Docs for the components ported from Amicro (MIT © 2026 Syed Subhan Uddin,
// github.com/Subhan-code/Amicro--Micro-transitions-). See ui.mjs for the shape.
export default {
  loader: {
    intro: [
      'One loader, 130-odd styles: bouncing and pulsing dots, bars and waveforms, rings and spinners, morphing shapes, Apple-style indicators (Dynamic Island, Face ID, sound wave) and text loaders. Pick one with `variant`; every style is pure CSS, so nothing runs in JavaScript while it spins.',
      'Styles are drawn in the text colour, with the theme’s primary colour for accents, and scale with `size`. Text styles take their words from `text`.',
    ],
    a11y: [
      '`role="status"` with a hidden label (“Loading…” by default), so it is announced once; the drawing is `aria-hidden`.',
      'Under reduced motion the styles slow to a third of their speed rather than stopping, so the page still shows it is busy.',
    ],
    props: {
      variant: ["'bounce-dots'", 'The style, e.g. `ring-sweep`, `siri-wave`, `dynamic-island`, `morph`, `text-shimmer`. All names are listed in `LOADERS` from `@uispace/core/loader`.'],
      label: ["'Loading…'", 'What is loading, for screen readers.'],
      text: ['by style', 'The words shown by the text styles (`typing`, `text-shimmer`, `spring-text-pop`…).'],
      size: ["'md'", '`sm`, `md` or `lg`.'],
    },
    demos: [
      { id: 'rings', name: 'Rings', text: 'A comet tail chasing round a faint track.', state: { variant: "'comet-spinner'" }, controls: [] },
      { id: 'wave', name: 'Waveform', text: 'Bars rising and falling like a voice.', state: { variant: "'siri-wave'" }, controls: [] },
      { id: 'island', name: 'Dynamic Island', text: 'A pill that breathes wider, with a live dot and level bars.', state: { variant: "'dynamic-island'" }, controls: [] },
      { id: 'shape', name: 'Morphing shape', text: 'A square that rounds into a circle as it turns.', state: { variant: "'morph'" }, controls: [] },
      { id: 'text', name: 'Shimmering text', text: 'A highlight sweeping across the words, for an AI that is thinking.', state: { variant: "'text-shimmer'" }, props: { text: "'Thinking it through'" }, controls: [] },
    ],
    faq: [
      ['Why one component instead of a hundred?', 'They share everything except the drawing: the label, the sizes and the reduced-motion behaviour. Switching style is one prop, so you can try them in place.'],
      ['Where do the styles come from?', 'They are ported from Amicro by Syed Subhan Uddin (MIT), redrawn in CSS.'],
    ],
    pairs: ['button', 'card', 'empty'],
    related: ['spinner', 'skeleton', 'progress-ring'],
  },
}
