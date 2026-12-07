import 'server-only';

/** Compare against the public Host, since Next's internal request URL can use localhost. */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    const publicUrl = process.env.SITE_URL;
    if (publicUrl) return origin === new URL(publicUrl).origin;
    const requestUrl = new URL(request.url);
    const host = request.headers.get('host') ?? requestUrl.host;
    const expected = new URL(`${requestUrl.protocol}//${host}`);
    return (
      !expected.username && !expected.password && origin === expected.origin
    );
  } catch {
    return false;
  }
}
