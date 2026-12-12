import { md, t, type Dictionary } from "intlayer";

const content = {
  key: "avatar",
  content: {
    title: t({
      ja: "僕のアバター",
      en: "My avatar",
    }),
    description: md(
      t({
        ja: "僕がSNSやサイトなどで使っているプロフィール画像です。これらは [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/deed) の条件で利用できます。",
        en: "This is the profile picture I use on social media and sites. You can use these under the [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/deed) license.",
      }),
    ),
    descriptionShort: t({
      ja: "僕がSNSやサイトなどで使っているプロフィール画像です。",
      en: "This is the profile picture I use on social media and sites.",
    }),
  },
} satisfies Dictionary;

export default content;
