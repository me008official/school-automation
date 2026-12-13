import { SignJWT } from 'jose';

export const AUTH_COOKIE_NAME = 'accessToken';
export const AUTH_SESSION_MAX_AGE = 60 * 60 * 8;

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  const key = new TextEncoder().encode(secret || '');
  if (key.byteLength < 32) {
    throw new Error('JWT_SECRET must be configured with at least 32 bytes.');
  }
  return key;
}

export async function createAuthToken(user) {
  if (!user?.email || !user.role) {
    throw new Error('A user email and role are required to create an auth session.');
  }

  return new SignJWT({ fullname: user.fullname, role: user.role })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.email)
    .setIssuedAt()
    .setExpirationTime(`${AUTH_SESSION_MAX_AGE}s`)
    .sign(getJwtSecret());
}

export function setAuthCookie(response, token) {
  response.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: AUTH_SESSION_MAX_AGE,
  });
  return response;
}