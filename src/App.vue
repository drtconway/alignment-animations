<template>
  <div style="padding: 1rem; font-family: system-ui;">
    <h1>Smith–Waterman Animator (demo)</h1>
    <div style="display:flex; gap:1rem;">
      <div>
        <label>Seq A: <input v-model="a" /></label><br/>
        <label>Seq B: <input v-model="b" /></label><br/>
        <button @click="start">Compute & Animate</button>
        <button @click="step" :disabled="playing">Step</button>
        <button @click="playPause">{{ playing ? 'Pause' : 'Play' }}</button>
      </div>
      <div>
        <matrix-grid :matrix="matrix" :highlight="currentHighlight" :n="a.length" :m="b.length" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { ref } from 'vue';
import { smithWatermanSteps, Step } from './algorithms/smithWaterman';
import MatrixGrid from './components/MatrixGrid.vue';

export default {
  components: { MatrixGrid },
  setup() {
    const a = ref('ACACACTA');
    const b = ref('AGCACACA');
    const matrix = ref<number[][]>([]);
    const steps = ref<Step[]>([]);
    const index = ref(0);
    const playing = ref(false);
    const currentHighlight = ref<{ i: number; j: number } | null>(null);
    let raf = 0;

    function applyStep(s: Step | undefined) {
      if (!s) return;
      if (s.kind === 'compute' || s.kind === 'maxUpdate' || s.kind === 'backtrace') {
        currentHighlight.value = { i: s.i, j: s.j };
      }
    }

    function start() {
      const res = smithWatermanSteps(a.value, b.value);
      matrix.value = res.matrix;
      steps.value = res.steps;
      index.value = 0;
      applyStep(steps.value[0]);
    }

    function step() {
      if (index.value < steps.value.length) {
        applyStep(steps.value[index.value]);
        index.value++;
      }
    }

    function playPause() {
      playing.value = !playing.value;
      if (playing.value) loop();
      else cancelAnimationFrame(raf);
    }

    function loop() {
      if (index.value >= steps.value.length) { playing.value = false; return; }
      applyStep(steps.value[index.value]);
      index.value++;
      raf = requestAnimationFrame(() => setTimeout(loop, 200)); // simple pacing
    }

    return { a, b, matrix, start, step, playPause, playing, currentHighlight };
  }
};
</script>