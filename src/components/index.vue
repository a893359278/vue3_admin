<script setup lang="ts">
import { ref } from 'vue'
import Logo from '@/components/logo/index.vue'
import Menu from '@/components/menu/index.vue'
import Breadcrumb from '@/components/breadcrumb/index.vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/store/modules/user.ts'
import { useRoute } from 'vue-router'
const route = useRoute()
const userStore = useUserStore()

const { menuList } = storeToRefs(userStore)

// 菜单折叠状态
const isCollapse = ref(false)
const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}
</script>
<template>
  <el-row :span="24">
    <el-col :span="isCollapse ? 1 : 4">
      <div class="layout_left">
        <Logo :collapse="isCollapse" />
        <el-scrollbar class="layout_scrollbar">
          <el-menu router="true" :default-active="route.path" :collapse="isCollapse">
            <Menu :menus="menuList" />
          </el-menu>
        </el-scrollbar>
      </div>
    </el-col>
    <el-col :span="isCollapse ? 23 : 20">
      <div class="layout_right">
        <div class="layout_nav">
          <el-icon class="layout_nav_toggle" @click="toggleCollapse">
            <component :is="isCollapse ? 'Expand' : 'Fold'" />
          </el-icon>
          <Breadcrumb />
        </div>
        <router-view class="layout_content" />
      </div>
    </el-col>
  </el-row>
</template>

<style scoped lang="scss">
.layout_left {
  background-color: #e70909;
  height: 100vh;
  .layout_scrollbar {
    height: calc(100vh - $base-menu-nav-height);
    border-radius: 4px;
    background: var(--el-color-danger-light-9);
    color: var(--el-color-danger);
  }
}

.layout_right {
  .layout_nav {
    display: flex;
    align-items: center;
    padding: 0 12px;
    background-color: #0ddd0d;
    height: $base-menu-nav-height;
    .layout_nav_toggle {
      margin-right: 12px;
      cursor: pointer;
      font-size: 18px;
    }
  }
  .layout_content {
    background-color: #0d0ddc;
    height: calc(100vh - $base-menu-nav-height);
    padding-top: 10px;
    padding-left: 10px;
  }
}
</style>
