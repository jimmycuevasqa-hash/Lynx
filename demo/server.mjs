import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const { username, password } = JSON.parse(readFileSync(new URL('./credentials.json', import.meta.url), 'utf8'));
const host = '127.0.0.1';
const port = 4173;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);
const layout = (content) => `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Lynx Demo</title></head><body><main>${content}</main></body></html>`;
const login = (error = '') => layout(`<h1>Iniciar sesión</h1>${error ? `<p role="alert">${error}</p>` : ''}<form method="post" action="/login"><label>Correo <input name="username" type="email" autocomplete="username" required></label><label>Contraseña <input name="password" type="password" autocomplete="current-password" required></label><button type="submit">Entrar</button></form>`);
const dashboard = () => layout(`<h1>Panel de prueba</h1><p>Sesión de demostración activa</p><form method="post" action="/logout"><button type="submit">Salir</button></form>`);
const send = (response, status, body, headers = {}) => {
  response.writeHead(status, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', ...headers });
  response.end(body);
};
const redirect = (response, location, cookie) => {
  response.writeHead(303, { location, ...(cookie ? { 'set-cookie': cookie } : {}) });
  response.end();
};

createServer(async (request, response) => {
  const path = new URL(request.url, `http://${host}:${port}`).pathname;
  if (request.method === 'GET' && path === '/favicon.ico') {
    response.writeHead(204);
    return response.end();
  }
  if (request.method === 'GET' && path === '/health') return send(response, 200, 'ok');
  if (request.method === 'GET' && (path === '/' || path === '/login')) return send(response, 200, login());
  if (request.method === 'GET' && path === '/dashboard') {
    return request.headers.cookie?.includes('lynx-demo=ok')
      ? send(response, 200, dashboard())
      : redirect(response, '/');
  }
  if (request.method === 'POST' && path === '/logout') {
    return redirect(response, '/', 'lynx-demo=; Max-Age=0; HttpOnly; SameSite=Lax');
  }
  if (request.method === 'POST' && path === '/login') {
    let body = '';
    for await (const chunk of request) {
      body += chunk;
      if (body.length > 10_000) return send(response, 413, login('Solicitud demasiado grande'));
    }
    const form = new URLSearchParams(body);
    if (form.get('username') === username && form.get('password') === password) {
      return redirect(response, '/dashboard', 'lynx-demo=ok; HttpOnly; SameSite=Lax');
    }
    return send(response, 401, login('Credenciales inválidas'));
  }
  send(response, 404, layout(`<h1>404</h1><p>${escapeHtml(path)}</p>`));
}).listen(port, host, () => console.log(`Lynx demo en http://${host}:${port}`));
