import type { InternalAxiosRequestConfig, CancelToken } from 'axios'

/**
 * 环境配置接口
 */
export interface EnvConfig {
  API_BASE_URL: string
  API_BASE_TIMEOUT: number
  ROOT_APP_INFO: string
}

/**
 * API响应数据接口
 */
export interface ApiResponse {
  code: number
  message?: string
  data?: any
  errCode?: string
}

/**
 * 请求配置接口，扩展原有的配置
 */
export interface RequestConfig extends InternalAxiosRequestConfig {
  requestId?: string
  allowDuplicate?: boolean // 是否允许重复请求
}

/**
 * 进行中请求的信息
 */
export interface PendingRequest {
  cancelToken: CancelToken
  cancel: () => void
}
