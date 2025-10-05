import { notification, Modal } from 'antd';
import axios from 'axios';
import type { AxiosError } from 'axios';
import type { ApiResponse } from './types';
import { codeMessage } from './config';
import { removeLocal } from '@witok/core';

/**
 * 处理API响应错误
 */
export const handleApiResponseError = (response: any) => {
  if (response && response.data) {
    if (
      response.data.code &&
      response.data.code != 0 &&
      response.data.code != 200
    ) {
      const errorText =
        response.data.message || codeMessage[response.data.code];
      notification.error({
        message: `请求错误 :`,
        description: errorText,
      });
    }
  }
};

/**
 * 处理请求超时错误
 */
export const handleTimeoutError = () => {
  notification.error({
    message: '超时错误',
    description: '请检查网络或稍后再试',
  });
};

/**
 * 处理HTTP状态错误
 */
export const handleHttpStatusError = (response: any) => {
  if (response && response.status) {
    const errorText =
      (response?.data as any)?.message || codeMessage[response.status];
    const { status } = response;

    notification.error({
      message: `请求错误 :`,
      description: errorText,
    });

    // 特殊处理403状态码
    if (status == 403) {
      Modal.error({
        title: '登录已过期',
        content: '很抱歉，登录已过期，请重新登录',
        okText: '重新登录',
        onOk: () => {
          removeLocal((window as any).envConfig['ROOT_APP_INFO']);
          window.location.href = '/login';
        },
      });
    }
  }
};

/**
 * 处理取消请求错误
 */
export const handleCancelError = (error: any) => {
  if (axios.isCancel(error)) {
    console.log('请求被取消:', (error as any).message);
    return true;
  }
  return false;
};

/**
 * 处理请求错误
 */
export const handleRequestError = (error: AxiosError<ApiResponse>) => {
  // 如果是取消请求的错误，不显示错误提示
  if (handleCancelError(error)) {
    return;
  }

  // 请求超时提示
  if ((error as any).message?.includes('timeout')) {
    handleTimeoutError();
    return;
  }

  // 异常处理
  const response = (error as any).response;
  if (response) {
    handleHttpStatusError(response);
  }
};
