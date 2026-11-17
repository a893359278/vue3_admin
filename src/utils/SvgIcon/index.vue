<template>
  <svg :class="['svg-icon', className]" :style="svgStyle" aria-hidden="true">
    <use :href="symbolId" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  name: string
  size?: string | number
  color?: string
  className?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 16,
  color: '',
  className: '',
})

const symbolId = computed(() => `#icon-${props.name}`)
const svgStyle = computed(() => ({
  width: typeof props.size === 'number' ? `${props.size}px` : props.size,
  height: typeof props.size === 'number' ? `${props.size}px` : props.size,
  color: props.color,
}))
</script>

<style scoped>
.svg-icon {
  display: inline-flex;
  vertical-align: middle;
  fill: currentColor;
}
</style>
