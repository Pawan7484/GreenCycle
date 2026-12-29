// Backend se baat karne ka ek hi helper. JWT token automatically lag jata hai.
export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('gc_token');
  let res;
  try {
    res = await fetch('/api' + path, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Backend se connection nahi ho pa raha. Backend server (port 8080) chalu karke dobara try karein.');
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && token) {
      localStorage.removeItem('gc_token');
      window.location.href = '/';
    }
    const message = data?.message || data?.detail || data?.error;
    if (message) throw new Error(message);
    if (res.status >= 500) {
      throw new Error('Server/database error. Check that the backend is running and its database connection is configured.');
    }
    throw new Error('Request could not be completed. Please check your details and try again.');
  }
  return data;
}
