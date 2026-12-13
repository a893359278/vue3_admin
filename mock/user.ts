import type { MockMethod } from 'vite-plugin-mock'

// 模拟用户库（真实项目应放数据库）
const users = [
  { username: 'admin', password: '123456', role: 'admin', roleId: 1, nickname: '管理员' },
  { username: 'user', password: '123456', role: 'user', roleId: 2, nickname: '普通用户' },
]

const menus = [
  {
    title: '仪表盘',
    path: '/dashboard',
    icon: 'HomeFilled',
    component: '/components/dashboard/index.vue',
  },
  {
    title: '权限管理',
    icon: 'HomeFilled',
    children: [
      {
        path: '/permission/userManager',
        title: '用户管理',
        component: '/components/permission/userManager/index.vue',
        icon: 'UserFilled',
      },
      {
        path: '/permission/roleManager',
        title: '角色管理',
        component: '/components/permission/roleManager/index.vue',
        icon: 'UserFilled',
      },
    ],
  },
]

// 生成简单 token（真实项目用 JWT）
function createToken(username: string) {
  return `mock-token-${username}-${Date.now()}`
}

// 内存中的有效 token 集合（模拟服务端会话）
const validTokens = new Set<string>()

export default [
  // ---------- 登录 ----------
  {
    url: '/api/auth/login',
    method: 'post',
    // body 会自动被解析为对象
    response: ({ body }: { body: { username?: string; password?: string } }) => {
      const { username, password } = body || {}

      // 参数校验
      if (!username || !password) {
        return { code: 400, message: '用户名和密码不能为空', data: null }
      }

      const user = users.find((u) => u.username === username && u.password === password)

      // 账号或密码错误
      if (!user) {
        return { code: 401, message: '用户名或密码错误', data: null }
      }

      // 登录成功
      const token = createToken(user.username)
      validTokens.add(token)

      return {
        code: 0,
        message: '登录成功',
        data: {
          token,
          userInfo: {
            username: user.username,
            nickname: user.nickname,
            role: user.role,
            roleId: user.roleId,
          },
        },
      }
    },
  },

  // ---------- 获取当前用户信息（需 token） ----------
  {
    url: '/api/auth/profile',
    method: 'get',
    response: ({ headers }: { headers: Record<string, string> }) => {
      const auth = headers.authorization || headers.Authorization || ''
      const token = auth.replace(/^Bearer\s+/i, '')

      if (!token || !validTokens.has(token)) {
        return { code: 401, message: '未登录或 token 已失效', data: null }
      }

      // 从 token 里反推用户名（仅演示）
      const username = token.split('-')[2]
      const user = users.find((u) => u.username === username)

      return {
        code: 0,
        message: 'ok',
        data: {
          username: user?.username,
          nickname: user?.nickname,
          role: user?.role,
        },
      }
    },
  },

  // ---------- 退出登录 ----------
  {
    url: '/api/auth/logout',
    method: 'post',
    response: ({ body }: { body: { token?: string } }) => {
      if (body?.token) validTokens.delete(body.token)
      return { code: 0, message: '已退出登录', data: null }
    },
  },
  // ---------- 获取权限 ----------
  {
    url: '/api/auth/menu',
    method: 'get',
    response: ({ headers }: { headers: Record<string, string> }) => {
      const auth = headers.authorization || headers.Authorization || ''
      const token = auth.replace(/^Bearer\s+/i, '')

      if (!token || !validTokens.has(token)) {
        return { code: 401, message: '未登录或 token 已失效', data: null }
      }

      return {
        code: 0,
        message: 'ok',
        data: menus,
      }
    },
  },
] as MockMethod[]
