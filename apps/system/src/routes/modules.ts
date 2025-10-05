const r = (require as any).context('@/pages', true, /routes\.ts$/);

const routes = r
  .keys()
  .sort()
  .reduce((pre: any, cur: any) => {
    const route = r(cur).default;
    return pre.concat(route);
  }, []);

export default routes;
