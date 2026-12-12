import { md, t, type Dictionary } from "intlayer";

const content = {
  key: "Sidebar",
  content: {
    home: t({
      ja: "ホーム",
      en: "Home",
    }),
    works: t({
      ja: "作ったもの",
      en: "Works",
    }),
    writings: t({
      ja: "書いたもの",
      en: "Writings",
    }),
    contact: t({
      ja: "連絡する",
      en: "Contact",
    }),
    misc: t({
      ja: "その他",
      en: "Misc",
    }),
  },
} satisfies Dictionary;

export default content;
