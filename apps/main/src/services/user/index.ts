import {getMenusMockData} from '@/services/mockData/getMenus';

// 真实接口: GET /api/system/menus
// 开发联调阶段优先走 mock，切换到真实接口时替换为 fetch/axios 请求
const api = {
  async getSystemMenus() {
    try {
      // 如果需要接真实接口，替换为：
      // return await request.get('/api/system/menus')
      return await Promise.resolve({ success: true, data: getMenusMockData });
    } catch (error) {
      return { success: false, data: [] } as any;
    }
  },
};

const userAccount = {
  async getMenus() {
    // 兼容旧方法
    return  getMenusMockData;
  },
  ...api,
};

export default userAccount;
