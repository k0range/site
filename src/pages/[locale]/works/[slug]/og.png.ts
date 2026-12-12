export const prerender = true;

import type { APIRoute } from "astro";
import { renderOgCard } from "./_ogImage";
import { getPosts } from "@/content.config";
import { getCollection } from "astro:content";
import { locales } from "@/utils/i18n";

export async function getStaticPaths() {
  const blogEntries = await getCollection("works");

  return locales.flatMap((locale) =>
    blogEntries.map((entry) => ({
      params: {
        locale,
        slug: entry.id,
      },
      props: {
        entry,
      },
    })),
  );
}

export const GET: APIRoute = async ({ props }) => {
  const { entry, locale } = props;
  const png = await renderOgCard(entry, locale);
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
