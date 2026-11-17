import request from '@/utils/request'

export interface LoginParams {
  username: string
  password: string
}

export interface UserInfo {
  username: string
  nickname: string
  role: string
}

export interface LoginResult {
  token: string
  userInfo: UserInfo
}

// 登录
export const login = (params: LoginParams) => request.post<LoginResult>('/api/auth/login', params)

// 获取当前用户信息
export const getProfile = () => request.get<UserInfo>('/api/auth/profile')

// 退出登录
export const logout = (token: string) => request.post('/api/auth/logout', { token })
