import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import react from '@vitejs/plugin-react'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import solid from '@solidjs/vite-plugin'
import { fileURLToPath } from 'node:url'
import { angularJitSignals } from './vite-angular-jit.ts'
import { lucideAngular } from './vite-lucide-angular.ts'

export default defineConfig({
  base: './',
  // Generated components live in /registry, outside this app: resolve their imports from here.
  resolve: {
    alias: {
      '@registry-pro': fileURLToPath(new URL('../../registry/pro/generated', import.meta.url)),
      '@registry': fileURLToPath(new URL('../../registry/generated', import.meta.url)),
    },
    dedupe: ['react', 'react-dom', 'vue', 'svelte', 'solid-js', '@solidjs/web', '@angular/core', '@angular/common', '@uispace/core', '@uispace/maps', '@uispace/web', '@uispace/scenes', '@uispace/pro', 'three', '@ui-sdk/core', '@ui-sdk/react', '@ui-sdk/vue', '@ui-sdk/svelte', '@ui-sdk/solid', '@ui-sdk/angular', '@ui-sdk/web'],
  },
  plugins: [
    lucideAngular(),
    angularJitSignals(/registry\/(pro\/)?generated\/angular\/.*\.ts$/),
    angularJitSignals(/playground\/src\/port\/angular\/.*\.ts$/),
    vue(),
    react({ include: [/src\/(motion|gestures|components|animated|utils|forms|guides|port)\/react\/.*\.tsx$/, /registry\/(pro\/)?generated\/react\/.*\.tsx$/] }),
    svelte(),
    // @ui-sdk/solid ships JSX (.jsx in dist), so Solid's compiler must see it too.
    solid({ include: [/apps\/playground\/src\/(motion|gestures|components|animated|utils|forms|guides|port)\/solid\//, /registry\/(pro\/)?generated\/solid\/.*\.tsx$/, /@ui-sdk\/solid\/dist\/.*\.jsx$/, /@formisch\/solid\/dist\/.*\.jsx$/], exclude: [] }),
  ],
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 4000,
    rollupOptions: { input: { index: 'index.html', gestures: 'gestures.html', components: 'components.html', utils: 'utils.html', port: 'port.html' } },
  },
})
