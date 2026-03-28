import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'ar'],
  defaultLocale: 'en',
  localePrefix: 'always' // Forces http://localhost:3000 -> /en
});

export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);