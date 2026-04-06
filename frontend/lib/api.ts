const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080';

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

async function request<T>(path: string, method: Method = 'GET', body?: unknown, token?: string): Promise<T> {
  const response = await fetch(`${apiUrl}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message ?? error.error ?? 'Request failed');
  }

  return response.json();
}

export type Role = 'MENTOR' | 'STUDENT';
export type AuthResponse = { token: string; userId: string; email: string; displayName: string; role: Role };
export type UserProfile = Omit<AuthResponse, 'token'>;
export type SessionResponse = {
  id: string;
  joinCode: string;
  status: 'WAITING' | 'ACTIVE' | 'ENDED';
  mentorId: string | null;
  mentorName: string | null;
  studentId: string | null;
  studentName: string | null;
  createdAt: string;
  startedAt: string | null;
  endedAt: string | null;
};
export type ChatMessage = {
  id: string;
  sessionId: string;
  senderId: string;
  senderName: string;
  message: string;
  createdAt: string;
};

export type CodeSnapshot = {
  id: string;
  sessionId: string;
  authorId: string;
  authorName: string;
  code: string;
  createdAt: string;
};

export function getStoredAuth() {
  if (typeof window === 'undefined') {
    return null;
  }
  const raw = window.localStorage.getItem('mentorship-auth');
  return raw ? (JSON.parse(raw) as AuthResponse) : null;
}

export function storeAuth(auth: AuthResponse) {
  window.localStorage.setItem('mentorship-auth', JSON.stringify(auth));
}

export function clearAuth() {
  window.localStorage.removeItem('mentorship-auth');
}

export function register(data: { email: string; password: string; displayName: string; role: Role }) {
  return request<AuthResponse>('/api/auth/register', 'POST', data);
}

export function login(data: { email: string; password: string }) {
  return request<AuthResponse>('/api/auth/login', 'POST', data);
}

export function me(token: string) {
  return request<UserProfile & { token: string }>('/api/auth/me', 'GET', undefined, token);
}

export function createSession(token: string) {
  const auth = getStoredAuth();
  return request<SessionResponse>('/api/sessions/create', 'POST', { mentorId: auth?.userId }, token);
}

export function joinSession(token: string, joinCode: string) {
  return request<SessionResponse>('/api/sessions/join', 'POST', { joinCode }, token);
}

export function listSessions(token: string) {
  return request<SessionResponse[]>('/api/sessions', 'GET', undefined, token);
}

export function getSession(token: string, id: string) {
  return request<SessionResponse>(`/api/sessions/${id}`, 'GET', undefined, token);
}

export function listMessages(token: string, id: string) {
  return request<ChatMessage[]>(`/api/sessions/${id}/messages`, 'GET', undefined, token);
}

export function sendMessage(token: string, payload: { sessionId: string; senderId: string; message: string }) {
  return request<ChatMessage>('/api/sessions/messages', 'POST', payload, token);
}

export function listCodeSnapshots(token: string, id: string) {
  return request<CodeSnapshot[]>(`/api/sessions/${id}/snapshots`, 'GET', undefined, token);
}

export function saveCodeSnapshot(token: string, id: string, code: string) {
  return request<CodeSnapshot>(`/api/sessions/${id}/snapshots`, 'POST', { code }, token);
}
