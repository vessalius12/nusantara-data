// Nusantara Data — tiny hash router. No framework, no network.
import { DATA, ROUTES } from './data.js';
import { renderRoute } from './views.js';

const nav = document.getElementById('nav');
const app = document.getElementById('app');

function buildNav(active) {
  nav.innerHTML = ROUTES.map(
    (r) => `<a href="${r.path}" class="${r.path === active ? 'active' : ''}" ${r.path === active ? 'aria-current="page"' : ''}>${r.label}</a>`,
  ).join('');
}

function route() {
  const hash = window.location.hash || '#/dashboard';
  const known = ROUTES.some((r) => r.path === hash);
  const path = known ? hash : '#/dashboard';
  buildNav(path);
  renderRoute(app, path, DATA);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
