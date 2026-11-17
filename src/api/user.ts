import request from '@/utils/request'

export interface UserInfo {
  id: number
  name: string
  role: string
}

export interface PageResult<T> {
  total: number
  list: T[]
}

export const getUserInfo = (id: number) => request.get<UserInfo>(`/api/user/info?id=${id}`)

export const getUserList = (page: number = 1, size: number = 10) =>
  request.get<PageResult<UserInfo>>(`/api/user/list?page=${page}&size=${size}`)
