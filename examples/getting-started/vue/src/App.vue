<script setup lang="ts">
import { ref } from 'vue'
import ToggleGroup from './components/uispace/toggle-group.vue'
import { stages, views } from './data'

const view = ref(['grid'])
const styled = ref(['grid'])
const stage = ref(['todo'])
</script>

<template>
  <main>
    <section class="demo">
      <h2>2. Use it</h2>
      <ToggleGroup :items="views" :value="view" @value-change="(e) => (view = e.value)" />
      <p>Value: {{ view.join(', ') }}</p>
    </section>
    <section class="demo">
      <h2>3–4. Style it, tune its motion</h2>
      <ToggleGroup class="view-switch" :items="views" :value="styled" @value-change="(e) => (styled = e.value)" />
      <p>The class and the springs are in app.css.</p>
    </section>
    <section class="demo">
      <h2>5. Change what it does</h2>
      <ToggleGroup multiple :items="stages" :value="stage" @value-change="(e) => (stage = e.value)" />
      <p>Several can be on, and the last one stays on: {{ stage.join(', ') }}</p>
    </section>
  </main>
</template>
