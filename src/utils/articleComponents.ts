import Callout from "@/components/articleComponents/Callout.astro";
import Highlight from "@/components/articleComponents/Highlight.astro";
import MdxImg from "@/components/articleComponents/MdxImg.astro";
import MdxHr from "@/components/MdxHr.astro";

export const articleComponents = {
  callout: Callout,
  hr: MdxHr,
  img: MdxImg,
  highlight: Highlight,
};
