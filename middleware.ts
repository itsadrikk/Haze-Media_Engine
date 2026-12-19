import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isPublicRoute = createRouteMatcher([
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/',
]);

const isPublicApiRoute = createRouteMatcher([
  '/api/videos',
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();
  const { pathname } = req.nextUrl;
  const isApiRequest = pathname.startsWith('/api');

  // Logged in, on a public page: send to the dashboard
  if (userId && isPublicRoute(req)) {
    return NextResponse.redirect(new URL('/home', req.url));
  }

  // Logged out
  if (!userId) {
    if (isPublicRoute(req) || isPublicApiRoute(req)) {
      return NextResponse.next();
    }
    if (isApiRequest) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.redirect(new URL('/sign-in', req.url));
  }

  return NextResponse.next();
});

   

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for Clerk's auto-proxy path
    '/__clerk/:path*',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};