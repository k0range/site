import { t, type Dictionary } from "intlayer";

const commentformContent = {
  key: "CommentForm",
  content: {
    comment: t({
      ja: "コメント",
      en: "Comment",
    }),
    name: t({
      ja: "お名前",
      en: "Name",
    }),
    placeholder: t({
      ja: "内容を入力してください",
      en: "Please enter your comment",
    }),
    reply: t({
      ja: "返信する",
      en: "Reply",
    }),
    cancel: t({
      ja: "キャンセル",
      en: "Cancel",
    }),
    anonymousPlaceholder: t({
      ja: "匿名",
      en: "Anonymous",
    }),
    thankYou: t({
      ja: "コメントありがとうございます！",
      en: "Thank you for your comment!",
    }),
    submit: t({
      ja: "コメントを送信する",
      en: "Submit a comment",
    }),
  },
} satisfies Dictionary;

export default commentformContent;
