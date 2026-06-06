const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';
const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_URL ?? 'http://localhost:5001';

async function request<T>(
  baseUrl: string,
  path: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${baseUrl}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: { message: res.statusText } }));
    throw new Error(error?.error?.message ?? `HTTP ${res.status}`);
  }

  return res.json() as Promise<T>;
}

function withAuth(token: string): HeadersInit {
  return { Authorization: `Bearer ${token}` };
}

// ─── Auth API ────────────────────────────────────────────────
export const authApi = {
  requestOtp: (phoneNumber: string, language?: string) =>
    request(AUTH_URL, '/api/v1/auth/otp/request', {
      method: 'POST',
      body: JSON.stringify({ identifier: phoneNumber, language }),
    }),

  verifyOtp: (sessionId: string, otp: string) =>
    request(AUTH_URL, '/api/v1/auth/otp/verify', {
      method: 'POST',
      body: JSON.stringify({ sessionId, otp }),
    }),

  refreshToken: (refreshToken: string) =>
    request(AUTH_URL, '/api/v1/auth/token/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    }),

  revokeToken: (refreshToken: string, accessToken: string) =>
    request(AUTH_URL, '/api/v1/auth/token/revoke', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
      headers: withAuth(accessToken),
    }),
};

// ─── Candidates API ──────────────────────────────────────────
export const candidatesApi = {
  get: (id: string, token: string) =>
    request(API_URL, `/api/v1/candidates/${id}`, {
      headers: withAuth(token),
    }),

  register: (data: { phoneNumber: string; fullName: string; licenseClass: string; preferredLanguage?: string }, token: string) =>
    request(API_URL, '/api/v1/candidates', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: withAuth(token),
    }),

  enroll: (candidateId: string, schoolId: string, token: string) =>
    request(API_URL, `/api/v1/candidates/${candidateId}/enroll`, {
      method: 'POST',
      body: JSON.stringify({ schoolId }),
      headers: withAuth(token),
    }),
};

// ─── Exams API ───────────────────────────────────────────────
export const examsApi = {
  bookTheory: (candidateId: string, data: { examCenterId: string; slotTime: string; language?: string }, token: string) =>
    request(API_URL, `/api/v1/exams/book?candidateId=${candidateId}`, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: withAuth(token),
    }),

  submitTheory: (sessionId: string, answers: Record<string, string>, token: string) =>
    request(API_URL, '/api/v1/exams/submit/theory', {
      method: 'POST',
      body: JSON.stringify({ sessionId, answers }),
      headers: withAuth(token),
    }),
};

// ─── Certificates API ────────────────────────────────────────
export const certificatesApi = {
  verify: (qrPayload: string) =>
    request(API_URL, `/api/v1/certificates/verify?qr=${encodeURIComponent(qrPayload)}`),
};
