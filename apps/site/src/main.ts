// Landing page: mount the live Pro scenes. Each element already carries the parts a Pro
// component expects (`data-slot="<slug>"`, a canvas and a content part).
import '@uiverse/theme'
import '@uiverse/pro/styles.css'
import { createSilk } from '@uiverse/pro/silk'
import { createGlassBlob } from '@uiverse/pro/glass-blob'
import { createCrystal } from '@uiverse/pro/crystal'
import { createLiquidChrome } from '@uiverse/pro/liquid-chrome'
import { createSynthTerrain } from '@uiverse/pro/synth-terrain'
import { createGalaxy } from '@uiverse/pro/galaxy'
import { createParticleMorph } from '@uiverse/pro/particle-morph'

const scenes: Record<string, (options?: { speed?: number; colors?: string[] }) => { mount(root: HTMLElement): void }> = {
  silk: createSilk,
  'glass-blob': createGlassBlob,
  crystal: createCrystal,
  'liquid-chrome': createLiquidChrome,
  'synth-terrain': createSynthTerrain,
  galaxy: createGalaxy,
  'particle-morph': createParticleMorph,
}

for (const el of document.querySelectorAll<HTMLElement>('[data-shader]')) {
  const create = scenes[el.dataset.shader!]
  create?.({ speed: el.classList.contains('hero') ? 0.7 : 1 }).mount(el)
}
