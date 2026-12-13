import { defineStore } from 'pinia'
import { login, menu } from '@/api/user'
import type { LoginParams, LoginResponse, UserInfo, PermissionResponse, MenuItem } from '@/api/user'
import { ref } from 'vue'
import { getToken, setToken } from '@/utils/token'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref<UserInfo | null>(null)
  const menuList = ref<MenuItem[]>([])
  const token = ref<string>(getToken())
  async function loginAction(param: LoginParams) {
    const loginResult: LoginResponse = await login(param)
    if (loginResult.code === 0 && loginResult.data) {
      userInfo.value = loginResult.data.userInfo
      token.value = loginResult.data.token
      setToken(token.value)
      return 'ok'
    } else {
      return Promise.reject(new Error(loginResult.message))
    }
  }

  async function getMenuAction() {
    await menu().then((res: PermissionResponse) => {
      if (res.code === 0 && res.data) {
        menuList.value = res.data
        return 'ok'
      } else {
        return Promise.reject(new Error(res.message))
      }
    })
  }

  return { token, userInfo, loginAction, menuList, getMenuAction }
})
