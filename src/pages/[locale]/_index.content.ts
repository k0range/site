import { t, type Dictionary } from "intlayer";

const content = {
  key: "home",
  content: {
    title: t({
      ja: "Korange / これんじ",
      en: "Korange",
    }),
    bio: t({
      ja: "Web開発やソフトウェア開発を中心にいろいろやっている人です。",
      en: "A Japanese student, doing a bit of everything with a focus on web and software development.",
    }),
    works: t({
      ja: "作ったもの",
      en: "Works",
    }),
    timeline: t({
      ja: "最近の活動",
      en: "Timeline",
    }),
  },
} satisfies Dictionary;

export default content;
