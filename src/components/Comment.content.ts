import { t, type Dictionary } from "intlayer";

const commentContent = {
  key: "Comment",
  content: {
    annonymous: t({
      ja: "匿名",
      en: "Anonymous",
    }),
    onlyVisibleToYou: t({
      ja: "あなたにのみ表示されています",
      en: "Only visible to you",
    }),
    reply: t({
      ja: "返信",
      en: "Reply",
    }),
    addReply: t({
      ja: "返信を追加",
      en: "Add reply",
    })
  },
} satisfies Dictionary;

export default commentContent;
