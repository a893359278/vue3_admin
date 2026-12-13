<script setup lang="ts">
import setting from '@/setting.ts'
</script>
<template>
  <div class="layout_logo">
    <el-row :span="24">
      <el-col :span="4">
        <img :src="setting.logo" alt="logo" />
      </el-col>
      <el-col :span="20" class="layout_logo_title">
        {{ setting.title }}
      </el-col>
    </el-row>
  </div>
</template>

<style scoped lang="scss">
.layout_logo {
  background-color: #83ab39;
  height: $base-menu-nav-height;
  .layout_logo_title {
    font-size: 20px;
    align-items: center;
    line-height: $base-menu-nav-height;
    // 左右居中
    justify-content: center;
    display: flex;
  }
  img {
    height: $base-logo-img-height;
    align-items: center;
    width: $base-logo-img-width;
    display: block;
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
