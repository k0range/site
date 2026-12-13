import { satori } from "@cf-wasm/satori";
import { Resvg } from "@cf-wasm/resvg";

// @ts-ignore
import interFontData from "@fontsource/inter/files/inter-latin-400-normal.woff?arraybuffer";
// @ts-ignore
import interSemiboldFontData from "@fontsource/inter/files/inter-latin-600-normal.woff?arraybuffer";
// @ts-ignore
import notoSansJpFontData from "@fontsource/noto-sans-jp/files/noto-sans-jp-japanese-400-normal.woff?arraybuffer";

import polkaDotsData from "@/assets/polka-dots.svg?arraybuffer";
import iconData from "@/assets/icon.svg?arraybuffer";
import { inlineTwemoji, toImageDataUri } from "@/utils/ogImageAssets";

import type { PostEntry } from "@/content.config";
import { emojiToTwemojiUrl } from "@/utils/emojiToTwemojiUrl";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export async function renderOgCard(
  post: PostEntry,
  requestUrl?: string,
): Promise<Uint8Array> {
  const svg = await satori(
    <div
      style={{
        display: "flex",
        fontFamily: '"Inter Regular", "Noto Sans JP Regular"',
        flexDirection: "column",
        backgroundColor: "#1388b9",
        width: "100%",
        height: "100%",
        padding: "38px 106px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#5cadcf",
          height: "75px",
          borderRadius: "64px 64px 0 0",
          paddingBottom: "1px",
          backgroundImage: `url("${toImageDataUri(polkaDotsData, "svg")}")`,
        }}
      >
        <img
          src={toImageDataUri(iconData, "svg")}
          style={{
            textAlign: "center",
            margin: "0 auto",
            height: "44px",
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          flexGrow: "1",
          backgroundColor: "#fdf6ee",
          borderRadius: "0 0 64px 64px",
          paddingLeft: "42px",
          paddingRight: "42px",
          paddingBottom: "34px",
        }}
      >
        <img
          src={await inlineTwemoji(post.data.emoji)}
          style={{
            width: "120px",
            height: "120px",
          }}
        />
        <div
          style={{
            color: "#333",
            maxWidth: "915px",
            fontSize: "46px",
            textAlign: "center",
            marginTop: "32px",
          }}
        >
          {post.data.title}
        </div>
        <div
          style={{
            display: "flex",
            gap: "24px",
            marginTop: "28px",
          }}
        >
          {/* post.tags?.map(t => (
              <div style={{
                display: "flex",
                gap: "6px",
                flexDirection: "row",
                alignItems: "center",
                border: "4px solid #1388b9",
                borderRadius: "12px",
                padding: "4px 14px",
                color: "#1388b9",
                height: "56px"
              }}>
                <FaTag size={34} style={{
                  padding: "0 2px",
                  marginLeft: "-2px"
                }}></FaTag>
                <div style={{
                  fontWeight: "600",
                  fontSize: "28px",
                  fontFamily: "\"Inter SemiBold\", \"Noto Sans JP SemiBold\"",
                  transform: "translateY(-2px)",
                }}>{locale === "ja" ? (t.nameJa ?? t.nameEn) : t.nameEn}</div>
              </div>
            )) */}
          {post.data.publishedAt && (
            <div
              style={{
                display: "flex",
                gap: "6px",
                flexDirection: "row",
                alignItems: "center",
                border: "3px solid #1388b9",
                borderRadius: "12px",
                padding: "4px 14px",
                color: "#1388b9",
                height: "56px",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                height={34}
                width={34}
              >
                <path
                  fill="currentColor"
                  d="M224 64C241.7 64 256 78.3 256 96L256 128L384 128L384 96C384 78.3 398.3 64 416 64C433.7 64 448 78.3 448 96L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 96C192 78.3 206.3 64 224 64zM224 320C206.3 320 192 334.3 192 352L192 416C192 433.7 206.3 448 224 448L288 448C305.7 448 320 433.7 320 416L320 352C320 334.3 305.7 320 288 320L224 320z"
                />
              </svg>
              <div
                style={{
                  fontWeight: "600",
                  fontSize: "28px",
                  fontFamily: '"Inter Semibold", "Noto Sans JP"',
                }}
              >
                {new Date(post.data.publishedAt).toLocaleDateString(
                  post.generated.locale,
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      fonts: [
        {
          name: "Inter",
          data: interFontData,
          weight: 400,
          style: "normal",
        },
        {
          name: "Inter Semibold",
          data: interSemiboldFontData,
          weight: 600,
          style: "normal",
        },
        {
          name: "Noto Sans JP",
          data: notoSansJpFontData,
          weight: 400,
          style: "normal",
        },
      ],
    },
  );

  return new Resvg(svg).render().asPng();
}
