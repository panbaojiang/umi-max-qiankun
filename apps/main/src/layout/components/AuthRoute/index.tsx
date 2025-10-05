import { Access as UmiAccess, useAccess } from '@umijs/max';
import { history } from '@umijs/max';
import { useEffect } from 'react';
import Error404 from '@/pages/Error404';

export default function AuthRoute({
  children,
  accessKey,
}: {
  children: React.ReactNode;
  accessKey: string | string[];
}) {
  const { accessConfig } = useAccess();
  const accessKeys = Array.isArray(accessKey) ? accessKey : [accessKey];

  const accessible = accessKeys.some(key => accessConfig?.[key]);

  useEffect(() => {
    if (accessKey === '/') {
      history.push('/home');
      return;
    }
  }, [accessible]);

  return <UmiAccess accessible={accessible} fallback={<Error404 />}>{children}</UmiAccess>;
}
