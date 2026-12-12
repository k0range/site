import { t, type Dictionary } from "intlayer";

const indexContent = {
  key: "works",
  content: {
    title: t({
      ja: "作ったもの",
      en: "Works",
    }),
    description: t({
      ja: "自分が作ったものや関わったものなどです。",
      en: "",
    }),
  },
} satisfies Dictionary;

export default indexContent;
