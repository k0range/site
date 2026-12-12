import { t, type Dictionary } from "intlayer";

const content = {
  key: "donate",
  content: {
    title: t({
      ja: "寄付する",
      en: "Support my work",
    }),
    description: t({
      ja: "公開しているツールや記事が役に立っていたり、活動を応援していただける方はこちらからご支援いただけると嬉しいです。",
      en: "If you find the tools and articles I publish useful, or if you would like to support my activities, I would be happy if you could support me from here.",
    }),
    crypto: t({
      ja: "暗号通貨",
      en: "Crypto",
    }),
  },
} satisfies Dictionary;

export default content;
