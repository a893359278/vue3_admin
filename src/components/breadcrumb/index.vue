<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/store/modules/user'
import { ArrowRight } from '@element-plus/icons-vue'
import type { MenuItem } from '@/api/user'

defineOptions({ name: 'Breadcrumb' })

const route = useRoute()
const userStore = useUserStore()
const { menuList } = storeToRefs(userStore)

// 在菜单树中查找当前路由，返回从根节点到匹配节点的标题数组（即层级路径）
const findTrail = (menus: MenuItem[], path: string, trail: string[] = []): string[] | null => {
  for (const menu of menus) {
    const nextTrail = [...trail, menu.title]
    if (menu.path === path) {
      return nextTrail
    }
    if (menu.children?.length) {
      const found = findTrail(menu.children, path, nextTrail)
      if (found) return found
    }
  }
  return null
}

// 根据当前路由动态计算面包屑层级，匹配不到时返回空数组（如首页、404）
const breadcrumbs = computed(() => findTrail(menuList.value, route.path) ?? [])
</script>
  
<template>
  <el-breadcrumb :separator-icon="ArrowRight">
    <el-breadcrumb-item v-for="(item, index) in breadcrumbs" :key="index">
      {{ item }}
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<style scoped lang="scss"></style>
