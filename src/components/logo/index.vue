<script setup lang="ts">
import setting from '@/setting.ts'

defineOptions({ name: 'Logo' })

defineProps<{
  collapse?: boolean
}>()
</script>
<template>
  <div class="layout_logo">
    <img :src="setting.logo" alt="logo" />
    <span v-if="!collapse" class="layout_logo_title">{{ setting.title }}</span>
  </div>
</template>

<style scoped lang="scss">
.layout_logo {
  display: flex;
  align-items: center;
  justify-content: center;
  height: $base-menu-nav-height;
  background-color: #83ab39;
  .layout_logo_title {
    margin-left: 8px;
    font-size: 20px;
    line-height: $base-menu-nav-height;
  }
  img {
    width: $base-logo-img-width;
    height: $base-logo-img-height;
  }
}
</style>
