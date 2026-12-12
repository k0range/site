import { t, type Dictionary } from "intlayer";

const content = {
  key: "posts",
  content: {
    title: t({
      ja: "書いたもの",
      en: "Writings",
    }),
  },
} satisfies Dictionary;

export default content;
