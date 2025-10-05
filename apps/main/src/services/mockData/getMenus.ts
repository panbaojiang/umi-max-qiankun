import home from "./homeRouters";
import system from './sysRouters';
import game from './gameRouters';

const isLocal = window.location.host.search(/localhost/) > -1;
export const getMenusMockData = [...home,...system, ...game].map(d => {
  if (!isLocal && d.microApp) {
    return { ...d, entry: `${window.location.origin}/${d.microApp}/` };
  }
  return d;
});
