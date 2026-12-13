import request from '@/utils/request'
import type { Result } from '@/api/common'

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

export interface MenuItem {
  component?: string
  title: string
  icon?: string
  path?: string
  children?: MenuItem[]
}

export type LoginResponse = Result<LoginResult>
export type ProfileResponse = Result<UserInfo>
export type PermissionResponse = Result<MenuItem[]>

// 登录
export const login = (params: LoginParams) => request.post<LoginResponse>('/api/auth/login', params)

// 获取当前用户信息
export const getProfile = () => request.get<ProfileResponse>('/api/auth/profile')

// 退出登录
export const logout = (token: string) => request.post('/api/auth/logout', { token })

// 获取菜单
export const menu = () => request.get<PermissionResponse>('/api/auth/menu')
