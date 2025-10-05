import { createAxiosInstance } from './config';
import {
  requestInterceptor,
  requestErrorInterceptor,
  responseInterceptor,
  responseErrorInterceptor,
} from './interceptors';
import {
  cancelAllRequests,
  cancelRequest,
  getPendingRequestsCount,
  getPendingRequestsList,
  generateRequestId,
} from './requestManager';
/**
 * 创建并配置axios实例
 */
const Server = createAxiosInstance();

// 添加请求拦截器
Server.interceptors.request.use(requestInterceptor, requestErrorInterceptor);

// 添加响应拦截器
Server.interceptors.response.use(responseInterceptor, responseErrorInterceptor);

// 导出中断请求的方法和工具函数
export {
  cancelAllRequests,
  cancelRequest,
  getPendingRequestsCount,
  getPendingRequestsList,
  generateRequestId,
};

// 导出默认的axios实例
export default Server;

// 导出request实例供外部使用
export const request = Server;
