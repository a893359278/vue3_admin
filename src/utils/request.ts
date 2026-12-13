import axios, { type AxiosRequestConfig, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import { getToken, removeToken } from '@/utils/token'

// 统一响应结构
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

const request = axios.create({
  baseURL: '/', // Mock 走同源，无需跨域；真实项目可配 VITE_API_BASE_URL
  timeout: 10000,
})

// ---------- 请求拦截器：自动携带 token ----------
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// ---------- 响应拦截器：统一处理 code / 401 ----------
request.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const res = response.data
    if (res.code < 300) {
      // 响应拦截器把 AxiosResponse 解包成 ApiResponse 返回给调用方
      return res as unknown as AxiosResponse<ApiResponse>
    }
    if (res.code === 401) {
      handleUnauthorized()
    }
    // 其他业务错误统一抛出，交给调用方 catch
    return Promise.reject(new Error(res.message || '请求失败'))
  },
  (error) => {
    // HTTP 层错误（网络、5xx 等）
    if (error.response?.status === 401) {
      handleUnauthorized()
    }
    return Promise.reject(error)
  },
)

function handleUnauthorized() {
  removeToken()
  // 按你的路由方案跳转，例如：
  // window.location.href = '/login'
  console.warn('登录已失效，请重新登录')
}

// 响应拦截器已经把 AxiosResponse 解包成 body 返回，
// 这里用一个类型包装，让 request.get<T>()/post<T>() 直接返回 Promise<T>
// 而不是 axios 默认的 Promise<AxiosResponse<T>>
const http = {
  get: <T = unknown>(url: string, config?: AxiosRequestConfig) =>
    request.get(url, config) as unknown as Promise<T>,
  post: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    request.post(url, data, config) as unknown as Promise<T>,
}

export default http
