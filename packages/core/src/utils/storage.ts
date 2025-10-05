const KEY_PREFIX = 'witok';
export const PERSIST_KEY = 'userInfo'; // 持久化缓存key

const getStorageKey = (key: string) => `${KEY_PREFIX}_${key}`;

/**
 * 从 sessionStorage 获取数据
 * @param key 存储键名
 * @returns 存储的值，如果不存在返回 null
 */
const getSession = (key: string): string | null => {
  const _key = getStorageKey(key);
  return sessionStorage.getItem(_key);
};

/**
 * 向 sessionStorage 存储数据
 * @param key 存储键名
 * @param val 要存储的值
 */
const setSession = (key: string, val: string): void => {
  const _key = getStorageKey(key);
  sessionStorage.setItem(_key, val);
};

/**
 * 从 sessionStorage 删除数据
 * @param key 要删除的键名
 */
const removeSession = (key: string): void => {
  const _key = getStorageKey(key);
  sessionStorage.removeItem(_key);
};

/**
 * 从 localStorage 获取数据（自动解析 JSON）
 * @param key 存储键名
 * @returns 解析后的数据，如果不存在返回 null
 */
const getLocal = <T = any>(key: string): T | null => {
  const _key = getStorageKey(key);
  const value = localStorage.getItem(_key);
  if (value === null) return null;
  try {
    return JSON.parse(value);
  } catch {
    return value as T;
  }
};

/**
 * 向 localStorage 存储数据（自动 JSON 序列化）
 * @param key 存储键名
 * @param val 要存储的值
 */
const setLocal = <T>(key: string, val: T): void => {
  const _key = getStorageKey(key);
  const value = typeof val === 'string' ? val : JSON.stringify(val);
  localStorage.setItem(_key, value);
};

/**
 * 从 localStorage 删除数据
 * @param key 要删除的键名
 */
const removeLocal = (key: string): void => {
  const _key = getStorageKey(key);
  localStorage.removeItem(_key);
};

/**
 * 获取当前用户信息
 * @returns 用户信息对象
 */
const getCurrentUser = <T = any>(): T => {
  const _key = getStorageKey(PERSIST_KEY);
  return getLocal<T>(_key) || ({} as T);
};
/**
 * 设置当前用户信息
 * @param val 用户信息对象
 */
const setCurrentUser = <T>(val: T) => {
  const _key = getStorageKey(PERSIST_KEY);
  setLocal(_key, val);
};
/**
 * 删除当前用户信息
 */
const removeCurrentUser = () => {
  const _key = getStorageKey(PERSIST_KEY);
  removeLocal(_key);
};
const clearLocal = () => {
  localStorage.clear();
};
const clearSession = () => {
  sessionStorage.clear();
};
// 分别导出各个方法，支持按需引入
export {
  getSession,
  setSession,
  removeSession,
  getLocal,
  setLocal,
  removeLocal,
  getCurrentUser,
  setCurrentUser,
  removeCurrentUser,
  clearLocal,
  clearSession,
};
