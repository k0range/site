import { defineCollection, getCollection, getEntry } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';

import { feedLoader } from "@ascorbic/feed-loader";

const posts = defineCollection({
  loader: glob({
    base: './contents/posts',
    pattern: [
      '*/*.mdx',
      '*/*/index.mdx'
    ]
  }),
  schema: z
    .union([
      z.object({
        type: z.literal("standard"),
        title: z.string(),
        emoji: z.string(),
        description: z.string().optional(),
        tagNames: z.array(z.string()).optional(),
        publishedAt: z.date(),
        updatedAt: z.date().optional(),
      }),
      z.object({
        type: z.literal("external"),
        platform: z.enum(["zenn", "note", "misskey.systems"]).optional(),
        url: z.string(),
        title: z.string(),
        emoji: z.string(),
        description: z.string().optional(),
        tagNames: z.array(z.string()).optional(),
        publishedAt: z.date(),
      })
    ])
    //.transform((data) => ({
    //  ...data,
    //  slug: data
    //}))
})

export type PostEntry = Awaited<ReturnType<typeof getPosts>>[number];

const tags = defineCollection({
  loader: glob({
    base: './contents/tags',
    pattern: '*.yml'
  }),
  schema: z
    .object({
      ja: z.string().optional(),
      en: z.string().optional(),
    })
})

const works = defineCollection({
  loader: glob({
    base: './contents/works',
    pattern: '*/index.yml'
  }),
  schema: ({ image }) => z.object({
    order: z.number().optional(),
    featured: z.boolean().optional(),
    name: z.object({
      ja: z.string().optional(),
      en: z.string().optional()
    }),
    description: z.object({
      ja: z.string().optional(),
      en: z.string().optional()
    }),
    coverIcon: image().optional(),
    coverPyPercent: z.number().optional(),
    coverBgImage: image().optional(),
    coverBgCss: z.string().optional(),
    label: z.object({
      en: z.string(),
    }).catchall(z.string()).optional(),
    tagNames: z.array(z.string()).optional(),
    withContent: z.boolean().optional(),
    url: z.string().optional(),
    buttonText: z.object({
      ja: z.string().optional(),
      en: z.string().optional()
    }).optional(),
    releasedAt: z.date().optional()
  })
})
const workContents = defineCollection({
  loader: glob({
    base: './contents/works',
    pattern: '*/*.mdx' // 例: my-awesome-app/ja.mdx が ID "my-awesome-app/ja" になる
  }),
  // 本文にフロントマターを持たせない場合は schema 省略でOK
});

export type WorkEntry = Awaited<ReturnType<typeof getCollection<"works">>>[number];

export async function getWorkWithContent(slug: string, locale: 'ja' | 'en') {
  const work = await getEntry('works', slug);
  let contentEntry = null;
  if (work?.data.withContent) {
    contentEntry = await getEntry('workContents', `${slug}/${locale}`);
  }
  return {
    work,
    contentEntry,
  };
}

export async function getPosts() {
  const entries = await getCollection('posts');
  return entries.map((entry) => ({
    ...entry,
    generated: {
      locale: entry.id.split('/')[0],
      slug: entry.id.split('/')[1],
      tags: entry.data.tagNames?.map(async (tagName) => {
        const tagEntry = await getCollection('tags').then((tags) => tags.find((tag) => tag.id === tagName));
        return tagEntry;
      })
    }
  }));
}
export const collections = {
  posts,
  tags,
  works,
  workContents
};
