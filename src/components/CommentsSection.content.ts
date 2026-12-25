import { t, type Dictionary } from "intlayer";

const content = {
  key: "CommentsSection",
  content: {
    comments: t({
      ja: "この記事へのコメント",
      en: "Comments",
    }),
    writeComment: t({
      ja: "コメントを書く",
      en: "Write a comment",
    })
  },
} satisfies Dictionary;

export default content;
