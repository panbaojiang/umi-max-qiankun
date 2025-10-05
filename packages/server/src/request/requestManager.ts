import axios from 'axios';
import type { CancelToken } from 'axios';
import type { RequestConfig, PendingRequest } from './types';

/**
 * 存储进行中的请求
 */
const pendingRequests = new Map<string, PendingRequest>();

/**
 * 生成请求唯一标识
 */
export const generateRequestId = (config: RequestConfig): string => {
  const { method, url, params, data } = config;
  const paramStr = params ? JSON.stringify(params) : '';
  const dataStr = data ? JSON.stringify(data) : '';
  return `${method?.toUpperCase()}_${url}_${paramStr}_${dataStr}`;
};

/**
 * 中断重复请求
 */
export const cancelPendingRequest = (requestId: string) => {
  if (pendingRequests.has(requestId)) {
    const requestInfo = pendingRequests.get(requestId);
    requestInfo?.cancel();
    pendingRequests.delete(requestId);
    console.log(`重复请求已中断: ${requestId}`);
  }
};

/**
 * 中断所有进行中的请求
 */
export const cancelAllRequests = () => {
  const count = pendingRequests.size;
  pendingRequests.forEach((requestInfo, requestId) => {
    requestInfo.cancel();
    pendingRequests.delete(requestId);
  });
  console.log(`已中断 ${count} 个进行中的请求`);
};

/**
 * 中断指定请求
 */
export const cancelRequest = (requestId: string, reason: string = '请求被中断：手动中断') => {
  if (pendingRequests.has(requestId)) {
    const requestInfo = pendingRequests.get(requestId);
    requestInfo?.cancel();
    pendingRequests.delete(requestId);
    console.log(`请求已中断: ${requestId}, 原因: ${reason}`);
    return true;
  }
  console.log(`未找到请求: ${requestId}`);
  return false;
};

/**
 * 获取进行中的请求数量
 */
export const getPendingRequestsCount = (): number => {
  return pendingRequests.size;
};

/**
 * 获取进行中的请求列表
 */
export const getPendingRequestsList = (): string[] => {
  return Array.from(pendingRequests.keys());
};

/**
 * 添加进行中的请求
 */
export const addPendingRequest = (
  requestId: string,
  cancelToken: CancelToken,
  cancel: () => void
) => {
  pendingRequests.set(requestId, { cancelToken, cancel });
};

/**
 * 移除进行中的请求
 */
export const removePendingRequest = (requestId: string) => {
  pendingRequests.delete(requestId);
};

/**
 * 创建取消令牌并管理请求
 */
export const createRequestWithCancel = (config: RequestConfig) => {
  const requestConfig = config as RequestConfig;

  // 生成请求唯一标识
  const requestId = generateRequestId(requestConfig);
  requestConfig.requestId = requestId;

  // 如果不允许重复请求，则中断之前的相同请求
  if (requestConfig.allowDuplicate !== true) {
    cancelPendingRequest(requestId);
  }

  // 创建新的取消令牌
  const cancelTokenSource = axios.CancelToken.source();
  config.cancelToken = cancelTokenSource.token;

  // 存储进行中的请求
  addPendingRequest(requestId, cancelTokenSource.token, () =>
    cancelTokenSource.cancel('请求被中断')
  );

  console.log(`请求开始: ${requestId}, 当前进行中请求数: ${pendingRequests.size}`);

  return { requestId, config };
};
