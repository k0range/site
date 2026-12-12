import { t, type Dictionary } from "intlayer";

const content = {
  key: "NotFound",
  content: {
    description: t({
      ja: "お探しのページは見つかりませんでした。",
      en: "The page you are looking for could not be found.",
    }),
  },
} satisfies Dictionary;

export default content;
