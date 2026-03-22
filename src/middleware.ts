import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'devverse-secret-key-change-in-production'
);

export async function middleware(request: Request) {
  const response = NextResponse.next();
  
  const pathname = new URL(request.url).pathname;
  
  if (pathname === '/admin/login') {
    return response;
  }
  
  if (pathname.startsWith('/admin')) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    try {
      await jwtVerify(token, JWT_SECRET);
    } catch {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return response;
}

export const matcher = ['/admin/:path*'];
