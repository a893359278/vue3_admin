import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/index.vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/store/modules/user'
import { removeToken } from '@/utils/token'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    children: [
      {
        path: '/dashboard',
        name: 'dashboard',
        component: () => import('@/components/dashboard/index.vue'),
      },
      {
        path: '/permission/userManager',
        name: 'userManager',
        component: () => import('@/components/permission/userManager/index.vue'),
      },
      {
        path: '/permission/roleManager',
        name: 'roleManager',
        component: () => import('@/components/permission/roleManager/index.vue'),
      },
    ],
  },
  {
    path: '/login',
    name: 'Login',
    // 路由懒加载，优化首屏速度
    component: () => import('@/views/login/index.vue'),
  },
  // 404 通配路由，通常放在最后
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/404/index.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to) => {
  const userStore = useUserStore()
  const { token, menuList } = storeToRefs(userStore)

  // 未登录：只能访问 /login，其余重定向到登录页
  if (!token.value) {
    return to.path === '/login' ? true : { path: '/login' }
  }

  // 已登录但菜单为空（首次进入 / 刷新后）：重新拉取菜单
  if (menuList.value.length === 0) {
    try {
      await userStore.getMenuAction()
    } catch {
      // token 失效：清除登录态并跳登录页
      removeToken()
      token.value = ''
      return { path: '/login' }
    }
  }

  // 已登录访问 /login：跳回首页
  return to.path === '/login' ? { path: '/' } : true
})

export default router
