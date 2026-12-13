
import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { getJwtSecret } from '@/lib/auth-session';

// Routes accessible without authentication
const PUBLIC_PATHS = [
  '/',
  '/login',
  '/signup',
  '/registration',
  '/api/v1/auth/login',
  '/api/v1/auth/logout',
  '/api/v1/auth/signup',
  '/api/v1/user/profile',
  '/favicon.ico',
  '/usr.jpg',
  "/hero-page-1200x1200.jpg"
];

// Role-based protected routes
const ROLE_ROUTES = {
  '/superadmin': ['superadmin'],
  '/dashboard/superadmin': ['superadmin'],

  '/admin': ['admin'],
  '/dashboard/admin': ['admin'],

  '/dashboard/user': ['user'],
  '/user': ['user'],
};

// Default dashboard for each role
const ROLE_HOME = {
  superadmin: '/superadmin',
  admin: '/admin',
  user: '/user',
  office: '/office',
  techer: '/techer',
  student: '/student',
};

const LOGIN_PATH = '/login';

// Exact route or child route matching
function matchesPath(pathname, route) {
  return pathname === route || pathname.startsWith(`${route}/`);
}

function isPublicPath(pathname) {
  return PUBLIC_PATHS.some((route) => matchesPath(pathname, route));
}

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  // 1. Allow public routes
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  // 2. Read authentication token
  const token = request.cookies.get('accessToken')?.value;

  let payload = null;

  if (token) {
    try {
      const result = await jwtVerify(
        token,
        getJwtSecret(),
        { algorithms: ['HS256'] }
      );

      payload = result.payload;
    } catch (error) {
      console.error('Invalid JWT:', error.message);
    }
  }

  // 3. Require authentication
  if (!payload) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = LOGIN_PATH;
    loginUrl.searchParams.set('next', pathname);

    return NextResponse.redirect(loginUrl);
  }

  const role = payload.role;

  // 4. Root route redirects according to role
  if (pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = ROLE_HOME[role] || LOGIN_PATH;

    return NextResponse.redirect(url);
  }

  // 5. Check role-based access
  for (const [prefix, allowedRoles] of Object.entries(ROLE_ROUTES)) {
    if (matchesPath(pathname, prefix)) {
      if (!allowedRoles.includes(role)) {
        const url = request.nextUrl.clone();
        url.pathname = ROLE_HOME[role] || LOGIN_PATH;

        return NextResponse.redirect(url);
      }

      break;
    }
  }

  // 6. Pass authenticated user information
  const response = NextResponse.next();

  response.headers.set('x-user-role', role);
  response.headers.set('x-user-email', payload.sub || '');

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
