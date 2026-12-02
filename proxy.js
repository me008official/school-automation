// middleware.js  (project root — same level as package.json)
import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { AUTH_COOKIE_NAME, getJwtSecret } from '@/lib/auth-session';

// ─── Route access rules ────────────────────────────────────────────────────
// Key   : path prefix the rule applies to
// Value : array of roles allowed on that prefix
const ROLE_ROUTES = {
  '/superadmin': ['superadmin'],
  '/dashboard/superadmin': ['superadmin'],
  '/admin': ['admin'],
  '/dashboard/admin': ['admin'],
  '/dashboard/user': ['user'],
  '/user': ['user'],
};

// Public routes that never require authentication
const PUBLIC_PATHS = [
  '/',
  '/login',
  '/api/auth/login',
  '/api/auth/logout',
  '/signup',
  '/api/auth/signup',
  '/api/user/profile',
  '/_next',
  '/favicon.ico',
];

// Where to send unauthenticated visitors
const LOGIN_PATH = '/login';

// Default landing per role (used when hitting "/" while already logged in)
const ROLE_HOME = {
  superadmin: '/superadmin',
  office: '/office',
  techer: '/techer',
  student: '/student',
};

// ───────────────────────────────────────────────────────────────────────────

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  // 1. Always allow public paths
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // 2. Try to read & verify the auth cookie
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  let payload = null;

  if (token) {
    try {
      const result = await jwtVerify(token, getJwtSecret(), {
        algorithms: ['HS256'],
      });
      payload = result.payload; // { sub, fullname, role, iat, exp }
    } catch {
      // Token is invalid / expired — fall through to redirect
    }
  }

  // 3. Not authenticated → send to login
  if (!payload) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = LOGIN_PATH;
    loginUrl.searchParams.set('next', pathname); // preserve intended destination
    return NextResponse.redirect(loginUrl);
  }

  const { role } = payload;

  // 4. Root "/" → redirect to role home
  if (pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = ROLE_HOME[role] || LOGIN_PATH;
    return NextResponse.redirect(url);
  }

  // 5. Check role-based access on dashboard routes
  for (const [prefix, allowedRoles] of Object.entries(ROLE_ROUTES)) {
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      if (!allowedRoles.includes(role)) {
        // Authenticated but wrong role → redirect to their own dashboard
        const url = request.nextUrl.clone();
        url.pathname = ROLE_HOME[role] || LOGIN_PATH;
        return NextResponse.redirect(url);
      }
      break;
    }
  }

  // 6. Inject role into a readable (non-HttpOnly) header for server components
  const response = NextResponse.next();
//   response.headers.set('x-user-role', role);
//   response.headers.set('x-user-email', payload.sub);
  return response;
}

// Run middleware on every route except Next.js internals and static files
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};