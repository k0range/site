import type { GetStaticPaths } from "astro";

export const locales = ["ja", "en"] as const;
export const defaultLocale = "en";

export const localizedPaths = (async () => {
  return locales.map((locale) => ({
    params: { locale },
  }));
}) satisfies GetStaticPaths;

export function groupLocalesBySlug<
  T extends { generated: { locale: string; slug: string } },
>(entries: T[]) {
  const map = new Map<string, string[]>();
  for (const { generated: { locale, slug } } of entries) {
    map.set(slug, [...(map.get(slug) ?? []), locale]);
  }
  return map;
}
