import { PageContainer } from '@ant-design/pro-components';
import { Button } from 'antd';
import { ButtonAuth } from './auth';
import Access from '@/components/Access';
const AccessPage: React.FC = () => {
 
  return (
    <PageContainer
      ghost
      header={{
        title: '权限示例',
      }}
    >
      <Access accessKey={ButtonAuth.Create}>
        <Button>只有 Admin 可以看到这个按钮</Button>
      </Access>
    </PageContainer>
  );
};

export default AccessPage;
