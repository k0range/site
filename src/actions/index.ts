import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro/zod';
import { db } from '@/db';
import { comments } from '@/db/schema';
import { getCollection } from 'astro:content';
import { getPosts } from '@/content.config';
import { eq } from 'drizzle-orm';
import { verifyCloudflareAccessJwt } from '@/utils/verifyCloudflareAccessJwt';
import { env, waitUntil } from 'cloudflare:workers';

const postIds = (await getPosts()).map((post) => `${post.generated.locale}/${post.generated.slug}`);

const BANNED_NAMES = ['korange', 'これんじ', 'k0range', 'korange753', 'korange99', 'admin', '管理者', '管理人', 'moderator', 'mod', 'モデレータ', 'モデレーター'];

export const server = {
  addComment: defineAction({
    accept: 'form',
    input: z.object({
      placeType: z.enum(['post']),
      placeId: z.string(),
      replyTo: z.string().optional(),
      name: z.string().optional(),
      content: z.string(),
      asAdmin: z.boolean().optional(),
    }),
    handler: async (input, context) => {
      if (input.placeType === 'post') {
        if (!postIds.includes(input.placeId)) {
          return { success: false, error: 'Invalid post ID' };
        }
      }

      const trimmedName = input.name?.trim();
      if (trimmedName && trimmedName.length > 20) {
        return { success: false, error: 'Name is too long' };
      }
      if (BANNED_NAMES.includes(trimmedName?.toLowerCase() ?? '')) {
        return { success: false, error: 'This name is not allowed' };
      }

      const trimmedContent = input.content.trim();
      if (trimmedContent.length === 0) {
        return { success: false, error: 'Content cannot be empty' };
      }
      if (trimmedContent.length > 600) {
        return { success: false, error: 'Content is too long' };
      }

      if (input.asAdmin) {
        if (!import.meta.env.DEV) {
          try {
            const token =
              context.request.headers.get("Cf-Access-Jwt-Assertion") ??
              context.cookies.get("CF_Authorization")?.value;
            await verifyCloudflareAccessJwt(token!);
          } catch {
            throw new ActionError({
              code: 'FORBIDDEN',
              message: 'Forbidden',
            });
          }
        }
      }
      const sendNotificationEmail = async () => {
        const singleLine = trimmedContent.replace(/\s+/g, ' ');
        const chars = Array.from(singleLine);
        const preview = chars.slice(0, 20).join('') + (chars.length > 20 ? '…' : '');

        try {
          const response = await env.EMAIL.send({
            to: 'hi@korange.me',
            from: 'site-notify@korange.me',
            subject: `Comment to ${input.placeType}/${input.placeId}:"${preview}" (${trimmedName ?? 'Anonymous'})`,
            text: [
              `New comment on ${input.placeType}/${input.placeId}`,
              `Name: ${trimmedName ?? 'Anonymous'}`,
              `Content: ${trimmedContent}`,
              `View: https://korange.me/admin/comments`,
            ].join('\n'),
          });
          console.log('メール送信成功:', response);
        } catch (error) {
          // レスポンス返却後のため、エラー時はログ出力などで検知できるようにする
          console.error('メール送信失敗:', error);
        }
      };
      if (!input.asAdmin) {
        waitUntil(sendNotificationEmail());
      }

      await db.insert(comments).values({
        placeType: input.placeType,
        placeId: input.placeId,
        name: trimmedName,
        content: trimmedContent,
        status: input.asAdmin ? 'approved' : 'pending',
        replyTo: input.replyTo,
        isOwner: input.asAdmin ? true : false,
      });

      console.log(`Added comment for ${input.placeType} ${input.placeId}: ${input.content}`);
      return { success: true };
    },
  }),

  admin: {
    updateCommentStatus: defineAction({
      accept: 'form',
      input: z.object({
        id: z.string(), // UUID等の文字列なら z.string() に変更
        status: z.enum(['pending', 'approved', 'trash']),
      }),
      handler: async ({ id, status }, context) => {
        if (!import.meta.env.DEV) {
          try {
            const token =
              context.request.headers.get("Cf-Access-Jwt-Assertion") ??
              context.cookies.get("CF_Authorization")?.value;
            await verifyCloudflareAccessJwt(token!);
          } catch {
            throw new ActionError({
              code: 'FORBIDDEN',
              message: 'Forbidden',
            });
          }
        }

        await db
          .update(comments)
          .set({ status })
          .where(eq(comments.id, id));
      
        return { success: true };
      },
    }),
  }
}
