/**
 * @import {} from 'mdast-util-directive'
 */

import { visit } from "unist-util-visit";
import type { Root, RootContent } from "mdast";

export function remarkXEmbed() {
  return function (tree: Root) {
    visit(tree, function (node, index, parent) {
      if (node.type !== "leafDirective" || node.name !== "x-embed") return;
      if (!parent || index === undefined) return;

      const url = node.attributes?.url;
      if (!url) return;

      // url: http(s)://x.com/username/status/tweetId みたいな感じを想定
      const statusId = url.split("/").filter(Boolean).at(-1);
      if (!statusId) return;

      // NOTE: `hName` / `hChildren` で hast の要素を作ると、Astro の MDX が内部で
      // 実行する rehype-raw によって `Tweet` が `tweet` に小文字化され、
      // コンポーネントとして解決されなくなる。MDX ノードとして出力する。
      parent.children[index] = {
        type: "mdxJsxFlowElement",
        name: "figure",
        attributes: [],
        children: [
          {
            type: "mdxJsxFlowElement",
            name: "Tweet",
            attributes: [
              { type: "mdxJsxAttribute", name: "id", value: statusId },
            ],
            children: [],
          },
        ],
      } as unknown as RootContent;
    });
  };
}
