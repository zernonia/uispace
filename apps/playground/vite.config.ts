import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import react from '@vitejs/plugin-react'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import solid from '@solidjs/vite-plugin'
import { fileURLToPath } from 'node:url'
import { angularJitSignals } from './vite-angular-jit'

export default defineConfig({
  base: './',
  // Generated components live in /registry, outside this app: resolve their imports from here.
  resolve: {
    alias: { '@registry': fileURLToPath(new URL('../../registry/generated', import.meta.url)) },
    dedupe: ['react', 'react-dom', 'vue', 'svelte', 'solid-js', '@solidjs/web', '@angular/core', '@angular/common', '@uiverse/core', '@uiverse/web'],
  },
  plugins: [
    angularJitSignals(/registry\/generated\/angular\/.*\.ts$/),
    vue(),
    react({ include: [/src\/(motion|gestures|components|animated)\/react\/.*\.tsx$/, /registry\/generated\/react\/.*\.tsx$/] }),
    svelte(),
    // @ui-sdk/solid ships JSX (.jsx in dist), so Solid's compiler must see it too.
    solid({ include: ['src/motion/solid/**', 'src/gestures/solid/**', 'src/components/solid/**', 'src/animated/solid/**', /registry\/generated\/solid\/.*\.tsx$/, /@ui-sdk\/solid\/dist\/.*\.jsx$/], exclude: [] }),
  ],
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 4000,
    rollupOptions: { input: { index: 'index.html', gestures: 'gestures.html', components: 'components.html' } },
  },
})
