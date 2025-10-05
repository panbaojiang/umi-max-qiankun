export default (initialState: QiankunProps) => {
  // 在这里按照初始化数据定义项目中的权限，统一管理
  const { buttonAuthConfig } = initialState;

  return {
    buttonAuthConfig,
  };
};
