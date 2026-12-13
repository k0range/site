/// <reference types="vite-plugin-arraybuffer/types" />

import type { ImageMetadata } from "astro";

type WorkImageUrl = string | { src: string };

const workImageUrls = import.meta.glob<WorkImageUrl>(
  "/contents/works/**/*.{avif,gif,jpeg,jpg,png,svg,webp}",
  {
    eager: true,
    import: "default",
    query: "?url&no-inline",
  },
);

const workImageBuffers = import.meta.glob<ArrayBuffer>(
  "/contents/works/**/*.{avif,gif,jpeg,jpg,png,svg,webp}",
  {
    eager: true,
    import: "default",
    query: "?arraybuffer",
  },
);

const workImagesByUrl = new Map(
  Object.entries(workImageUrls).map(([path, image]) => [
    normalizeUrl(typeof image === "string" ? image : image.src),
    workImageBuffers[path],
  ]),
);
const workImagesByPath = new Map(
  Object.entries(workImageBuffers).map(([path, buffer]) => [
    normalizeUrl(path),
    buffer,
  ]),
);

function normalizeUrl(url: string): string {
  return decodeURIComponent(url.split(/[?#]/, 1)[0])
    .replaceAll("\\", "/")
    .toLowerCase();
}

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

export function toImageDataUri(bytes: ArrayBuffer, format: string): string {
  const mediaType =
    format === "svg"
      ? "image/svg+xml"
      : format === "jpg" || format === "jpeg"
        ? "image/jpeg"
        : `image/${format}`;

  return `data:${mediaType};base64,${toBase64(new Uint8Array(bytes))}`;
}

export function inlineWorkImage(image: ImageMetadata): string {
  const normalizedSrc = normalizeUrl(image.src);
  const buffer =
    workImagesByUrl.get(normalizedSrc) ??
    [...workImagesByPath].find(([path]) => normalizedSrc.endsWith(path))?.[1];
  if (!buffer) {
    throw new Error(
      `Could not resolve work image for OG generation: ${image.src}`,
    );
  }

  return toImageDataUri(buffer, image.format);
}

const twemojiLoaders = import.meta.glob<ArrayBuffer>(
  "/public/twemoji/svg/*.svg",
  {
    eager: false,
    import: "default",
    query: "?arraybuffer",
  },
);

const twemojiCache = new Map<string, string>();

export async function inlineTwemoji(emojiString: string): Promise<string> {
  const codePoints = Array.from(emojiString)
    .map((char) => (char.codePointAt(0) ?? 0).toString(16))
    .join("-");

  const cleanedCodePoints = codePoints.replace(/-fe0f/gi, "").toLowerCase();

  const cached = twemojiCache.get(cleanedCodePoints);
  if (cached) return cached;

  const loader = twemojiLoaders[`/public/twemoji/svg/${cleanedCodePoints}.svg`];
  if (!loader) {
    throw new Error(
      `Could not resolve Twemoji SVG for "${emojiString}" (codepoint: ${cleanedCodePoints})`,
    );
  }

  const buffer = await loader();
  const dataUri = toImageDataUri(buffer, "svg");
  twemojiCache.set(cleanedCodePoints, dataUri);

  return dataUri;
}
