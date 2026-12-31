// lang.js stays a file of its own, so that the pages can load it first and everything shares the same one
export const shared = path => ({ name: 'lang', setup(b) { b.onResolve({ filter: /\/lang\.js$/ }, () => ({ path, external: true })); } });
