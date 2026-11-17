<script setup lang="ts">
import { reactive } from 'vue'
import { login as loginApi, getProfile } from '@/api/auth'

const form = reactive({
  username: '',
  password: '',
})

async function loginMethod() {
  try {
    const res = await loginApi(form)
    console.log('登录成功', res)
    localStorage.setItem('token', res.data.token)
    const profile = await getProfile()
    console.log(profile)
  } catch (error) {
    console.error('登录失败', error)
  }
}
</script>
<template>
  <div>
    <el-form :model="form" label-width="auto" style="max-width: 600px">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username" placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="form.password" placeholder="请输入密码" show-password></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="loginMethod">登录</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<style scoped></style>
