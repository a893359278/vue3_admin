<script setup lang="ts">
import { defineProps } from 'vue'
import type { MenuItem } from '@/api/user.ts'

const props = defineProps<{
  menus: MenuItem[]
}>()
</script>
<template>
  <el-scrollbar>
    <el-menu router="true">
      <template v-for="menu in props.menus" :key="menu.component">
        <el-sub-menu :index="menu.component" v-if="menu.children && menu.children.length > 0">
          <template #title>
            <el-icon v-if="menu.icon">
              <component :is="menu.icon" />
            </el-icon>
            <span>{{ menu.title }}</span>
          </template>
          <el-menu-item v-for="child in menu.children" :key="child.component" :index="child.path">
            <el-icon v-if="child.icon">
              <component :is="child.icon" />
            </el-icon>
            <span>{{ child.title }}</span>
          </el-menu-item>
        </el-sub-menu>
        <el-menu-item v-else :index="menu.path">
          <el-icon v-if="menu.icon">
            <component :is="menu.icon" />
          </el-icon>
          <span>{{ menu.title }}</span>
        </el-menu-item>
      </template>
    </el-menu>
  </el-scrollbar>
</template>

<style scoped></style>
