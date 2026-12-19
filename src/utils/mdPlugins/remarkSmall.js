import { visit } from "unist-util-visit";

export function remarkSmall() {
  return function (tree) {
    visit(tree, function (node) {
      if (
        node.type === "textDirective" &&
        (node.name === "small")
      ) {
        const data = node.data || (node.data = {});
        data.hName = "span";
        data.hProperties = {
          className: ["small"],
        };
      }
    });
  };
}
