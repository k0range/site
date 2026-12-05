import { defineConfig, presetWind4, transformerDirectives } from 'unocss'

export default defineConfig({
  presets: [
    presetWind4(),
  ],
  theme: {
    colors: {
      primary: '#1388b9', // #0a79a9
      secondary: '#fdf6ee', 
      text: '#333'
    },
    font: {
      inter: "var(--font-inter)",
      poppins: "var(--font-poppins)",
      jp: "var(--font-noto-sans-jp)"
    }
  },
  transformers: [
    transformerDirectives(),
  ],
  shortcuts: {
    'main-content-px': 'px-[1.25rem] md:px-0',
    'link': 'underline underline-offset-2 decoration-[#FDF6EE60] hover:decoration-[#FDF6EE90] duration-200',
    'link-focus': 'decoration-[#FDF6EE90]',
  },
  variants: [
    (matcher) => {
      if (!matcher.startsWith('no-js:')) return matcher
      return {
        matcher: matcher.slice(6), // "no-js:" の文字数分をカット
        parent: '@media (scripting: none)', // 適用するメディアクエリ
      }
    },
    (matcher) => {
      if (!matcher.startsWith('js:')) return matcher
      return {
        matcher: matcher.slice(3), // "js:" の文字数分をカット
        parent: '@media (scripting: enabled)', // 適用するメディアクエリ
      }
    }
  ]
})
