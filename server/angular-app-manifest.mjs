
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/panaderia-cofre/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/panaderia-cofre"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 9035, hash: '910d3e5c32472017bceb2ea8bfd858e2225737ea9cc85c88bb6c74ae3eb3206c', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1024, hash: '23ad5c1eb93d6f418388852aed732c5a1fb77d18f5b9193d1c8991e63dbcbf23', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 49582, hash: 'c063d76bc9d43c7abc71efa3055d1e1931416427b0781b4e577aac4c0421851f', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-LUR5CLXT.css': {size: 40629, hash: 'qfR6oiAKq1A', text: () => import('./assets-chunks/styles-LUR5CLXT_css.mjs').then(m => m.default)}
  },
};
