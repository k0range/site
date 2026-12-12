import { satori } from "@cf-wasm/satori";
import { Resvg } from "@cf-wasm/resvg";

// @ts-ignore
import interFontData from "@fontsource/inter/files/inter-latin-400-normal.woff?arraybuffer";
// @ts-ignore
import interSemiboldFontData from "@fontsource/inter/files/inter-latin-600-normal.woff?arraybuffer";
// @ts-ignore
import notoSansJpFontData from "@fontsource/noto-sans-jp/files/noto-sans-jp-japanese-400-normal.woff?arraybuffer";

import polkaDotsData from "@/assets/polka-dots.svg?arraybuffer";
import { inlineWorkImage, toImageDataUri } from "@/utils/ogImageAssets";

import type { WorkEntry } from "@/content.config";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export async function renderOgCard(
  work: WorkEntry,
  locale: string,
): Promise<Uint8Array> {
  const svg = await satori(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        backgroundColor: work.data.coverBgCss ? "" : "#5cadcf",
        width: "100%",
        height: "100%",
        background:
          work.data.coverBgCss ??
          (work.data.coverBgImage
            ? `url("${inlineWorkImage(work.data.coverBgImage)}")`
            : `url("${toImageDataUri(polkaDotsData, "svg")}")`),
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height:
            90 -
            (work.data.coverPyPercent
              ? Math.round(work.data.coverPyPercent * 2)
              : 0) +
            "%",
        }}
      >
        { work.data.coverIcon && <img
          src={inlineWorkImage(work.data.coverIcon)}
          style={{
            width: "auto",
            height: "100%",
            objectFit: "contain",
          }}
        /> }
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
