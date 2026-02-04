export async function authRegister(username: string, password: string) {
    const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    });
    if (!res.ok) return null;
    const user = await res.json();
    if (!user) return null;
    return user;
}

export async function authLogin(username: string, password: string) {
    const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    });
    if (!res.ok) return null;
    const user = await res.json();
    if (!user) return null;
    return user;
}

export async function authLogout() {
  const res = await fetch('/api/auth/logout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!res.ok) return false;
  return true;
}