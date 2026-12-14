import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/render.ts', 'src/agent.ts'],
  format: 'esm',
  dts: true,
  external: [/^@uispace\//, /^react/, /^vue/, /^solid-js/, /^solid-transition-group/],
})
