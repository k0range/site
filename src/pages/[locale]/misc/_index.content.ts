import { nest, t, type Dictionary } from "intlayer";

const content = {
  key: "misc",
  content: {
    title: t({
      ja: "その他",
      en: "Misc",
    }),
    description: t({
      ja: "サイドバーに載せきれないような様々なページの一覧です。",
      en: "Here's a list of all kinds of pages that wouldn't fit in the sidebar.",
    }),
    donate: nest("donate"),
    avatar: nest("avatar"),
  },
} satisfies Dictionary;

export default content;
