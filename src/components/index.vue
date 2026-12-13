<script setup lang="ts">
import Logo from '@/components/logo/index.vue'
import Menu from '@/components/menu/index.vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/store/modules/user.ts'

const userStore = useUserStore()

const { menuList } = storeToRefs(userStore)
</script>
<template>
  <el-row :span="24">
    <el-col :span="4">
      <div class="layout_left">
        <Logo />
        <Menu :menus="menuList" />
      </div>
    </el-col>
    <el-col :span="20">
      <div class="layout_right">
        <div class="layout_nav">h2</div>
        <router-view class="layout_content" />
      </div>
    </el-col>
  </el-row>
</template>

<style scoped lang="scss">
.layout_left {
  background-color: #e70909;
  height: 100vh;
}

.layout_right {
  .layout_nav {
    background-color: #0ddd0d;
    height: $base-menu-nav-height;
  }
  .layout_content {
    background-color: #0d0ddc;
    height: calc(100vh - $base-menu-nav-height);
    padding-top: 10px;
    padding-left: 10px;
  }
}
</style>
