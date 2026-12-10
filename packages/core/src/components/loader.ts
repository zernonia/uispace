// Loader: a loading indicator in one of 130-odd styles (dots, bars, rings, spinners, shapes,
// Apple-style and text loaders), ported from Amicro (MIT, github.com/Subhan-code/Amicro--Micro-transitions-).
// The drawing is pure CSS keyed on `data-loader`; this only lays out how many parts a style
// draws, and the words of the text styles. It is announced once, by its label.
import { define } from '../define'

/** How a style is built: `n` plain parts, or one part per character / word of its text. */
type Shape = number | { chars: string } | { words: string[] } | { text: string }

export const LOADERS = {
  // Dots
  'bounce-dots': 3, 'bobbing-dots': 3, 'bouncing-dots': 3, 'pulse-dots': 3, 'pulsating-dots': 3, 'fade-dots': 4,
  'wave-dots': 5, 'apple-pulse-dots': 3, 'typing-indicator': 3, 'floating-diamonds': 3, 'swapping-dots': 2,
  'smooth-dot-shift': 4, 'magnetic-dots': 2, 'liquid-dots': 2, 'grid-dots': 9, 'spring-dot-matrix': 9,
  'diamond-grid': 4, 'zig-zag-pulse': 6, 'conveyor-loop': 8, 'newtons-cradle': 4,
  // Bars and lines
  'bar-cascade': 5, 'bouncing-bars': 3, 'elastic-bars': 3, 'siri-wave': 5, 'apple-equalizer': 4, 'apple-sound-wave': 5,
  'waveform-loader': 8, 'symmetric-wave': 9, 'morphing-bars': 3, 'fluid-bars': 4, 'square-accordion': 3,
  'accordion-loader': 4, 'bouncing-lines': 3, 'spring-bars': 3, 'stacked-bar-pulse': 3, 'sliding-bars': 2,
  'shimmer-line': 1, 'bar-sweep': 1, 'wave-physics-loader': 15,
  // Rings and spinners
  'ring-sweep': 1, 'double-ring': 2, 'concentric-ring': 3, 'offset-rings': 2, 'twin-orbit': 2, 'watch-spinner': 3,
  'swirling-spinner': 2, 'intersecting-rings': 2, 'dual-arc': 1, 'spiral-spinner': 1, 'haptic-ring': 1,
  'breathe-ring': 1, 'dash-ring': 1, 'dashed-spiral': 1, 'gears': 2, 'smooth-ring': 1, 'fade-arc': 1,
  'arc-tracer': 1, 'app-icon-load': 1, 'gradient-arc': 1, 'comet-spinner': 1, 'classic-spinner': 12,
  'ios-spinner': 12, 'dot-spinner': 8, 'dots-ring': 8, 'circular-bars': 8, 'triple-dot-spinner': 3,
  'trailing-dots': 5, 'orbiting-dot': 1, 'orbiting-circles': 2, 'fluid-dot-orbit': 1, 'line-spinner': 1,
  'clock-spinner': 2, 'radar-sweep': 1,
  // Pulses and ripples
  'pulse': 2, 'pulse-dot': 1, 'apple-scale-pulse': 2, 'concentric-pulse': 3, 'ripple-effect': 3,
  'spring-ring-expand': 2, 'breathing-glow': 1, 'apple-breathe': 6, 'heartbeat': 1, 'pumping-heart': 1,
  // Shapes
  'morph': 1, 'morphing': 1, 'morphing-shape': 1, 'apple-icon-morph': 1, 'breathing-square': 1, 'pulse-square': 1,
  'morphing-ring': 1, 'smooth-rounded-square': 1, 'fluid-diamond': 1, 'diamond-rotate-spring': 1,
  'cube-flip-spring': 1, 'flip-square': 1, 'square-spinner': 1, 'cross-spinner': 2, 'rotating-cross': 2,
  'expanding-cross': 2, 'concentric-squares': 2, 'spinning-squares': 2, 'wandering-cube': 1, 'square-grid': 4,
  'shape-shift-grid': 4, 'square-snake': 9, 'morph-dot-ring': 4, 'origami-shape': 2, 'hourglass': 2,
  'pendulum': 1, 'bouncing-square': 1, 'elastic-square': 1, 'drop-dot': 1, 'morphing-infinity': 2,
  'infinity-path': 1, 'minimal-triangle': 1, 'rotating-triangle': 1, 'hexagon-spinner': 1, 'spring-hexagon': 1,
  // Interface
  'dynamic-island': 4, 'face-id-scan': 1, 'glassmorphic-card': 2, 'fluid-skeleton': 1, 'skeleton-loader': 4,
  'mac-terminal': { text: '~ %' }, 'terminal-loader': { words: ['loading...', ''] },
  // Text
  'typing': { text: 'Loading' }, 'text-blink': { text: 'Thinking' }, 'text-dots': { words: ['Thinking', '.', '.', '.'] },
  'text-shimmer': { text: 'Thinking' }, 'text-shimmer-wave': { chars: 'Thinking' }, 'spring-text-pop': { chars: 'Loading...' },
  'apple-text-reveal': { text: 'Loading' }, 'text-morph': { words: ['Loading', 'Wait'] }, 'apple-unlock': { text: 'Slide to unlock' },
} satisfies Record<string, Shape>

export type LoaderVariant = keyof typeof LOADERS

const parts = (variant: LoaderVariant, text?: string) => {
  const shape: Shape = LOADERS[variant] ?? 1
  if (typeof shape === 'number') return Array.from({ length: shape }, (_, i) => ({ i, t: '' }))
  if ('chars' in shape) return [...(text ?? shape.chars)].map((c, i) => ({ i, t: c === ' ' ? ' ' : c }))
  if ('words' in shape) return shape.words.map((w, i) => ({ i, t: i === 0 && text ? text : w }))
  return [{ i: 0, t: text ?? shape.text }]
}

type Options = { variant?: LoaderVariant; label?: string; text?: string; size?: 'sm' | 'md' | 'lg' }

export function createLoader(options: Options) {
  return define(options, {
    props: ['variant', 'label', 'text', 'size'],
    local: {},
    view: (p) => {
      const variant: LoaderVariant = p.variant && p.variant in LOADERS ? p.variant : 'bounce-dots'
      const list = parts(variant, p.text)
      return { variant, size: p.size ?? 'md', label: p.label ?? 'Loading…', parts: list, count: String(list.length) }
    },
    actions: () => ({}),
  })
}
