export async function createRedirect(name: string, link: string) {
    const res = await fetch('/api/redirects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, link }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data) return null;
    return data;
}