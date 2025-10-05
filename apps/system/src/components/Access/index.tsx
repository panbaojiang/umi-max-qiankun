import { Access as UmiAccess, useAccess } from '@umijs/max';
 import { useLocation } from '@umijs/max';
export default function Access({
  children,
  accessKey,
}: {
  children: React.ReactNode;
  accessKey: string | string[];
}) {
  const { buttonAuthConfig } = useAccess();
  const location = useLocation();
  const pageAuthConfig = buttonAuthConfig?.[`/system${location.pathname}`];
  const accessKeys = Array.isArray(accessKey) ? accessKey : [accessKey];
  const accessible = accessKeys.some(key => pageAuthConfig?.[key]);
  return <UmiAccess accessible={accessible}>{children}</UmiAccess>;
}
