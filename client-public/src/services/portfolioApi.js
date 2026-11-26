const API = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api').replace(/\/$/, '');

export async function getPortfolio() {
  const [profileResponse, projectsResponse] = await Promise.all([
    fetch(`${API}/profile`),
    fetch(`${API}/projects`)
  ]);
  const [profile, projects] = await Promise.all([
    profileResponse.ok ? profileResponse.json() : null,
    projectsResponse.ok ? projectsResponse.json() : []
  ]);
  return { profile, projects: Array.isArray(projects) ? projects : [] };
}

export async function askAboutPortfolio(message) {
  return post('/ai/chat', { message });
}

export async function sendContactMessage(payload) {
  return post('/contact', payload);
}

async function post(path, payload) {
  const response = await fetch(`${API}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return { response, data: await response.json() };
}
