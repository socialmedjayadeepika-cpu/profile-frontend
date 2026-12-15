const configuredBase = (process.env.REACT_APP_API_BASE_URL || '').trim();

function resolveBase() {
  if (!configuredBase) return '';
  try {
    const url = new URL(configuredBase);
    const local = ['localhost', '127.0.0.1'].includes(url.hostname) &&
      ['localhost', '127.0.0.1'].includes(window.location.hostname);
    if (!local && url.hostname !== 'api.teamjayadeepika.com') return '';
    if ((url.protocol !== 'https:' && !(local && url.protocol === 'http:')) ||
        url.username || url.password || url.pathname !== '/' || url.search || url.hash) return '';
    return url.origin + '/api/v1';
  } catch {
    return '';
  }
}
const base = resolveBase();
export const apiConfigured = Boolean(base);

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function request(path, options = {}) {
  if (!apiConfigured) throw new ApiError(0, 'The private portal is not connected yet.');
  let response;
  try {
    response = await fetch(base + path, {
      credentials: 'include', cache: 'no-store', redirect: 'error', ...options,
    });
  } catch {
    throw new ApiError(0, 'Unable to connect to the portal. Please try again.');
  }
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const messages = {
      401: 'Sign-in required or incorrect email/password.',
      403: 'Access denied or session expired. Sign in again.',
      409: 'An account already exists for this email.',
      429: 'Too many attempts. Please try again later.',
    };
    throw new ApiError(response.status,
      response.status === 400 && typeof body.message === 'string'
        ? body.message : messages[response.status] || 'The request could not be completed.');
  }
  return response.status === 204 ? null : response.json();
}

async function mutate(path, data, form = false) {
  // Obtain a fresh, session-bound CSRF token before every mutation.
  const csrf = await request('/auth/csrf');
  return request(path, {
    method: 'POST',
    headers: {
      'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json',
      [csrf.headerName]: csrf.token,
    },
    body: form ? new URLSearchParams(data).toString() : JSON.stringify(data),
  });
}

export const api = {
  me: () => request('/auth/me'),
  login: (email, password) => mutate('/auth/login', { username: email, password }, true),
  logout: () => mutate('/auth/logout', {}),
  activate: (token, password) => mutate('/auth/activate', { token, password }),
  overview: () => request('/admin/overview'),
  clients: page => request('/admin/clients?page=' + encodeURIComponent(page)),
  invite: (email, displayName) => mutate('/admin/clients', { email, displayName }),
  renew: id => mutate('/admin/clients/' + encodeURIComponent(id) + '/invite', {}),
  profile: () => request('/client/profile'),
};
