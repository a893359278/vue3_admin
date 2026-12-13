<script setup lang="ts">
import { defineProps } from 'vue'
import type { MenuItem } from '@/api/user.ts'
defineOptions({ name: 'Menu' })

const props = defineProps<{
  menus: MenuItem[]
}>()

// 每个菜单节点需要一个唯一且稳定的 index：
// 叶子节点以 path 作 index，子菜单以 path / component / title 兜底，避免 component 缺失时 index 为 undefined，
// 否则 element-plus 无法根据 default-active 自动展开当前激活菜单。
const getIndex = (menu: MenuItem): string => menu.path || menu.component || menu.title
</script>
<template>
  <template v-for="menu in props.menus" :key="getIndex(menu)">
    <el-sub-menu :index="getIndex(menu)" v-if="menu.children && menu.children.length > 0">
      <template #title>
        <el-icon v-if="menu.icon">
          <component :is="menu.icon" />
        </el-icon>
        <span>{{ menu.title }}</span>
      </template>
      <!-- // 递归遍历 -->
      <Menu :menus="menu.children" />
    </el-sub-menu>
    <el-menu-item v-else :index="menu.path">
      <el-icon v-if="menu.icon">
        <component :is="menu.icon" />
      </el-icon>
      <span>{{ menu.title }}</span>
    </el-menu-item>
  </template>
</template>

<style scoped lang="scss"></style>
