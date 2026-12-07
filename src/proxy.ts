import { NextResponse, type NextRequest } from 'next/server';
import { findService } from '@/content/services';
import { findProgramme } from '@/content/programmes';
import { findInsight, findEvent } from '@/content/publishing';

// Check missing resources before a loading boundary can commit a streamed HTTP 200.
export function proxy(request: NextRequest) {
  const [, group, ...segments] = request.nextUrl.pathname.split('/');
  if (!segments.length || segments.every((segment) => !segment))
    return NextResponse.next();
  const resolvers = {
    services: findService,
    programmes: findProgramme,
    insights: findInsight,
    events: findEvent,
  };
  const resolve = resolvers[group as keyof typeof resolvers];
  let exists = false;
  try {
    exists =
      segments.length === 1 &&
      Boolean(resolve?.(decodeURIComponent(segments[0])));
  } catch {
    /* Malformed encoded paths are not resources. */
  }
  if (exists) return NextResponse.next();
  return NextResponse.rewrite(new URL('/404', request.url), { status: 404 });
}

export const config = {
  matcher: [
    '/services/:path*',
    '/programmes/:path*',
    '/insights/:path*',
    '/events/:path*',
  ],
};
