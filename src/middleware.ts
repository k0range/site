import { defineMiddleware } from 'astro:middleware';
import { defaultLocale, locales } from './utils/i18n';

const checkIsNoLocalizePath = (pathname: string): boolean => {
  if (pathname.includes('.')) return true;
  if (pathname.startsWith('/_')) return true;

  for (const prefix of ["/scans"]) {
    if (pathname.startsWith(prefix)) return true;
  }

  return false;
}

export const onRequest = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);
  const pathname = url.pathname;

  if (checkIsNoLocalizePath(pathname)) {
    return next();
  }

  const hasLocale = locales.some(locale => 
    pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (!hasLocale) {
    const targetLocale = context.preferredLocale || defaultLocale;

    // // 移動先が存在するか確認し、なければリダイレクトせず元のURLのまま404を返す
    // const probe = await context.rewrite(`/${targetLocale}${pathname}`);
    // if (probe.status === 404) {
    //   return probe;
    // }

    const targetPath = `/${targetLocale}${pathname === '/' ? '' : pathname}${url.search}${url.hash}`;

    return context.redirect(targetPath, 302);
  }

  return next();
});
