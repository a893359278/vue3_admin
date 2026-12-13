<script setup lang="ts">
import { reactive, ref } from 'vue'
import { User, Lock } from '@element-plus/icons-vue'
import { useUserStore } from '@/store/modules/user.ts'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import type { FormRules } from 'element-plus/lib'
import type { LoginParams } from '@/api/user'

const userStore = useUserStore()
const router = useRouter()

const userLoginForm = reactive<LoginParams>({
  username: 'admin',
  password: '123456',
})

const rules = reactive<FormRules<LoginParams>>({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 12, message: '长度在 3 到 12 个字符', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    {
      validator: (rule, value) => {
        if (!value) {
          return new Error('请输入密码')
        }
        value = value.trim()
        if (value.length < 6 || value.length > 12) {
          return new Error('长度在 6 到 12 个字符')
        }
        return true
      },
      trigger: 'blur',
    },
  ],
})

const loading = ref(false)
async function handleLogin() {
  try {
    loading.value = true
    const result = await userStore.loginAction(userLoginForm)
    ElMessage({
      message: result,
      type: 'success',
    })
    await userStore.getMenuAction()
    router.push({ path: '/' })
  } catch (error) {
    ElMessage({
      message: (error as Error).message,
      type: 'error',
    })
  } finally {
    loading.value = false
  }
}
</script>
<template>
  <div class="login-container">
    <el-row>
      <el-col :span="12"></el-col>
      <el-col :span="12">
        <el-form :model="userLoginForm" class="login_form" label-width="auto" :rules="rules">
          <h1>Hello</h1>
          <h2>欢迎来到尚硅谷</h2>
          <el-form-item label="用户名" label-class-name="my-label-color" prop="username">
            <el-input
              v-model="userLoginForm.username"
              placeholder="请输入用户名"
              :prefix-icon="User"
            />
          </el-form-item>

          <el-form-item label="密码" label-class-name="my-label-color" prop="password">
            <el-input
              v-model="userLoginForm.password"
              placeholder="请输入密码"
              type="password"
              :prefix-icon="Lock"
              show-password
            />
          </el-form-item>
          <el-form-item>
            <el-button :loading="loading" type="primary" style="width: 100%" @click="handleLogin"
              >登录</el-button
            >
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped lang="scss">
.login-container {
  width: 100%;
  height: 100vh;
  background-color: brown;
  .login_form {
    position: relative;
    width: 80%;
    top: 30vh;
    h1 {
      font-size: 30px;
      color: #fff;
    }
    h2 {
      font-size: 20px;
      color: #fff;
      margin-bottom: 20px;
    }
    :deep(.el-form-item__label) {
      color: #fff;
    }
  }
}
</style>
