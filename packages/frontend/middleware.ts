import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'my'],

  // Used when no locale matches
  defaultLocale: 'my'
});

export const config = {
  // Match only internationalized pathnames
  matcher: ['/', '/(my|en)/:path*']
};
