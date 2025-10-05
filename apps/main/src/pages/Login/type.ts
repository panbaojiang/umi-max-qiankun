// 定义用户信息的类型
export interface UserInfo {
  username: string;
  password: string;
  inputCode?: string;
}

// 定义登录表单的类型
export interface LoginParams {
  username: string;
  password: string;
  autoLogin?: boolean;
  type?: string;
}

// 定义记住密码数据的类型
export interface RememberData {
  checked: boolean;
  password: string;
  username: string;
}

// 定义自动登录数据的类型
export interface AutoLoginData {
  autoLogin: boolean;
  token: string;
  userInfo: any;
  expireTime: number; // 过期时间戳
}
