import { insert, md, t, type Dictionary } from "intlayer";

const content = {
  key: "Timeline",
  content: {
    publishedPostOn: t({
      ja: insert("{{platform}} で記事を公開しました"),
      en: insert("Published a post on {{platform}}"),
    }),
  },
} satisfies Dictionary;

export default content;
