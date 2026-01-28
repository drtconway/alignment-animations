<template>
  <div>
    <table style="border-collapse: collapse;">
      <tbody>
        <tr v-for="i in n+1" :key="i">
          <td v-for="j in m+1" :key="j" :style="cellStyle(i-1,j-1)">
            {{ display(i-1,j-1) }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'MatrixGrid',
  props: {
    matrix: { type: Array, required: true },
    highlight: { type: Object as () => { i: number; j: number } | null, default: null },
    n: { type: Number, required: true },
    m: { type: Number, required: true }
  },
  methods: {
    display(i: number, j: number) {
      if (i < 0 || j < 0) return '';
      return this.matrix?.[i]?.[j] ?? '';
    },
    cellStyle(i: number, j: number) {
      const isHighlighted = this.highlight && this.highlight.i === i && this.highlight.j === j;
      return {
        width: '36px',
        height: '28px',
        border: '1px solid #ddd',
        textAlign: 'center',
        background: isHighlighted ? '#ffeb3b' : 'white',
      };
    }
  }
});
</script>