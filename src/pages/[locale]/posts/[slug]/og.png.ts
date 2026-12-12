export const prerender = true;

import type { APIRoute } from "astro";
import { renderOgCard } from "./_ogImage";
import { getPosts } from "@/content.config";

export async function getStaticPaths() {
  const blogEntries = await getPosts();

  return blogEntries.map((entry) => ({
    params: {
      locale: entry.generated.locale,
      slug: entry.generated.slug,
    },
    props: {
      entry,
    },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { entry } = props;
  const png = await renderOgCard(entry);
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
