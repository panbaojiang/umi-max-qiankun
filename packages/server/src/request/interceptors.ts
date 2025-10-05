import type {
  InternalAxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from 'axios';
import type { RequestConfig, ApiResponse } from './types';
import {
  createRequestWithCancel,
  removePendingRequest,
} from './requestManager';
import { handleApiResponseError, handleRequestError } from './errorHandler';
import { getCurrentUser } from '@witok/core';

/**
 * 请求拦截器
 */
export const requestInterceptor = (config: InternalAxiosRequestConfig) => {
  const requestConfig = config as RequestConfig;

  // 创建请求并管理取消令牌
  createRequestWithCancel(requestConfig);

  // 在请求头上缀入token
  const { token } = getCurrentUser() || {};
  if (token) {
    if (config.headers) {
      config.headers['X-Access-Token'] = token;
      config.headers['Authorization'] = 'Bearer ' + token;
    }
  }

  return config;
};

/**
 * 请求错误拦截器
 */
export const requestErrorInterceptor = (error: AxiosError) => {
  return Promise.reject(error);
};

/**
 * 响应拦截器
 */
export const responseInterceptor = (response: AxiosResponse<ApiResponse>) => {
  console.log(response);

  // 请求完成后，从pendingRequests中移除
  const { requestId } = (response.config as RequestConfig) || {};
  if (requestId) {
    removePendingRequest(requestId);
    console.log(
      `请求完成: ${requestId}, 剩余进行中请求数: ${getPendingRequestsCount()}`
    );
  }

  // 处理API响应错误
  handleApiResponseError(response);

  return response;
};

/**
 * 响应错误拦截器
 */
export const responseErrorInterceptor = (error: AxiosError<ApiResponse>) => {
  console.log(error.response);

  // 请求完成后，从pendingRequests中移除
  const { requestId } = (error.config as RequestConfig) || {};
  if (requestId) {
    removePendingRequest(requestId);
    console.log(
      `请求失败: ${requestId}, 剩余进行中请求数: ${getPendingRequestsCount()}`
    );
  }

  // 处理请求错误
  handleRequestError(error);

  return Promise.reject(error);
};

// 导入getPendingRequestsCount函数
import { getPendingRequestsCount } from './requestManager';
