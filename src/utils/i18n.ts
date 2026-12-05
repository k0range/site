import type { GetStaticPaths } from 'astro';

export const locales = ['ja', 'en'] as const;
export const defaultLocale = 'en';

export const localizedPaths = (async () => {
	return locales.map((locale) => ({
		params: { locale },
	}));
}) satisfies GetStaticPaths;
