import { NextResponse, type NextRequest } from 'next/server';
import { getApiBaseUrl } from '@/lib/api/config';

export async function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const rawHost = (
    req.headers.get('x-forwarded-host') ||
    req.headers.get('host') ||
    url.hostname ||
    ''
  )
    .split(',')[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, '');

  const isTempHost =
    rawHost.endsWith('.vercel.app') || rawHost.endsWith('.onrender.com');
  const isPrivatePath =
    url.pathname.startsWith('/checkout') || url.pathname.startsWith('/tai-lieu');

  // Verify course/ebook slug existence & PUBLISHED status so non-existent/DRAFT slugs return true HTTP 404 (avoid Soft 404)
  const productMatch = url.pathname.match(/^\/(?:ebook|khoa-hoc|courses)\/([^/]+)\/?$/);
  if (productMatch && productMatch[1]) {
    const slug = decodeURIComponent(productMatch[1]);
    try {
      const apiBase = getApiBaseUrl();
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(`${apiBase}/api/courses/${encodeURIComponent(slug)}`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
        cache: 'no-store',
      });
      clearTimeout(timer);

      if (res.status === 404) {
        const notFoundRes = NextResponse.rewrite(new URL('/_not-found', req.url), { status: 404 });
        if (isTempHost) {
          notFoundRes.headers.set('X-Robots-Tag', 'noindex, nofollow');
        }
        return notFoundRes;
      }
    } catch {
      // Fall through to normal SSR on network timeout
    }
  }

  const response = NextResponse.next();

  // Chặn bot lập chỉ mục các domain tạm (.vercel.app / .onrender.com) và trang giao dịch riêng tư
  if (isTempHost || isPrivatePath) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  // Capture ref or utm from URL and save to cookies if present
  const ref = url.searchParams.get('ref');
  const utm_source = url.searchParams.get('utm_source');
  const utm_medium = url.searchParams.get('utm_medium');
  const utm_campaign = url.searchParams.get('utm_campaign');

  const ONE_MONTH = 60 * 60 * 24 * 30;

  if (ref && !req.cookies.has('ref')) {
    response.cookies.set('ref', ref, { maxAge: ONE_MONTH, path: '/' });
  }

  if (utm_source && !req.cookies.has('utm_source')) {
    response.cookies.set('utm_source', utm_source, { maxAge: ONE_MONTH, path: '/' });
  }

  if (utm_medium && !req.cookies.has('utm_medium')) {
    response.cookies.set('utm_medium', utm_medium, { maxAge: ONE_MONTH, path: '/' });
  }

  if (utm_campaign && !req.cookies.has('utm_campaign')) {
    response.cookies.set('utm_campaign', utm_campaign, { maxAge: ONE_MONTH, path: '/' });
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
